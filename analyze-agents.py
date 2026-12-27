# /// script
# requires-python = ">=3.10"
# dependencies = ["av", "opencv-python-headless", "scipy", "numpy"]
# ///
"""Inspect the two local 60 fps ability clips and export Jett's isolated cues."""
from pathlib import Path
import csv
import wave

import av
import cv2 as cv
import numpy as np
from scipy.signal import resample_poly

clips = {
    "Jett": "Valorant All Jett abilities - RIB (1080p, h264).mp4",
    "Neon": "NEON - ALL ABILITIES EXPLAINED! - the1ZK - VALORANT (720p, h264).mp4",
}
# Seconds on the original audio track. Ignore the commentary in the Neon tutorial.
cues = {
    "cloud": (2.696, 3.535),
    "lift": (14.382, 15.348),
    "dash": (17.459, 17.984),
    "blades": (22.527, 23.816),
    "knife": (25.176, 25.469),
    "volley": (33.245, 33.938),
}
out = Path("test-results")
out.mkdir(exist_ok=True)
cv.setNumThreads(2)

def samples(path):
    with av.open(path) as src:
        frames = list(src.decode(audio=0))
        rate = frames[0].sample_rate
        return np.concatenate([f.to_ndarray().mean(axis=0) for f in frames]), rate, float(frames[0].time)

def cut(audio, rate, offset):
    for name, (start, end) in cues.items():
        a, b = (round((t - offset) * rate) for t in [start, end])
        signal = resample_poly(audio[a:b], 24000, rate)
        signal *= min(2, 0.89/max(abs(signal)))
        signal[:120] *= np.linspace(0,1,120)
        signal[-800:] *= np.linspace(1,0,800)
        with wave.open("assets/jett-" + name + ".wav","wb") as dest:
            dest.setparams((1,2,24000,0,"NONE","NONE"))
            dest.writeframes(np.rint(signal * 32767).astype("<i2").tobytes())

def measure(name,path):
    audio, rate, offset = samples(path)
    if name=="Jett":
        cut(audio,rate,offset)
    with av.open(path) as src, (out/(name+"-frames.csv")).open("w",newline="") as f:
        src.streams.video[0].codec_context.thread_type = "AUTO"
        w=csv.writer(f)
        w.writerow(["index0","pts_s","audio_dbfs","mean_change","blue_px_320x180","C_white","Q_white","E_white","X_white"])
        prev = None
        for i,frame in enumerate(src.decode(video=0)):
            t = float(frame.time)
            img = frame.reformat(width=320,height=180,format="bgr24").to_ndarray()
            y=cv.cvtColor(img,cv.COLOR_BGR2GRAY)
            motion = cv.absdiff(y,prev).mean() if prev is not None else 0
            prev=y
            blue=cv.countNonZero(cv.inRange(img,(186,115,0),(255,255,135)))
            counts = [cv.countNonZero(cv.inRange(img[160:173,x-5:x+5],(190,190,190),(255,255,255))) for x in (132,151,169,188)]
            k=max(0,round((t-offset)*rate))
            group=audio[k:k+round(rate/60)]
            db=20*np.log10(1e-8+(group.std() if len(group) else 0))
            w.writerow([i,round(t,6),round(db,2),round(motion,3),blue,*counts])
        print(name, i+1,"frames, last timestamp",round(t,6),flush=True)
for name,path in clips.items():
    measure(name,path)
