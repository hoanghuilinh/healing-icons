import { spec } from "./_td.mjs";
import goc, { vietHai } from "../ky/compose-2.mjs";
const DUR = 1000;
export default {
  y: "Bút tung lên khỏi ô rồi cắm xuống bên trái viết một chữ, nhảy vọt qua một quãng viết chữ thứ hai, đuôi bút vung ra ngoài, ô bập bênh mạnh theo tay tì, bút bay vòng về thì hai chữ rút theo",
  spec: spec(DUR, vietHai(DUR, {
    T: [135, 235, 360, 475, 630, 850, 965], nhay: 3.4, len: 2.4, goc: [-9, 8, 0, -14, -20], da: [1.3, -2.4], ve: [1.1, -1.1], cd: 1, khe: 1.7,
    o: { o: "12 21.3333", r: "225L 0, 305O -6, 360L -6, 465S 0, 540O 6, 630L 6, 800G -1.2, 930G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
