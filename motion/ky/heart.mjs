import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
const TIM = "M8.529 15.222c.297.155.644.155.941 0 1.57-.819 6.529-3.787 6.529-8.613a3.847 3.847 0 0 0-3.826-3.859A3.88 3.88 0 0 0 9 4.47a3.88 3.88 0 0 0-3.173-1.72 3.847 3.847 0 0 0-3.826 3.859c0 4.826 4.959 7.794 6.529 8.613Z";
const KHOI = "M12.164 2A4.62 4.62 0 0 0 9 3.306 4.64 4.64 0 0 0 5.822 2c-2.53.015-4.582 2.084-4.572 4.609 0 5.253 5.306 8.429 6.932 9.278a1.77 1.77 0 0 0 1.635 0c1.626-.848 6.933-4.024 6.933-9.275.009-2.528-2.042-4.597-4.586-4.612";
const song = (them) => `${them} stroke-width="1.7" stroke-linejoin="round" ${AN}`;
export default {
  y: "Tim bóp lại, một nhịp máu bung từ giữa ra đập vào thành, tim phồng lên rồi đập đỡ thêm một nhịp nhẹ",
  spec: spec(1060, {
    than: { o: "9 9.6", sx: "170O .84, 300G .87, 430O 1.1, 570S .95, 700O 1.045, 880S 1", sy: "170O .86, 300G .84, 430O 1.09, 570S .96, 700O 1.04, 880S 1" },
// Sóng đi cùng cỡ với thành tim lúc đập nên tan vào nét, không mờ xám. Bản tô: sóng khoét chạy ra khỏi mép.
    song: { o: "9 9.6", s: "0L .1, 140L .1, 390S 1.06", op: "139L 0, 140L 1, 385L 1, 386L 0, 1060L 0" },
    songk: { o: "9 9.2", s: "0L .1, 140L .1, 350S 1.42", op: "139L 0, 140L 1, 349L 1, 350L 0, 1060L 0" },
  }),
  ve: {
    outline: net("than", TIM) + net("song", TIM, 1, AN),
    "outline-duo": mang("than", TIM, 2, 'opacity=".3"') + net("than", TIM) + net("song", TIM, 1, AN),
    fill: khoet(`<path data-part="songk" fill="none" stroke="#000" d="${TIM}" ${song("")}/>`, mang("than", KHOI)),
    "fill-duo": mo(0.4, khoet(`<path data-part="songk" fill="none" stroke="#000" d="${TIM}" ${song("")}/>`, mang("than", KHOI, 2))),
  },
};
