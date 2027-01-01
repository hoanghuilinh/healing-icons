import { spec, mang, mo } from "./_dung.mjs";
import { vachVong, veManh } from "./arrow-down-to-line.mjs";
import { haiMuiTen, veMui, yenMui } from "./arrows-expand-x.mjs";
/** Vạch (vl và các khúc cong v0...) màu c. khuc 0: chỉ nét liền. */
export const veVach = (V, c, cong = true) => (veManh({ mui: [0, 0], huong: V.huong, dai: 4, canh: 1, vach: V }, ["", ""])[c === 2 ? "outline" : "outline-duo"].match(/<path [^>]*data-part="v[^>]*>/g) ?? []).filter((s) => cong || s.includes('"vl"')).join("");
/** Bốn style của hai mũi tên quanh một vạch màu phụ. vach(c): hình của vạch; to: [[fill A, fill B], [fill-duo A, fill-duo B]]. */
export const veQuanh = (A, B, vach, to) => {
  const net = yenMui(A) + yenMui(B), dong = veMui(A) + veMui(B), t = (i) => to[i].map((d) => mang("yen", d)).join("");
  return { outline: vach(2) + net + dong, "outline-duo": vach(1) + net + dong, fill: vach(2) + t(0) + dong, "fill-duo": mo(0.4, vach(2)) + t(1) + dong };
};
const COC = { dai: 6, toi: 11, canh: 4.714, khuc: 0 };
export const TRAI = { p: "a", H: { ...COC, mui: [2.3333, 12], huong: [-1, 0] } }, PHAI = { p: "b", H: { ...COC, mui: [21.6667, 12], huong: [1, 0] } };
export const VACH = { tam: [12, 12], huong: [-1, 0], dai: 16.6667, khuc: 6 };
export const TO = [["M8.3333 11H4.748l1.6267-1.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3.3333 3.3333c-.3907.3907-.3907 1.024 0 1.4147l3.3333 3.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.6267-1.6267h3.5853c.552 0 1-.448 1-1s-.448-1-1-1Z", "M19.04 7.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.6267 1.6267h-3.5853c-.552 0-1 .448-1 1s.448 1 1 1h3.5853l-1.6267 1.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3333-3.3333c.3907-.3907.3907-1.024 0-1.4147l-3.3333-3.3333Z"], ["M8.3333 11H4.748L6.3747 9.3733C6.7653 8.9827 6.7653 8.3493 6.3747 7.9587 5.984 7.568 5.3507 7.568 4.96 7.9587L1.6267 11.292C1.236 11.6827 1.236 12.316 1.6267 12.7067L4.96 16.04C5.1547 16.2347 5.4107 16.3333 5.6667 16.3333 5.9227 16.3333 6.1787 16.236 6.3733 16.04 6.764 15.6493 6.764 15.016 6.3733 14.6253L4.7467 12.9987H8.332C8.884 12.9987 9.332 12.5507 9.332 11.9987 9.332 11.4467 8.884 10.9987 8.332 10.9987L8.3333 11Z", "M19.04 7.96C18.6493 7.5693 18.016 7.5693 17.6253 7.96 17.2347 8.3507 17.2347 8.984 17.6253 9.3747L19.252 11.0013H15.6667C15.1147 11.0013 14.6667 11.4493 14.6667 12.0013 14.6667 12.5533 15.1147 13.0013 15.6667 13.0013H19.252L17.6253 14.628C17.2347 15.0187 17.2347 15.652 17.6253 16.0427 17.82 16.2373 18.076 16.336 18.332 16.336 18.588 16.336 18.844 16.2387 19.0387 16.0427L22.372 12.7093C22.7627 12.3187 22.7627 11.6853 22.372 11.2947L19.0387 7.9613 19.04 7.96Z"]];
const DUR = 900;
// vong dương là vạch cong sang trái. Khe mũi trái = 1,67 + duoi - vong, mũi phải = 1,67 + duoi + vong.
export default {
  y: "Vạch như dây đàn tự ngân: rung nhỏ rồi mạnh dần, hút hai đầu mũi tên rụt lại, tới nhịp to nhất thì quất sang trái bắn mũi trái đi, quất sang phải bắn mũi phải đi, rồi tiếng ngân tắt dần và hai mũi về chỗ",
  spec: spec(DUR, {
    ...haiMuiTen(DUR, TRAI, PHAI, {
      mui: "133.33S -1.9, 166.67L -1.9, 250F .7, 300O 1, 466.67L 1, 683.33S -.3, 850S 0", duoi: "133.33S 0, 150L 0, 200F .8, 283.33S 1.1, 400S 1.6, 483.33L 1.6, 700S -.3, 850S 0",
      cup: "133.33S -5, 166.67L -5, 250F 9, 333.33O -7, 483.33S 0",
    }, {
      mui: "133.33S -1.9, 216.67L -1.9, 300F .7, 350O 1, 500L 1, 716.67S -.3, 866.67S 0", duoi: "133.33S 0, 200L 0, 250F .7, 333.33S 1.1, 450S 1.6, 516.67L 1.6, 733.33S -.3, 866.67S 0",
      cup: "133.33S -5, 216.67L -5, 300F 9, 383.33O -7, 533.33S 0",
    }),
    ...vachVong(DUR, VACH, { vong: "50S -.4, 100S .65, 150S -.85, 200S 1.5, 250S -1.25, 300S .9, 350S -.7, 400S .55, 450S -.4, 500S .28, 550S -.18, 600S .1, 650S 0" }),
  }, { tron: true }),
  ve: veQuanh(TRAI, PHAI, (c) => veVach(VACH, c), TO),
};
