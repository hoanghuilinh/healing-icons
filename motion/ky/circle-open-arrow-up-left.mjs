import { spec } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { hinhVong, vongTen, veVongTen } from "./circle-open-arrow-down-left.mjs";
// Đuôi tên không rời vòng mà làm bản lề: cả tên quật quanh chỗ nối như dùi chiêng.
export const H = hinhVong(-135, -1);
const DAI = 13.9093, RAD = Math.PI / 180;
/** Tên quật quanh đuôi: quat là dãy mốc góc (độ, âm là về bên trái hướng chỉ). Trả về ba dãy mui, duoi, lech và nghieng cho `vongTen`. */
export const quatDuoi = (dur, quat) => { const g = doc("r", quat, dur), lui = ghi((t) => DAI * (Math.cos(g(t) * RAD) - 1), dur); return { mui: lui, duoi: lui, lech: ghi((t) => DAI * Math.sin(g(t) * RAD), dur), nghieng: quat }; };
const DUR = 900;
export default {
  y: "Mũi tên là dùi chiêng cắm đuôi ở miệng vòng: ngả sang phải lấy đà rồi quật sang trái gõ vào thành vòng, chiêng dạt đi móp nhẹ, miệng toác ra, dùi dội về, chiêng đung đưa rồi yên",
  spec: spec(DUR, vongTen(DUR, H, {
    ...quatDuoi(DUR, "170S 7, 205L 7, 335F -17, 362L -17, 540S 5, 705S -1.5, 840G 0"),
    cup: "205L 0, 320F 5, 365O 0",
    ngang: "170S .4, 215L .4, 330G .2, 410O -1.05, 440L -1.05, 600S .5, 760S -.1, 860G 0",
    be: "330L 1, 385O .97, 480S 1.03, 620S .99, 760G 1", doc: "330L 1, 385O 1.025, 480S .975, 620S 1.01, 760G 1",
    g2: "170S 21, 215L 21, 330L 25, 400O 40, 440L 40, 600S 22, 790G 24.44",
  }), { tron: true }),
  ve: veVongTen(H, "M18.836 18.836c3.7747-3.7747 3.7747-9.896 0-13.6707s-9.896-3.7747-13.6707 0-3.7747 9.896 0 13.6707c2.7667 2.7667 6.792 3.5053 10.232 2.2173", "M10 11.4147v3.5853c0 .552-.448 1-1 1s-1-.448-1-1V9c0-.552.448-1 1-1h6c.552 0 1 .448 1 1s-.448 1-1 1h-3.5853l8.7987 8.7973c1.532-1.8467 2.4547-4.216 2.4547-6.7973 0-5.8813-4.7853-10.6667-10.6667-10.6667S1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667c2.5813 0 4.9507-.9227 6.7987-2.4547l-8.7987-8.7973Z"),
};
