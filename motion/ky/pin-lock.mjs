import { spec, net, mang } from "./_dung.mjs";
import { veGhim, ghim, baBan, BAN } from "./pin-clock.mjs";
// y: đáy càng khoá, tức đỉnh thân khoá của hai bản nét: 17.6667 ở hai bản Outline, 18.3333 ở Fill, 17 ở Fill Duo.
const Y = { outline: 17.6667, "outline-duo": 17.6667, fill: 18.3333, "fill-duo": 17 };
const cang = (y) => `M17 ${y}V${y - 2}C17 ${y - 3.104} 17.896 ${y - 4} 19 ${y - 4}C20.104 ${y - 4} 21 ${y - 3.104} 21 ${y - 2}V${y}`;
const KHOA = "M21.6667 17.6667H16.3333C15.5973 17.6667 15 18.264 15 19V21C15 21.736 15.5973 22.3333 16.3333 22.3333H21.6667C22.4027 22.3333 23 21.736 23 21V19C23 18.264 22.4027 17.6667 21.6667 17.6667Z";
const khoaT = (y) => `M16.3333 ${y - 1}h5.3333A2.3333 2.3333 0 0 1 24 ${y + 1.3333}v2A2.3333 2.3333 0 0 1 21.6667 ${y + 5.6667}h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 16.3333 ${y - 1}`;
const lo = (p, d, w) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const ho = (h, y, bot = 0) => lo("cang" + h, cang(y), 6 - bot) + lo("khoa" + h, khoaT(y), 4 - bot);
const DUR = 920, MO = 165, SAP = 455;
export default {
  y: "Càng khoá bật mở hích cây ghim nhổm lên khỏi mặt đất, càng sập xuống khoá lại thì ghim bị đóng phập xuống, lún trên mũi nhọn rồi lắc nhẹ và đứng yên",
  spec: spec(DUR, {
    ...ghim(DUR, { cham: MO, nghieng: -3.5, nhay: 1.15, dap: SAP - MO, lun: 0.9, lac: 1.1 }),
    ...baBan({
      khoa: { o: "19 23.3333", tx: "2L -.16, 50G -.36, 120L -.36, 200O -.6, 380L -.6, 440L -.5, 570L -.5, 720G -.36, 820G -.16, 918.6L -.16, 919.3L 0", ty: "2L -.16, 50G -.4, 330L -.4, 720L -.4, 820G -.16, 918.6L -.16, 919.3L 0", sy: "120O .84, 270O .94, 380L .94, 455F .92, 530O .81, 570G .83, 740P 1" },
      cang: { o: "21 17.6667", up: "khoa", r: "120G 0, 300P 49, 355L 49, 455F 0" },
    }),
  }, { tron: true }),
  ve: veGhim({
    phai: ["M18.9665 9.6699C18.6283 5.5644 15.1943 2.3333 11 2.3333", "M18.9731 9.6807C18.5904 5.3015 14.9667 2.3333 11 2.3333"],
    khuyet: lo("than", cang(17.6667), 6) + lo("than", khoaT(17.6667), 4), ho: ho("", 17.6667, 0.3), hoT: ho("T", 18.3333), hoD: ho("D", 17),
  }, (c, s) => { const h = BAN[s], y = Y[s]; return h ? net("cang" + h, cang(y), c) + mang("khoa" + h, khoaT(y), c) : (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", cang(y), c) + net("khoa", KHOA, c); }),
};
