"""Trading and logistics picture: the ship and the truck inside the circle, the
plane flying out over its top edge. Usage: sector-cargo.py photo cutout.png out.webp"""
import sys, cv2, numpy as np
im = cv2.imread(sys.argv[1]); a = cv2.imread(sys.argv[2], -1)[:, :, 3]
hole = cv2.dilate((a > 8).astype(np.uint8), np.ones((13, 13)))
sky = cv2.inpaint(im, hole, 9, cv2.INPAINT_TELEA); soft = cv2.GaussianBlur(sky, (0, 0), 14)
m = cv2.GaussianBlur(hole.astype(np.float32), (0, 0), 5)[..., None]; sky = sky * (1 - m) + soft * m
at = lambda i, s, x, y, b: cv2.warpAffine(i, np.float32([[s, 0, x], [0, s, y]]), (640, 800), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_LINEAR, borderMode=b)
bg = at(sky.astype(np.float32), 1.0, -45, 30, cv2.BORDER_REPLICATE) * 1.05
P, A = at(im.astype(np.float32), .92, -36, -18, cv2.BORDER_REPLICATE), at(a.astype(np.float32) / 255, .92, -36, -18, cv2.BORDER_CONSTANT)
c = np.zeros((800, 640), np.float32); cv2.circle(c, (320, 480), 314, 1.0, -1, cv2.LINE_AA)
rgb = np.where((c > .01)[..., None], P * 1.12 * A[..., None] + bg * (1 - A[..., None]), P * 1.12)
cv2.imwrite(sys.argv[3], np.dstack([np.clip(rgb, 0, 255), np.maximum(c, A) * 255]).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86])
