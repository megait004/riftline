# /// script
# requires-python = ">=3.10"
# dependencies = ["av", "opencv-python-headless", "scipy", "numpy"]
# ///
from pathlib import Path
import csv
import sys
import wave
import av
import cv2 as cv
import numpy as np
from scipy import signal

path = (
    Path(sys.argv[1])
    if len(sys.argv) > 1
    else Path(
        "Neo Frontier Sheriff (Old West) __ Valorant - NOOB NOOB FRUIT (720p, h264).mp4"
    )
)
cv.setNumThreads(2)
with av.open(str(path)) as media:
    a = list(media.decode(audio=0))
    sr = a[0].sample_rate
    t0 = float(a[0].time)
    audio = np.concatenate([f.to_ndarray() for f in a], axis=1).mean(axis=0)
with av.open(str(path)) as media:
    ref = next(f for f in media.decode(video=0) if f.time >= 4.0).to_ndarray(
        format="gray"
    )
mask = np.zeros_like(ref)
mask[85:490, 100:630] = 255
points = cv.goodFeaturesToTrack(ref, 170, 0.006, 9, mask=mask)
rows = []
with av.open(str(path)) as media:
    for i, f in enumerate(media.decode(video=0)):
        t = float(f.time)
        img = f.to_ndarray(format="bgr24")
        gray = cv.cvtColor(img, cv.COLOR_BGR2GRAY)
        p, status, err = cv.calcOpticalFlowPyrLK(
            ref, gray, points, None, winSize=(25, 25), maxLevel=3
        )
        good = (status.ravel() == 1) & (err.ravel() < 25)
        dx = dy = q = 0.0
        if good.sum() > 10:
            M, keep = cv.findHomography(points[good], p[good], cv.RANSAC, 2)
            if M is not None:
                c = M @ np.array([640, 360, 1])
                dx, dy = c[:2] / c[2] - [640, 360]
                q = keep.sum() / len(points)
        area = img[175:485, 655:900]
        flash = int(((area[:, :, 2] > 243) & (area[:, :, 1] > 172)).sum())
        fg = int((cv.absdiff(gray[25:, 645:], ref[25:, 645:]) > 46).sum())
        start = max(0, round((t - t0) * sr))
        x = audio[start : start + round(sr / 60)]
        db = 20 * np.log10(1e-8 + np.std(x))
        rows.append(
            [
                i,
                round(t, 6),
                round(db, 2),
                flash,
                fg,
                *[round(e, 4) for e in [dx, dy, q]],
            ]
        )
data = np.array(rows)

# The camera does not pan. A shot must move the background abruptly and
# have a bright muzzle flash. The two checks reject glints on the cylinder.
shots = np.flatnonzero(
    (np.diff(data[:, 6], prepend=0) > 25) & (data[:, 7] > 0.85) & (data[:, 3] > 1400)
)
if len(rows) != 1260 or list(shots) != [170, 209, 247, 433, 453, 474] or sr != 44100:
    raise ValueError("Expected the supplied 21 s Old West recording at 720p60")
actions = [
    (1, 60, "draw"),
    (84, 144, "draw"),
    (279, 414, "reload"),
    (525, 660, "reload"),
    (683, 1196, "inspect"),
]
for i in shots:
    actions.append((i, i + 23, "fire"))
with open("Sheriff-frames.csv", "w", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(
        "index0,pts_s,audio_dbfs,bright_px,changed_px,scene_dx_px,scene_dy_px,inlier_ratio,action,shot_no,flash".split(
            ","
        )
    )
    for i, row in enumerate(rows):
        active = [name for lo, hi, name in actions if lo <= i < hi]
        # During the fast sequence the next shot supersedes the previous shot.
        action = active[-1] if active else "idle"
        n = int(np.searchsorted(shots, i, side="right"))
        flash = bool(n and i - shots[n - 1] < 5 and row[3] > 800)
        writer.writerow([*row, action, n if i in shots else "", int(flash)])

# Use the three isolated shots to estimate return to zero, without a
# subsequent impulse during recovery. Record residual kick on rapid fire.
curve = np.median([data[i : i + 24, 6] - data[i - 1, 6] for i in shots[:3]], axis=0)
print("shots", shots, data[shots, 1], "isolated recoil", curve.round(2))
print("rapid peaks", data[shots[3:], 6], "before each shot", data[shots[3:] - 1, 6])
print("trailing edge of flash", [sum(data[i : i + 5, 3] > 800) for i in shots])

# Each preview and its embedded sample share the same PCM. Trim the
# capture offset once, then play immediately at the game event.
samples = {
    "shot": (3.004, 0.628, 48000, 0.09),
    "draw": (0.197, 0.80, 24000, 0.045),
    "reload": (8.914, 2.25, 32000, 0.085),
    "inspect": (11.55, 8.55, 32000, 0.15),
}
for name, (start, duration, rate, fade) in samples.items():
    k = round((start - t0) * sr)
    clip = audio[k : k + round(duration * sr)]
    y = signal.sosfilt(
        signal.butter(2, 32, fs=sr, btype="highpass", output="sos"), clip
    )
    y = signal.resample_poly(y, rate, sr)[: round(duration * rate)]
    times = np.arange(len(y)) / rate
    y *= np.clip(times / (0.001 if name == "shot" else 0.024), 0, 1) * np.clip(
        (duration - times) / fade, 0, 1
    )
    peak = max(abs(y))
    # Preserve the difference between the report and the quieter mechanisms.
    pcm = np.rint(y * min(1.42, 0.965 / peak) * 32767).astype("<i2")
    print(name, len(pcm) / rate, round(float(peak), 3))
    with wave.open("Sheriff-" + name + ".wav", "wb") as dest:
        dest.setparams((1, 2, rate, 0, "NONE", "NONE"))
        dest.writeframes(pcm.tobytes())

review = Path("Sheriff-review.html")
if review.exists():
    prefix, rest = review.read_text(encoding="utf-8").split(
        '<script id="data" type="text/plain">', 1
    )
    csv_rows = Path("Sheriff-frames.csv").read_text().split("\n", 1)[1]
    review.write_text(
        prefix
        + '<script id="data" type="text/plain">\n'
        + csv_rows
        + "</script>"
        + rest.split("</script>", 1)[1],
        encoding="utf-8",
        newline="\n",
    )
