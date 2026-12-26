"""Bakes one sector picture (640x800, transparent) for templates/sectorArch.js.
Inside the circle: the photo's own background, blurred and darkened, with the
person on top. Above the circle: only the head. Usage:
  sector-photos.py photo cutout.png out.webp x y width neckY [benchY headX]
x, y, width = crop box in photo pixels (height = width * 1.25); neckY = photo
row below which the body is cut to the circle; headX = left edge of the head.
Set SHARP=1 to keep the real background readable (a shop, a desk),\nRACK=x,y,w,h to show another part of the photo behind the person,
SKY=1 to swap a plain studio wall for a sky blue."""
import os, sys, cv2, numpy as np
src, cut, out = sys.argv[1:4]; x, y, w, neck = map(int, sys.argv[4:8]); bench = int(sys.argv[8]) if len(sys.argv) > 8 else None
img = cv2.imread(src).astype(np.float32); a = cv2.imread(cut, -1)[:, :, 3].astype(np.float32) / 255
if "healthcare" in cut:  # white cap on a pale wall: the cut-out missed its middle
    p = np.array([[273,166],[292,154],[325,152],[357,153],[385,165],[408,212],[402,221],[386,240],[374,241],[370,215],[355,190],[328,167],[300,163]], np.int32)
    m = np.zeros_like(a); cv2.fillPoly(m, [p], 1.0, cv2.LINE_AA); a = np.maximum(a, cv2.GaussianBlur(m, (3, 3), 0))
n, lab, st, _ = cv2.connectedComponentsWithStats((a > .5).astype(np.uint8)); big = 1 + np.argmax(st[1:, 4])
a *= cv2.dilate((lab == big).astype(np.uint8), np.ones((5, 5))).astype(np.float32)
if bench: a = np.maximum(a, np.clip((np.arange(a.shape[0]) - bench) / 40, 0, 1)[:, None].astype(np.float32))
inv = np.clip(1 - cv2.dilate(a, np.ones((9, 9))), 0, 1); k = (0, 0)
bg = cv2.GaussianBlur(img * inv[..., None], k, 22) / (cv2.GaussianBlur(inv, k, 22)[..., None] + 1e-3)
if os.environ.get("SHARP"): bg = cv2.GaussianBlur(img, k, 1.5) * 1.25
if os.environ.get("SKY"):  # plain studio wall -> sky; also takes the wall colour off the edges
    g = np.linspace(0, 1, img.shape[0])[:, None, None]; bg = np.float32([[[205, 135, 50]]]) * (1 - g) + np.float32([[[250, 215, 160]]]) * g; bg = np.broadcast_to(bg, img.shape) / .62 * .95
    a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3))), (3, 3), 0)
M = np.float32([[640 / w, 0, -x * 640 / w], [0, 640 / w, -y * 640 / w]])
W = lambda im, b=cv2.BORDER_REPLICATE: cv2.warpAffine(im, M, (640, 800), flags=cv2.INTER_CUBIC, borderMode=b)
R = os.environ.get("RACK")  # x,y,w,h of another part of the same photo to show behind the person
rack = None
if R:
    rx, ry, rw, rh = map(int, R.split(",")); rack = cv2.GaussianBlur(cv2.resize(img[ry:ry + rh, rx:rx + rw], (640, 640), interpolation=cv2.INTER_CUBIC), k, 2.2)
    rack = np.vstack([np.repeat(rack[:1], 160, 0), rack]) * .8
img, bg, a = W(img), rack if R else W(bg) * .62, np.clip(W(a, cv2.BORDER_CONSTANT if not bench else cv2.BORDER_REPLICATE), 0, 1)
c = np.zeros((800, 640), np.float32); cv2.circle(c, (320, 480), 314, 1.0, -1, cv2.LINE_AA)
head = (np.arange(800) < (neck - y) * 640 / w)[:, None].astype(np.float32)
if len(sys.argv) > 9: head = head * (np.arange(640) > (int(sys.argv[9]) - x) * 640 / w)[None].astype(np.float32)
al = np.maximum(c, a * head); person = a[..., None]
rgb = img * person + bg * (1 - person); rgb = np.where((c < .01)[..., None], img, rgb)
cv2.imwrite(out, np.dstack([np.clip(rgb, 0, 255), al * 255]).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 84])
