
import av, os, sys, csv
import numpy as np

path = sys.argv[1]
name = os.path.basename(path).replace('.mp4', '')
rows = []
prev = None
with av.open(path) as c:
    stream = c.streams.video[0]
    fps = float(stream.average_rate)
    index = 0
    for frame in c.decode(video=0):
        img = frame.to_ndarray(format='rgb24')
        arr = img.astype(np.int16)
        lum = float(arr.mean())
        motion = 0.0 if prev is None else float(np.abs(arr - prev).mean())
        # saturated cyan/blue energy in the lower half (blade / effects)
        h, w, _ = arr.shape
        hh = h // 2
        region = arr[hh:, w // 2:]
        r, g, b = region[..., 0], region[..., 1], region[..., 2]
        glow = float(((b > 140) & (g > 120) & (r < 0.6 * b)).mean())
        rows.append((index, round(index / fps, 4), round(lum, 2), round(motion, 3), round(glow, 5)))
        prev = arr
        index += 1

os.makedirs('clips/csv', exist_ok=True)
out = 'clips/csv/' + name + '.csv'
with open(out, 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(['frame', 'seconds', 'luma', 'motion', 'cyan'])
    w.writerows(rows)

motion = np.array([r[3] for r in rows])
glow = np.array([r[4] for r in rows])
top = np.argsort(motion)[-6:][::-1]
print(name, 'frames', len(rows), 'fps', fps)
print('motion peaks:', [(int(i), rows[int(i)][1], float(motion[i])) for i in top])
if glow.max() > 0:
    hi = np.where(glow > glow.max() * 0.35)[0]
    print('cyan window frames', int(hi[0]), '->', int(hi[-1]), 'seconds', rows[int(hi[0])][1], '->', rows[int(hi[-1])][1])
print('csv', out)

