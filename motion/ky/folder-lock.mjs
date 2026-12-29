import { spec, net, mang, khoet } from "./_dung.mjs";
const LUNG = "M2.25 8.75v-4a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2v2.287", TRUOC = "M15.729 8.537a2 2 0 0 0-1.979-1.787h-9.5a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2h4", CANG = "M12.75 13.75v-1.5a1.5 1.5 0 0 1 3 0v1.5", KHOA = "M16.25 13.75h-4a1 1 0 0 0-1 1v1.5a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1.5a1 1 0 0 0-1-1";
const NEN = "M4.25 6.75h9.5a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2h-9.5a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2";
const LUNGT = "M15.75 9.844a.75.75 0 0 1-.75-.75V6.25C15 5.561 14.439 5 13.75 5H8.364a.75.75 0 0 1-.585-.281l-.603-.752a1.24 1.24 0 0 0-.975-.467H4.25C3.561 3.5 3 4.061 3 4.75v4a.75.75 0 0 1-1.5 0v-4A2.753 2.753 0 0 1 4.25 2h1.951c.838 0 1.62.375 2.145 1.029l.378.471h5.026a2.753 2.753 0 0 1 2.75 2.75v2.844a.75.75 0 0 1-.75.75";
const TRUOCT = "M4.25 6h9.5a2.75 2.75 0 0 1 2.75 2.75v4.5A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75v-4.5A2.75 2.75 0 0 1 4.25 6";
const LUNGD = "M4.25 2A2.75 2.75 0 0 0 1.5 4.75V6.5h.08v3h14.84v-3h.08v-.25a2.75 2.75 0 0 0-2.75-2.75H8.724l-.378-.472A2.75 2.75 0 0 0 6.201 2z", TRUOCD = "M1.5 6.5h15v6.75A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75z";
const KHOAT = "M12.25 13h4A1.75 1.75 0 0 1 18 14.75v1.5A1.75 1.75 0 0 1 16.25 18h-4a1.75 1.75 0 0 1-1.75-1.75v-1.5A1.75 1.75 0 0 1 12.25 13";
// Khoảng hở 1,5 quanh ổ khoá đi theo càng và thân khoá, nên khoá không dính vào thư mục ở một màu.
const HO = [["cang", CANG], ["khoa", KHOA]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("");
const CHE = `<path data-part="truoc" fill="#000" d="${TRUOCD}"/>`;
export default {
  y: "Càng khoá bật mở làm nắp thư mục hé ra, rồi càng sập xuống khoá lại, nắp đóng chặt và cả hai lún một nhịp",
  spec: spec(900, {
    // Dấu nằm sát mép 18: lúc động giữ lùi vào 0,1 (0,13 px ở cỡ 24) để nét làm tròn của trình duyệt không lem ra ngoài khung.
    khoa: { o: "14.25 18", tx: "2L -.1, 897L -.1, 899L 0", ty: "2L -.1, 60G -.25, 300O -.45, 500G -.4, 590O -.4, 710O -.45, 840G -.1, 897L -.1, 899L 0", sy: "130O .88, 290O 1, 515L 1, 590O .84, 730O 1" },
    cang: { o: "12.75 13.75", up: "khoa", r: "130G 0, 310P -36, 410G -34, 520F 0", ty: "130G 0, 310O -.45, 410G -.45, 520F 0" },
    than: { o: "9 16", ty: "515L 0, 600O .7, 790G 0", sy: "515L 1, 600O .95, 790G 1" },
    lung: { o: "9 9", up: "than", sy: "170G 1, 340O 1.17, 420G 1.16, 535F .96, 720G 1" },
    truoc: { o: "9 16", up: "than", sy: "170G 1, 340O .95, 420G .955, 535F 1.02, 720G 1" },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG) + net("truoc", TRUOC) + net("cang", CANG, 2) + net("khoa", KHOA, 2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + mang("khoa", KHOA, 2, 'opacity=".3"') + net("lung", LUNG) + net("truoc", TRUOC) + net("cang", CANG) + net("khoa", KHOA),
    fill: khoet(HO, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + net("cang", CANG, 2) + mang("khoa", KHOAT, 2),
    "fill-duo": khoet(HO, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(HO + CHE, mang("lung", LUNGD), "b") + net("cang", CANG) + mang("khoa", KHOAT),
  },
};
