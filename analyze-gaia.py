# /// script
# requires-python = ">=3.10"
# dependencies = ["av", "opencv-python-headless", "scipy", "numpy"]
# ///
"""Extract the supplied 720p60 Gaia recording. Run from the project root using uv run."""

import csv
from pathlib import Path
import sys
import av
import cv2 as cv
import numpy as np
from scipy import signal as sg
from scipy.ndimage import median_filter

path = (
    Path(sys.argv[1])
    if len(sys.argv) > 1
    else Path("Vandal Gaia 7K Ace Sound - metro (720p, h264).mp4")
)
with av.open(str(path)) as v:
    stream = v.streams.video[0]
    if (stream.codec_context.width, stream.codec_context.height, stream.average_rate) != (1280, 720, 60):
        raise ValueError("Expected the original 1280x720 60fps capture")
    frames = list(v.decode(audio=0))
    x = np.concatenate([f.to_ndarray() for f in frames], axis=-1).T
    sr = frames[0].sample_rate
    assert sr == 44100 and x.shape[1] == 2
v = av.open(str(path))
cv.setNumThreads(2)
out = []
prev = None
for i, f in enumerate(v.decode(video=0)):
    t = float(f.time)
    img = f.to_ndarray(format="bgr24")
    gray = cv.cvtColor(img, cv.COLOR_BGR2GRAY)
    if i % 120 == 0:
        print(i, t, flush=True)
    m = img[295:482, 650:801].astype(float)
    flash = (
        (m[:, :, 0] - m[:, :, 2] > 85) & (m[:, :, 0] > 190) & (m[:, :, 1] > 145)
    ).sum()
    m = img[503:616, 558:721].astype(float)
    em = ((m[:, :, 2] - m[:, :, 0] > 65) & (m[:, :, 2] > 153)).sum()
    bright = (m.min(2) > 191).sum()
    m = img[57:295, 935:1268].astype(float)
    green = (
        (m[:, :, 1] - m[:, :, 2] > 38)
        & (m[:, :, 1] - m[:, :, 0] > -7)
        & (m[:, :, 1] > 94)
    ).sum()
    chunk = x[int(t * sr) : int((t + 1 / 60) * sr)]
    db = 20 * np.log10(1e-8 + np.std(chunk))
    current = gray[174:500, 202:753]
    dx = dy = quality = 0.0
    if prev is not None:
        pts = cv.goodFeaturesToTrack(prev, 130, 0.012, 9)
        if pts is not None and len(pts) > 8:
            b, s, err = cv.calcOpticalFlowPyrLK(
                prev, current, pts, None, winSize=(21, 21), maxLevel=2
            )
            mask = (s.ravel() == 1) & (err.ravel() < 18)
            if mask.sum() > 6:
                M, good = cv.estimateAffinePartial2D(
                    pts[mask], b[mask], method=cv.RANSAC, ransacReprojThreshold=2
                )
                if M is not None:
                    dx, dy = (M - np.eye(2, 3)) @ np.array([438, 186, 1])
                    quality = good.sum() / len(pts)
    prev = current
    out.append([i, t, db, flash, em, bright, green, dx, dy, quality])

v.close()
data = np.array(out)
shots = np.flatnonzero((data[1:, 3] > 400) & (data[:-1, 3] <= 400)) + 1
feed = np.flatnonzero(np.diff(data[:, 6]) > 5000) + 1
gaps = shots[1:] - shots[:-1]
groups = np.split(shots, np.where(gaps > 8)[0] + 1)

if (len(data), len(shots), len(feed)) != (1543, 60, 8):
    raise ValueError("Expected 1,543 frames, 60 flashes and 8 feed events")
with open("Gaia-frames.csv", "w", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(
        "index0,pts_s,audio_dbfs,flash_pixels,medal_red,medal_white,feed_teal,scene_dx_px,scene_dy_px,motion_inlier_ratio,flash_onset,burst_no,shot_no,kill_cue".split(
            ","
        )
    )
    for i, row in enumerate(data):
        group, step = next(
            (
                (j + 1, k + 1)
                for j, g in enumerate(groups)
                for k, n in enumerate(g)
                if n == i
            ),
            ("", ""),
        )
        cue = next(
            (("isolated" if k == 0 else str(k)) for k, n in enumerate(feed) if n == i),
            "",
        )
        writer.writerow(
            [
                i,
                f"{row[1]:.6f}",
                f"{row[2]:.2f}",
                *map(int, row[3:7]),
                *np.round(row[7:10], 4),
                int(i in shots),
                group,
                step,
                cue,
            ]
        )

review = Path("Gaia-review.html")
head, rest = review.read_text(encoding="utf-8").split('<script id="data" type="text/plain">', 1)
tail = rest.split("</script>", 1)[1]
csv_rows = Path("Gaia-frames.csv").read_text().split("\n", 1)[1]
review.write_text(
    head + '<script id="data" type="text/plain">\n' + csv_rows + "</script>" + tail,
    encoding="utf-8",
    newline="\n",
)

for k in range(8):
    peaks = [
        int(g[k])
        for g in groups
        if len(g) > k
        and g[k] + 6 < len(data)
        and np.min(data[g[k] : g[k] + 6, 9]) > 0.48
    ]
    samples = [data[i, 7:9] - (data[i - 1, 7:9] + data[i + 1, 7:9]) / 2 for i in peaks]
    print(
        "Impulse",
        k + 1,
        len(samples),
        np.round(np.median(samples, axis=0) * [-1, 1], 3),
    )


def part(t, duration):
    return x[round(t * sr) : round(t * sr) + round(duration * sr)]


def rms(x):
    return np.mean(x * x) ** 0.5


def mixdown(y, samplerate, level, fade=0.08):
    y = sg.sosfilt(sg.butter(2, 42, "highpass", fs=sr, output="sos"), y)
    gain = level / rms(y[: min(len(y), round(sr * 0.38))])
    y = sg.resample_poly(y * gain, samplerate, sr)
    t = np.arange(len(y)) / samplerate
    y *= (
        np.clip(t / 0.002, 0, 1)
        * np.clip((len(y) / samplerate - t) / fade, 0, 1) ** 1.5
    )
    return np.rint(30400 * np.tanh(1.12 * y)).astype("<i2")


def spec(y):
    return sg.stft(y, fs=sr, nperseg=1536, noverlap=1376)


def back(z):
    return sg.istft(z, fs=sr, nperseg=1536, noverlap=1376)[1]


shot = part(6.557, 0.39)
shotPCM = mixdown(shot.mean(1) + 0.15 * (shot[:, 0] - shot[:, 1]), 48000, 0.205, 0.115)
shotPCM.tofile("assets/gaia-shot.pcm")
t0 = [8.1694, 11.072, 14.981, 16.335, 19.269, 20.7303, 23.077]
length = [1.12, 1.33, 0.93, 1.31, 1.002, 1.49, 1.83]
f, _, template = spec(shot.mean(1))
noise = np.quantile(abs(template[:, :50]), 0.6, axis=1)[:, None]
for i, (start, d) in enumerate(zip(t0, length)):
    a = part(start, d)
    mid = a.mean(1)
    side = (a[:, 0] - a[:, 1]) * 0.5
    f, t, M = spec(mid)
    _, _, S = spec(side)
    # Retain the wider effects, reject centered speech on the third cue.
    if i == 2:
        z = S + M * np.clip(1 - t / 0.25, 0, 1) * 0.65
    elif i >= 4:
        z = S + M * (0.16 if i == 6 else 0.26)
    else:
        z = M + S * 0.54
    # Reduce the broad, short gun transients underneath each confirmation.
    p = abs(z) + 1e-9
    harmonic = median_filter(p, (1, 23))
    transient = median_filter(p, (15, 1))
    keep = harmonic**2 / (harmonic**2 + transient**2 * 0.68)
    mask = np.clip((p - 0.9 * noise) / (p + 0.3 * noise), 0, 1)
    protect = np.exp(-(((t - 0.015) / 0.045) ** 2))
    blend = keep * 0.72 + mask * 0.28
    y = back(z * (0.052 + 0.948 * blend + protect * 0.29))
    # Fade before the next cast and keep tails audible.
    y *= np.interp(
        np.arange(len(y)) / sr,
        [0, 0.09, 0.23, 0.42, 0.7, 1, 1.75],
        [1, 1, 0.76, 0.93, 1, 0.84, 0.5],
    )
    pcm = mixdown(y, 24000, 0.178, 0.16)
    pcm.tofile("assets/gaia-%d.pcm" % (i + 1))
    print(i + 1, start, d, len(pcm), round(rms(pcm.astype(float)) / 32768, 3))
