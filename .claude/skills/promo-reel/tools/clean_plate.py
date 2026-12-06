"""Remove a list that is burned into a static-camera clip, so it can be re-set in a new font.
usage: python3 -I clean_plate.py first.png last.png out_plate.png TITLE_BOXES ITEM_BOX EMOJI_BOXES
  boxes are y0:y1:x0:x1 (comma-separated lists). Text present from frame 0 (title, numerals) is found as bright,
  low-saturation pixels in first.png inside TITLE_BOXES and inpainted (OpenCV Telea); items that appear later are
  found as last-vs-first differences inside ITEM_BOX and filled from first.png (clean there). EMOJI_BOXES are masked
  whole. Writes an RGBA plate (feathered mask as alpha) to overlay on the clip in ffmpeg before the new text.
  Needs: pip install opencv-python-headless."""
import sys, cv2, numpy as np
F = cv2.imread(sys.argv[1]); L = cv2.imread(sys.argv[2]); out = sys.argv[3]
box = lambda s: [tuple(int(v) for v in b.split(':')) for b in s.split(',') if b]
H, W = F.shape[:2]
def white(img, thr):
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV); return ((hsv[..., 2] > thr) & (hsv[..., 1] < 45)).astype(np.uint8)
reg = np.zeros((H, W), np.uint8)
for y0, y1, x0, x1 in box(sys.argv[4]): reg[y0:y1, x0:x1] = 1
m1 = white(F, 215) * reg
emo = np.zeros((H, W), np.uint8)
for y0, y1, x0, x1 in box(sys.argv[6] if len(sys.argv) > 6 else ''): emo[y0:y1, x0:x1] = 1
reg2 = np.zeros((H, W), np.uint8)
for y0, y1, x0, x1 in box(sys.argv[5]): reg2[y0:y1, x0:x1] = 1
d = cv2.absdiff(L, F).max(axis=2)
m2 = ((d > 35) & (white(L, 190) > 0)).astype(np.uint8) * reg2
m = cv2.dilate(np.maximum(np.maximum(m1, m2), emo), np.ones((11, 11), np.uint8))
plate = cv2.inpaint(F, cv2.dilate(np.maximum(m1, emo * reg), np.ones((11, 11), np.uint8)), 9, cv2.INPAINT_TELEA)
alpha = np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 3) * 1.6, 0, 1)
cv2.imwrite(out, np.dstack([plate, (alpha * 255).astype(np.uint8)]))
