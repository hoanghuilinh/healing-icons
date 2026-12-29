import { spec, net, mang, khoet } from "./_dung.mjs";
const LUNG = "M2.25 8.75v-4a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2v2.287", TRUOC = "M15.729 8.537a2 2 0 0 0-1.979-1.787h-9.5a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2h4", CANG = "M12.75 13.75v-1.5a1.5 1.5 0 0 1 3 0v1.5", KHOA = "M16.25 13.75h-4a1 1 0 0 0-1 1v1.5a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1.5a1 1 0 0 0-1-1";
// Nền outline-duo giữ góc khoét của hình gốc, để lúc dấu co hay nhấc lên không lòi góc xám ở chỗ không có nét.
const NEN = "M4.25 6.75H13.75C14.855 6.75 15.75 7.645 15.75 8.75V8.81218C15.2906 8.61139 14.7833 8.5 14.25 8.5C12.2614 8.5 10.6336 10.049 10.5078 12.0059C9.60138 12.5826 9 13.5961 9 14.75V15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75Z";
const LUNGT = "M15.75 9.844a.75.75 0 0 1-.75-.75V6.25C15 5.561 14.439 5 13.75 5H8.364a.75.75 0 0 1-.585-.281l-.603-.752a1.24 1.24 0 0 0-.975-.467H4.25C3.561 3.5 3 4.061 3 4.75v4a.75.75 0 0 1-1.5 0v-4A2.753 2.753 0 0 1 4.25 2h1.951c.838 0 1.62.375 2.145 1.029l.378.471h5.026a2.753 2.753 0 0 1 2.75 2.75v2.844a.75.75 0 0 1-.75.75";
const TRUOCT = "M4.25 6h9.5a2.75 2.75 0 0 1 2.75 2.75v4.5A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75v-4.5A2.75 2.75 0 0 1 4.25 6";
const LUNGD = "M4.25 2A2.75 2.75 0 0 0 1.5 4.75V6.5h.08v3h14.84v-3h.08v-.25a2.75 2.75 0 0 0-2.75-2.75H8.724l-.378-.472A2.75 2.75 0 0 0 6.201 2z", TRUOCD = "M1.5 6.5h15v6.75A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75z";
const KHOAT = "M12.25 13h4A1.75 1.75 0 0 1 18 14.75v1.5A1.75 1.75 0 0 1 16.25 18h-4a1.75 1.75 0 0 1-1.75-1.75v-1.5A1.75 1.75 0 0 1 12.25 13";
// Khoảng hở 1,5 quanh ổ khoá đi theo càng và thân khoá, nên khoá không dính vào thư mục ở một màu.
const HO = [["cang", CANG], ["khoa", KHOA]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("");
const CHE = `<path data-part="truoc" fill="#000" d="${TRUOCD}"/>`;
export default {
  y: "Càng khoá bật mở thả cho thư mục nhấc lên hé nắp, rồi càng sập xuống khoá lại, nắp đóng chặt và cả hai lún một nhịp",
  spec: spec(900, {
    // Dấu nằm sát mép 18: lúc động giữ lùi vào 0,1 (0,13 px ở cỡ 24) để nét làm tròn của trình duyệt không lem ra ngoài khung.
    khoa: { o: "14.25 18", tx: "2L -.1, 897L -.1, 899L 0", ty: "2L -.1, 60G -.25, 500L -.25, 590O -.4, 640L -.4, 770G -.25, 860G -.1, 897L -.1, 899L 0", sy: "130O .88, 290O 1, 515L 1, 590O .84, 630G .86, 790G 1" },
    cang: { o: "15.75 13.75", up: "khoa", r: "130G 0, 310O 40, 410G 38, 520F 0", ty: "130G 0, 310O -.35, 410G -.35, 520F 0" },
    than: { o: "9 16", ty: "130G 0, 280O -1.2, 420G -1.15, 525F 0, 590O .6, 710G -.1, 810G 0", sy: "525L 1, 590O .95, 710G 1" },
    lung: { o: "9 9", up: "than", sy: "170G 1, 340O 1.07, 420G 1.07, 535F .97, 700G 1" },
    truoc: { o: "9 16", up: "than", sy: "170G 1, 340O .98, 420G .98, 535F 1.02, 700G 1" },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG) + net("truoc", TRUOC) + net("cang", CANG, 2) + net("khoa", KHOA, 2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + mang("khoa", KHOA, 2, 'opacity=".3"') + net("lung", LUNG) + net("truoc", TRUOC) + net("cang", CANG) + net("khoa", KHOA),
    fill: khoet(HO, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + net("cang", CANG, 2) + mang("khoa", KHOAT, 2),
    "fill-duo": khoet(HO, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(HO + CHE, mang("lung", LUNGD), "b") + net("cang", CANG) + mang("khoa", KHOAT),
  },
};
