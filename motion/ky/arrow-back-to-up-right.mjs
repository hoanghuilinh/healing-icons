import { spec } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { khungTen, veKhungTen } from "./arrow-back-to-bottom-left.mjs";
export const HUONG = [1, -1];
const DAY = 19, DINH = 6.344, DO = 180 / Math.PI;
/** khungTen thêm phần khung xô nghiêng như hình bình hành: dinh, day là quãng trượt ngang của cạnh trên và cạnh dưới (dương là sang phải). Hai cánh chỉ trượt theo cạnh trên, không xiên, nên nét cánh không đổi dày. */
export const khungXo = (dur, { dinh, day, ...moc }) => {
  const S = khungTen(dur, HUONG, moc), D = doc("tx", dinh, dur), B = doc("tx", day, dur);
  const P = spec(dur, { xo: { o: `12 ${DAY}`, tx: ghi(B, dur), k: ghi((t) => Math.atan((B(t) - D(t)) / (DAY - DINH)) * DO, dur) }, canh: { o: "12 12", tx: ghi(D, dur) } }).parts;
  const parts = Object.fromEntries(Object.entries(S.parts).map(([k, p]) => [k, k === "yen" ? p : { ...p, up: k === "ca" || k === "cb" ? "canh" : "xo" }]));
  return { ...S, parts: { ...parts, xo: P.xo, canh: P.canh } };
};
export default {
  y: "Cả khung ngả người ra sau lấy đà, mũi tên vọt sang phải kéo cạnh trên xô nghiêng theo, đáy khung còn ì lại phía sau, rồi đáy giật chạy theo kịp, khung đung đưa một cái và đứng thẳng",
  spec: khungXo(900, {
    dinh: "160S -1.8, 190L -1.8, 350O 1.8, 440L 1.8, 620S -.5, 780S 0", day: "160S .5, 190L .5, 310S -1.7, 400L -1.7, 560S 1, 720S -.2, 850S 0",
    dau: "160S -2.2, 185L -2.2, 345O 1.7, 440L 1.7, 640S -.3, 790S 0", duoi: "155S 2.6, 190L 2.6, 360S 3, 430L 3, 640S -.6, 800S 0", canh: "160S 6, 185L 6, 270O 10, 380O -5, 520S 0",
  }),
  ve: veKhungTen(HUONG, {
    fill: [
      "M18.3333 20H5.6667c-2.0227 0-3.6667-1.644-3.6667-3.6667V9c0-2.0227 1.644-3.6667 3.6667-3.6667H18.656c.552 0 1 .448 1 1s-.448 1-1 1H5.6667c-.9187 0-1.6667.748-1.6667 1.6667v7.3333c0 .9187.748 1.6667 1.6667 1.6667H18.3333c.9187 0 1.6667-.748 1.6667-1.6667v-4c0-.552.448-1 1-1s1 .448 1 1v4c0 2.0227-1.644 3.6667-3.6667 3.6667Z",
      "M15 11.3333c-.256 0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024 0-1.4147l3.2827-3.2827-3.2827-3.2827c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l3.9893 3.9907c.3907.3907.3907 1.024 0 1.4147l-3.9893 3.9893c-.1947.1947-.4507.2933-.7067.2933Z",
    ],
    duo: [
      "M18.3333 20H5.6667C3.644 20 2 18.356 2 16.3333V9C2 6.9773 3.644 5.3333 5.6667 5.3333H18.656C19.208 5.3333 19.656 5.7813 19.656 6.3333 19.656 6.8853 19.208 7.3333 18.656 7.3333H5.6667C4.748 7.3333 4 8.0813 4 9V16.3333C4 17.252 4.748 18 5.6667 18H18.3333C19.252 18 20 17.252 20 16.3333V12.3333C20 11.7813 20.448 11.3333 21 11.3333 21.552 11.3333 22 11.7813 22 12.3333V16.3333C22 18.356 20.356 20 18.3333 20Z",
      "M15 11.3333C14.744 11.3333 14.488 11.236 14.2933 11.04 13.9027 10.6493 13.9027 10.016 14.2933 9.6253L17.576 6.3427 14.2933 3.06C13.9027 2.6693 13.9027 2.036 14.2933 1.6453 14.684 1.2547 15.3173 1.2547 15.708 1.6453L19.6973 5.636C20.088 6.0267 20.088 6.66 19.6973 7.0507L15.708 11.04C15.5133 11.2347 15.2573 11.3333 15.0013 11.3333H15Z",
    ],
  }),
};
