import { spec, net, mang, AN } from "./_dung.mjs";
import { canh, doi } from "./arrow-rotate-anticlockwise-check.mjs";
const CUNG = "M11 16.387a2.75 2.75 0 1 1 .563-2.887", DAU = "M9.25 13.75L11.75 13.75L11.75 11.25";
const MAY = "M14.75 13.494a3.74 3.74 0 0 0 1.5-2.994 3.74 3.74 0 0 0-2.786-3.609C13.278 4.577 11.362 2.75 9 2.75a4.5 4.5 0 0 0-4.5 4.5c0 .35.049.686.124 1.013A2.994 2.994 0 0 0 1.75 11.25c0 1.124.621 2.102 1.537 2.616",
  NEN = "M13.464 6.891C13.278 4.577 11.362 2.75 9 2.75a4.5 4.5 0 0 0-4.5 4.5c0 .35.049.686.124 1.013A2.994 2.994 0 0 0 3.549 14h.467a5.023 5.023 0 0 1 6.164-4.36c.406-.396.96-.64 1.57-.64C12.99 9 14 10.01 14 11.25l.024 2.303s.193.275.307.211A3.74 3.74 0 0 0 16.25 10.5a3.74 3.74 0 0 0-2.786-3.609",
  KHOI = "M14.146 6.327C13.704 3.864 11.535 2 9 2a5.256 5.256 0 0 0-5.25 5.25q0 .192.017.39A3.73 3.73 0 0 0 1 11.25a3.75 3.75 0 0 0 3.043 3.679C4.031 14.785 4 14.647 4 14.5a5.006 5.006 0 0 1 6.181-4.861A2.24 2.24 0 0 1 11.75 9 2.25 2.25 0 0 1 14 11.25v2.5c0 .383-.1.741-.269 1.057C15.612 14.267 17 12.552 17 10.5a4.495 4.495 0 0 0-2.854-4.173",
  TO = "M11.75 10.5a.75.75 0 0 0-.75.75v.374A3.504 3.504 0 0 0 5.5 14.5C5.5 16.43 7.07 18 9 18c.959 0 1.887-.4 2.546-1.098a.75.75 0 1 0-1.091-1.029A2.002 2.002 0 0 1 7 14.5c0-1.103.897-2 2-2 .495 0 .941.193 1.295.5H9.25a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 .75-.75v-2.5a.75.75 0 0 0-.75-.75";
// Mũi tên vòng chạm đáy khung, nên lúc quay thì nhấc lên một chút, thu nhẹ và ngắn hai cánh. Mây xoay quanh đúng tâm mũi tên nên khe giữa hai vật không đổi.
const o = "9 14.5", r = "140G -28, 640S 368, 820G 360", s = "140O .88, 560L .88, 720G 1", ty = "140O -.4, 560L -.4, 720G -.13, 949L -.13, 949.8L 0", op = doi(842);
const ten = (c, nghi = net("yen", CUNG, c) + net("yen", DAU, c)) => nghi + net("cung", CUNG, c, AN) + canh(DAU, c);
export default {
  y: "Mũi tên vòng ở đáy mây lùi lấy đà rồi quay trọn một vòng, mây bị cuốn nghiêng theo chiều quay rồi bật về, phồng lên và yên",
  spec: spec(950, {
    yen: { o, r, s, ty, op: op.yen }, canh: { o, r, s, ty, op: op.dong, d: "140O .4, 560L .4, 760G 0" }, cung: { o, r, s, ty, op: op.dong, d: "140O -.12, 440L -.12, 660S 0" },
    may: { o, r: "200L 0, 470S 8, 700G -2.5, 880G 0", ty: "140O -.35, 560L -.35, 720G -.1, 880G 0", s: "500L 1, 700S 1.035, 880G 1" },
  }, { tron: true }),
  ve: {
    outline: net("may", MAY) + ten(2),
    "outline-duo": mang("may", NEN, 2, 'opacity=".3"') + net("may", MAY) + ten(1),
    fill: mang("may", KHOI) + ten(2, mang("yen", TO, 2)),
    "fill-duo": mang("may", KHOI, 2, 'opacity=".4"') + ten(1, mang("yen", TO)),
  },
};
