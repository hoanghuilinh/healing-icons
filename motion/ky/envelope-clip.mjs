import { spec, net, den } from "./_dung.mjs";
import { mauDuong } from "./chats.mjs";
import { phongBiNe, theoXien, vePhongBi } from "./envelope-arrow-right.mjs";
const KEP = "M19.6667 19V16.3333C19.6667 15.4133 18.92 14.6667 18 14.6667C17.08 14.6667 16.3333 15.4133 16.3333 16.3333V19.6667C16.3333 21.508 17.8253 23 19.6667 23C21.508 23 23 21.508 23 19.6667V17", MAU = mauDuong(KEP, 0.4);
/** Kẹp cắn góc thư: kep là chuyển động của chiếc kẹp (sy: dây thép giãn ra lúc há, dồn lại lúc cắn). */
export const kepThu = (dur, { kep, than, nap, hep }) => { const M = theoXien(dur, kep); return { ...phongBiNe(dur, { than, nap, vat: (t) => MAU.map(M(t)), y: 12, x: 12.3333, hep, khe: 1.3, che: 1 }), kep }; };
const DUR = 920;
export default {
  y: "Kẹp nhấc khỏi góc thư, há ra, nắp thư phồng lên vì được thả, rồi kẹp thọc xuống ngoạm lấy góc, vòng thép siết lại, nắp sập kín và cả lá thư trĩu góc xuống rồi bật về",
  spec: spec(DUR, kepThu(DUR, {
    kep: { o: "19.6667 23", tx: "15L -.1, 210S -.8, 260L -.8, 385F -.4, 500O -1.1, 660G -.16, 917L -.16, 919L 0", ty: "15L -.1, 210S -.9, 260L -.9, 385F -.16, 917L -.16, 919L 0", r: "210S -13, 260L -13, 385F 1, 500O 5, 660G -1.5, 800G 0", sy: "40L 1, 210S 1.06, 330L 1.06, 450O .88, 600G 1.02, 720G 1" },
    than: { o: "4 5.3333", ty: "30L 0, 220S -1.3, 270L -1.3, 395F 0", r: "30L 0, 220S -2.5, 270L -2.5, 395F 0, 500O 4.5, 670G -1.2, 810G 0" },
    nap: "40L 0, 230O -1.8, 300L -1.8, 410F .5, 560G -.2, 680G 0",
  }), { tron: true }),
  ve: vePhongBi({ y: 12, x: 12.3333, ho: `<path data-part="kep" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${KEP}"/>` + den("che", "M30 14.1H22.7L22.1 14.25L20.4 12.45V40H30Z"), dau: (c) => net("kep", KEP, c) }),
};
