import { spec, net, mang, AN } from "./_dung.mjs";
const tron = (r) => `M12 ${8.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}Z`;
export const VONG = "M12 13.6667C14.7615 13.6667 17 11.4281 17 8.6667C17 5.9052 14.7615 3.6667 12 3.6667C9.2386 3.6667 7 5.9052 7 8.6667C7 11.4281 9.2386 13.6667 12 13.6667Z", VAI = "M3.9373 21.3333C5.668 18.7227 8.6333 17 12 17C15.3667 17 18.332 18.7213 20.0627 21.3333";
const VAIT = "M12 16c-3.2173 0-6.2293 1.4373-8.2667 3.9427-.408.5013-.4867 1.1773-.208 1.764.2827.592.8627.96 1.516.96H18.9587c.6533 0 1.2333-.368 1.516-.96.2787-.5867.2-1.2627-.208-1.764-2.0373-2.5053-5.0507-3.9427-8.2667-3.9427Z", VAID = "M12 16C8.2838 16 5.0118 17.9028 3.1039 20.7808 2.9003 21.0877 2.8821 21.4819 3.0563 21.8064 3.2305 22.1308 3.569 22.3333 3.9373 22.3333H20.0627C20.4309 22.3333 20.7695 22.1309 20.9437 21.8064 21.1179 21.482 21.0997 21.088 20.8963 20.7809 18.9883 17.9012 15.716 16 12 16Z";
const TRAI = "M2 16C1.632 16 1.3333 15.7013 1.3333 15.3333C1.3333 13.4933 2.8267 12 4.6667 12C5.0347 12 5.3333 12.2987 5.3333 12.6667C5.3333 14.5067 3.84 16 2 16Z", PHAI = "M19.3333 12C21.1733 12 22.6667 13.4933 22.6667 15.3333C22.6667 15.7013 22.368 16 22 16C20.16 16 18.6667 14.5067 18.6667 12.6667C18.6667 12.2987 18.9653 12 19.3333 12Z";
// Bản Fill gốc vẽ lọn tóc là hình bầu dục chéo 45 độ.
const TRAIT = "M5.1586 12.1747A2.5813 1.1547 135 1 1 1.508 15.8253A2.5813 1.1547 135 1 1 5.1586 12.1747Z", PHAIT = "M18.8414 12.1747A2.5813 1.1547 45 1 1 22.492 15.8253A2.5813 1.1547 45 1 1 18.8414 12.1747Z";
// Tóc trên đầu là một dải dài khoét một ô mặt, trượt ngang dưới khuôn đầu thì đầu ngoảnh. Trượt quá 11 là chỉ còn thấy gáy: bộ phận gay (tóc kín, bình thường ẩn) che lúc dải nhảy sang phía kia để quay đủ một vòng.
const dai = (o) => `M.9 2.9667H24.9A5.7 5.7 0 0 1 24.9 14.3667H.9A5.7 5.7 0 0 1 .9 2.9667Z${o(0)}`, x = (n) => +n.toFixed(4);
const O = (d) => `M${x(7.0333 + d)} 8.9987C${x(9.1067 + d)} 8.9867 ${x(10.9307 + d)} 7.9173 ${x(12 + d)} 6.3053C${x(13.0693 + d)} 7.9187 ${x(14.8933 + d)} 8.9867 ${x(16.9667 + d)} 8.9987L${x(17.55 + d)} 9.02A5.57 5.57 0 0 1 ${x(6.45 + d)} 9.02Z`;
const OT = (d) => `M${x(6.4 + d)} 9.15L${x(8.024 + d)} 8.9C${x(9.6787 + d)} 8.612 ${x(11.1053 + d)} 7.6533 ${x(12 + d)} 6.304C${x(12.8947 + d)} 7.6533 ${x(14.3213 + d)} 8.612 ${x(15.976 + d)} 8.9L${x(17.6 + d)} 9.15A5.63 5.63 0 0 1 ${x(6.4 + d)} 9.15Z`;
const OD = (d) => `M${x(6.55 + d)} 8.7987L${x(8.0074 + d)} 8.6667C${x(9.6711 + d)} 8.3834 ${x(11.1017 + d)} 7.4122 ${x(11.9999 + d)} 6.0582C${x(12.8981 + d)} 7.4133 ${x(14.3288 + d)} 8.3837 ${x(15.9924 + d)} 8.6667L${x(17.45 + d)} 8.7987L${x(17.9 + d)} 8.84A5.91 5.91 0 0 1 ${x(6.1 + d)} 8.84Z`;
// Khuôn là hình trắng đúng cỡ đầu; dải tóc hai đầu tròn, chỉ dài vừa đủ: tấm chữ nhật dài bị trình duyệt chia ô, tóc lọt ra thành sợi dọc ở 16 px.
const mai = (o, r) => `<mask id="IDm" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path data-part="dau" fill="#fff" d="${tron(r)}"/></mask><g data-lop="" mask="url(#IDm)">${mang("mai", dai(o), 1, 'fill-rule="evenodd"')}${mang("gay", "M5 2H19V15.5H5Z", 1, AN)}</g>`;
/** Người tóc rẽ ngôi: bộ phận vai, dau, mai (dải tóc, tx là góc ngoảnh, up dau), trai và phai (hai lọn tóc). lon: những lọn có trong hình. */
export const nguoiToc = (lon = ["trai", "phai"]) => {
  const l = lon.map((n) => mang(n, n === "trai" ? TRAI : PHAI)).join(""), lt = lon.map((n) => mang(n, n === "trai" ? TRAIT : PHAIT)).join("");
  return {
    outline: l + net("dau", VONG) + mai(O, 5) + net("vai", VAI, 2),
    "outline-duo": mang("dau", VONG, 2, 'opacity=".3"') + l + net("dau", VONG) + mai(O, 5) + net("vai", VAI),
    fill: lt + net("dau", VONG) + mai(OT, 5) + mang("vai", VAIT, 2),
    "fill-duo": mang("vai", VAID, 2, 'opacity=".4"') + mang("dau", tron(5.3333), 2, 'opacity=".4"') + mai(OD, 5.3333) + l,
  };
};
export default {
  y: "Quay phắt mặt từ trái sang phải, hai lọn tóc đang rủ bị ly tâm xoè tung ngang ra hai bên trễ sau đầu, mặt quay về rồi tóc mới rơi xuống ép vào cổ và nảy ra yên chỗ",
  spec: spec(920, {
    dau: { o: "12 14.6667", tx: "150O -.6, 185L -.6, 380G .8, 450L .8, 640G -.1, 780G 0", ty: "150O .2, 185L .2, 380G -.6, 450L -.6, 640G .1, 780G 0" },
    mai: { o: "12 8.6667", up: "dau", tx: "150O -2.2, 185L -2.2, 380G 3, 450L 3, 640G -.5, 780G 0" },
    trai: { o: "5 12.3333", r: "160O -26, 205L -26, 455S 62, 530L 62, 712S -18, 830G 5, 900G 0", tx: "160O .2, 205L .2, 455S .5, 535L .5, 610G .4, 710G 0" },
    phai: { o: "19 12.3333", r: "160O 26, 190L 26, 445S -62, 530L -62, 700S 18, 820G -5, 890G 0", tx: "160O -.2, 190L -.2, 435S -.3, 535L -.3, 610G -.3, 700G 0" },
    vai: { o: "12 22.3333", r: "185L 0, 400G 3, 450L 3, 690G -1, 820G 0" },
  }, { tron: true }),
  ve: nguoiToc(),
};
