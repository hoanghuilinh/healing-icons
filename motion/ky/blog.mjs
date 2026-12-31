import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
const KHUNG = "M10.7233 21H6.3333C4.86 21 3.6667 19.8067 3.6667 18.3333V5C3.6667 3.5267 4.86 2.3333 6.3333 2.3333H17C18.4733 2.3333 19.6667 3.5267 19.6667 5V9.4731";
const BUT = "M18.3945 20.6056L22.6095 16.3907C23.1301 15.87 23.1301 15.0257 22.6095 14.5051L21.8284 13.724C21.3077 13.2033 20.4635 13.2033 19.9428 13.724L15.7279 17.9389L14.6668 21.6668L18.3945 20.6056Z";
const BUTT = "M23.1537 13.6433L22.7065 13.1961C21.8263 12.314 20.2892 12.3146 19.4064 13.1954L15.1915 17.4103C15.084 17.5177 15.0027 17.6479 14.9532 17.7911L13.7253 21.3523C13.6003 21.7143 13.6928 22.1153 13.9636 22.3855C14.1544 22.5763 14.4096 22.6784 14.6707 22.6784C14.78 22.6784 14.8901 22.6608 14.9968 22.6237L18.558 21.3959C18.7012 21.3464 18.8315 21.2651 18.9388 21.1576L23.1536 16.9428C23.5944 16.502 23.8372 15.9161 23.8372 15.2931C23.8372 14.6693 23.5945 14.0835 23.1537 13.6433Z";
const TRANG = "M2.6667 5C2.6667 2.9744 4.3077 1.3333 6.3333 1.3333H17C19.0256 1.3333 20.6667 2.9744 20.6667 5V10.5517C19.6841 10.6376 18.7276 11.0474 17.9937 11.7796L13.7772 15.996C13.4553 16.3179 13.2112 16.7084 13.0628 17.138L11.835 20.6992C11.6882 21.1245 11.6417 21.5684 11.6883 22H6.3333C4.3077 22 2.6667 20.3589 2.6667 18.3333V5Z";
const LO = "M6.6667 7.6667C6.6667 7.1144 7.1144 6.6667 7.6667 6.6667H15.6667C16.2189 6.6667 16.6667 7.1144 16.6667 7.6667C16.6667 8.2189 16.2189 8.6667 15.6667 8.6667H7.6667C7.1144 8.6667 6.6667 8.2189 6.6667 7.6667ZM7.6667 10.6667C7.1144 10.6667 6.6667 11.1144 6.6667 11.6667C6.6667 12.2189 7.1144 12.6667 7.6667 12.6667H15.6667C16.2189 12.6667 16.6667 12.2189 16.6667 11.6667C16.6667 11.1144 16.2189 10.6667 15.6667 10.6667H7.6667ZM6.6667 15.6667C6.6667 15.1144 7.1144 14.6667 7.6667 14.6667H11C11.5523 14.6667 12 15.1144 12 15.6667C12 16.2189 11.5523 16.6667 11 16.6667H7.6667C7.1144 16.6667 6.6667 16.2189 6.6667 15.6667Z";
// Lúc chạy có bốn dòng: ba dòng cũ trôi lên một nấc (dòng đầu ra khỏi trang, dòng ngắn dài ra), dòng mới được viết vào chỗ dòng cuối. Hết lượt thì trùng khít ba dòng lúc nghỉ.
const DONG = [["m0", "M7.6667 7.6667H15.6667"], ["m1", "M7.6667 11.6667H15.6667"], ["m2", "M7.6667 15.6667H15.6667"], ["m3", "M7.6667 15.6667H15.6667"]];
const NGAN = 0.5775, x3 = (x) => +((1 - (x - 7.6667) / 8) / 1.01).toFixed(4);
export const DUR = 960;
/** troi: các dòng cũ trôi lên; rut: đầu nét phải của khung rút lên nhường chỗ cho bút (bản nét); T0: lúc ngòi chạm giấy; muc: [ms + đường cong, đầu mút dòng mới]; but: ngòi bút dời và xoay quanh ngòi; trang: cả tờ. */
export const vietBai = ({ troi, dau, muc, T0, gian, but, trang, rut }) => {
  const dong = `0L 0, 1L 1, ${DUR - 3}L 1, ${DUR - 2}L 0`, o = "12 12", up = "trang";
  const m = {
    m0: { o: "7.6667 7.6667", up, ...dau }, m1: { o, up, ty: troi, op: dong }, m2: { o, up, ty: troi, d: gian, op: dong },
    m3: { o, up, d: `0L 1, ${T0}L 1, ${muc.map(([t, x]) => `${t} ${x3(x)}`).join(", ")}`, op: `0L 0, ${T0}L 0, ${T0 + 1}L 1, ${DUR - 3}L 1, ${DUR - 2}L 0` },
  };
  // Dòng khoét trong mặt nạ của Fill luôn mở sẵn: không mờ dần theo lúc đổi hình, nếu không mực lấp vào khe chữ 1 ms.
  const l = { l0: { ...m.m0, op: m.m0.op.replace("0L 0, 1L 1", "0L 1") }, l1: { ...m.m1, op: "0L 1" }, l2: { ...m.m2, op: "0L 1" }, l3: { ...m.m3, op: `0L 0, ${T0}L 0, ${T0 + 1}L 1` } };
  return spec(DUR, {
    ...m, ...l,
    trang: { o: "11.6667 22", ...trang }, yen: { o: "11.6667 22", ...trang, op: `0L 1, 1L 0, ${DUR - 3}L 0, ${DUR - 2}L 1` }, tam: { o: "11.6667 22", ...trang, op: dong }, vien: { o: "11.6667 22", ...trang, d: rut, op: dong },
    but: { o: "14.6667 21.6667", ...but },
  }, { tron: true });
};
const chu = (ve, c) => DONG.map(([n, d]) => ve(n, d, c, AN)).join("");
const net3 = DONG.slice(0, 2).map(([, d]) => net("yen", d)).join("") + net("yen", "M7.6667 15.6667H11") + chu(net, 1);
const lo = chu((n, d) => netDen(n.replace("m", "l"), d, 2, AN)), khe = `<path data-part="but" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round" d="${BUTT}"/>`;
export default {
  y: "Bút nhấc lên chúi ngòi vào trang, các dòng cũ trôi lên một nấc như bảng tin, bút kéo ra một dòng mới ở dưới cùng rồi về chỗ, dòng ngắn cũ dài thêm cho trọn bài",
  spec: vietBai({
    troi: "85L 0, 330S -5, 560L -5, 760G -3.9, 880G -4",
    dau: { ty: "50L 0, 215S -1.6", d: "50L 0, 185S .95", sy: "150L 1, 215S .2", op: "0L 0, 1L 1, 215L 1, 216L 0" },
    rut: "10L 0, 240S .1, 590L .1, 800G 0",
    T0: 325, muc: [["326L", 7.6667], ["560S", 9], ["600L", 9.1], ["770G", 11.1], ["860G", 11]],
    gian: `0L ${NGAN}, 630L ${NGAN}, 790O 0`,
    but: { tx: "70O .3, 310S -3.2, 330L -3.2, 565S -1.4, 590L -1.35, 770G .1, 880G 0", ty: "70O .2, 310S -5.2, 565L -5.2, 780G .2, 880G 0", r: "70O -4, 310S 24, 330L 24, 565S 6, 780G -3, 880G 0" },
    trang: { r: "60L 0, 320S -1.5, 565S 1, 780G 0" },
  }),
  ve: {
    outline: net("yen", KHUNG) + net("vien", chia(KHUNG), 1, AN) + net3 + net("but", BUT, 2),
    "outline-duo": mang("but", BUT, 2, 'opacity=".3"') + net("yen", KHUNG) + net("vien", chia(KHUNG), 1, AN) + net3 + net("but", BUT),
    fill: mang("yen", TRANG + LO, 1, 'fill-rule="evenodd"') + khoet(lo + khe, mang("tam", TRANG, 1, AN)) + mang("but", BUTT, 2),
    "fill-duo": mo(0.4, mang("yen", TRANG, 2), khoet(khe, mang("tam", TRANG, 2, AN))) + net3 + mang("but", BUTT),
  },
};
