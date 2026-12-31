import { spec, net, mang, khoet, den } from "./_dung.mjs";
export const VONG = "M12 13.6667C14.7615 13.6667 17 11.4281 17 8.6667C17 5.9052 14.7615 3.6667 12 3.6667C9.2386 3.6667 7 5.9052 7 8.6667C7 11.4281 9.2386 13.6667 12 13.6667Z", VAI = "M3.9373 21.3333C5.668 18.7227 8.6333 17 12 17C15.3667 17 18.332 18.7213 20.0627 21.3333";
export const VAIT = "M20.2667 19.9427c-2.0373-2.5053-5.0507-3.9427-8.2667-3.9427s-6.2293 1.4373-8.2667 3.9427c-.408.5013-.4867 1.1773-.208 1.764.2827.592.8627.96 1.516.96H18.9587c.6533 0 1.2333-.368 1.516-.96.2787-.5867.2-1.2627-.208-1.764Z", VAID = "M12 16C8.2838 16 5.0118 17.9028 3.1039 20.7808C2.9003 21.0877 2.8821 21.4819 3.0563 21.8064C3.2305 22.1308 3.569 22.3333 3.9373 22.3333H20.0627C20.4309 22.3333 20.7695 22.1309 20.9437 21.8064C21.1179 21.482 21.0997 21.088 20.8963 20.7809C18.9883 17.9012 15.716 16 12 16Z";
export const DAUD = "M6.6667 8.6667C6.6667 5.7212 9.0544 3.3333 12 3.3333C14.9456 3.3333 17.3333 5.7212 17.3333 8.6667C17.3333 11.6121 14.9456 14 12 14C9.0544 14 6.6667 11.6121 6.6667 8.6667Z";
// Mái tóc là mảng rộng nằm trên đường mái, cắt theo vòng đầu: mái quăng kiểu gì cũng không lòi ra ngoài đầu.
const MAI = "M7.0267 8.4013C7.6573 8.5693 8.316 8.6667 9 8.6667C11.7307 8.6667 14.1213 7.2347 15.48 5.0853L18 1.1L24-10H-3L2 7.06Z", MAID = "M9 8.6667C8.316 8.6667 7.6573 8.5694 7.0267 8.4014L2 6.744L-3-10H24V6.93L17.1679 7.3432C15.9767 7.4149 15.0595 6.8554 14.5123 6.3189C13.1194 7.7651 11.1667 8.6667 9 8.6667Z";
/** Cắt hinh theo vòng v của đầu. */
export const trong = (v, hinh, id) => khoet(den("dau", "M-40-40H64V64H-40Z" + v, 'fill-rule="evenodd"'), hinh, id);
/** Đầu có mái chéo (bộ phận dau, toc) của từng style. */
export const dauMai = {
  outline: net("dau", VONG) + trong(VONG, mang("toc", MAI), "t"),
  "outline-duo": mang("dau", VONG, 2, 'opacity=".3"') + net("dau", VONG) + trong(VONG, mang("toc", MAI), "t"),
  fill: net("dau", VONG) + trong(VONG, mang("toc", MAI), "t"),
  "fill-duo": mang("dau", DAUD, 2, 'opacity=".4"') + trong(DAUD, mang("toc", MAID), "t"),
};
export default {
  y: "Nghiêng đầu cho mái chéo rủ xuống, rồi giật đầu sang trái một cái, mái tóc trễ lại văng vụt sang bên kia trán, đổi hẳn ngôi, đầu ngả về thì mái quăng trả lại chỗ cũ",
  spec: spec(900, {
    dau: { o: "12 14.6667", tx: "150G .8, 185L .8, 335O -1.7, 440L -1.7, 610G .5, 780G 0", r: "150G 5, 185L 5, 335O -12, 440L -12, 610G 3, 780G 0" },
    toc: { o: "12 8.6667", up: "dau", r: "150G -14, 205L -14, 390G 60, 460L 58, 635G -9, 760G 3, 870G 0", ty: "205L 0, 290G 1, 390G 0, 460L 0, 545G .8, 635G 0" },
    vai: { o: "12 22.3333", r: "150G -1.5, 185L -1.5, 345O 3, 440L 3, 620G -1, 780G 0" },
    vait: { o: "12 22.3333", k: "150G 2, 185L 2, 345O -5, 440L -5, 620G 1.5, 780G 0" },
  }, { tron: true }),
  ve: {
    outline: dauMai.outline + net("vai", VAI, 2),
    "outline-duo": dauMai["outline-duo"] + net("vai", VAI),
    fill: dauMai.fill + mang("vait", VAIT, 2),
    "fill-duo": dauMai["fill-duo"] + mang("vait", VAID, 2, 'opacity=".4"'),
  },
};
