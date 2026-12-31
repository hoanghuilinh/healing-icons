import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const TRUOC = "M13.592 9.128L7.8947 16.8773C7.2467 17.7573 7.876 19 8.9693 19H20.364C21.4573 19 22.0853 17.7573 21.4387 16.8773L15.7413 9.128C15.208 8.404 14.124 8.404 13.592 9.128Z";
// Núi sau vẽ đủ cả phần bị núi trước che, nên hai ngọn trượt qua nhau mà không hở.
const SAU = "M5.8627 9.7547L2.1787 14.7387C1.6907 15.3987 2.1627 16.3333 2.9827 16.3333H10.3507C11.1707 16.3333 11.6427 15.3987 11.1547 14.7387L7.4707 9.7547C7.0707 9.2133 6.2627 9.2133 5.8627 9.7547Z";
const DOM = "M13.2107 4.0107l-1.684-.5613-.5613-1.684c-.1827-.544-1.0827-.544-1.2653 0l-.5613 1.684-1.684.5613c-.272.0907-.456.3453-.456.632s.184.5413.456.632l1.684.5613.5613 1.684c.0907.272.3467.456.6333.456s.5413-.184.6333-.456l.5613-1.684 1.684-.5613c.272-.0907.456-.3453.456-.632s-.184-.5413-.456-.632Z";
const dac = (p, d, c = 1, them = "") => `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="${p}" ${c === 2 ? 'style="fill:var(--hi-c2,currentColor);stroke:var(--hi-c2,currentColor)"' : 'fill="currentColor" stroke="currentColor"'} stroke-width="2" stroke-linejoin="round" d="${d}" ${them}/>`;
const nui = khoet(den("truoc", TRUOC), net("sau", SAU), "s");
export default {
  y: "Hai ngọn núi chụm nhẹ lại lấy đà rồi trượt ngược chiều như khi máy ảnh bay lên: ngọn gần tụt xuống sang phải, ngọn xa dâng lên sang trái, đốm sáng mọc lên ở khoảng vừa mở, xoay một phần tư vòng",
  spec: spec(940, {
    truoc: { o: "14.6667 20", tx: "150O -.35, 180L -.35, 410S .6, 490L .6, 690G -.2, 830G 0", ty: "150O -.9, 180L -.9, 410S 2.2, 490L 2.2, 690G -.35, 830G 0" },
    sau: { o: "6.6667 17.3333", tx: "150O .18, 180L .18, 420S -.3, 500L -.3, 700G .1, 840G 0", ty: "150O .7, 180L .7, 420S -1.1, 500L -1.1, 700G .2, 840G 0" },
    dom: { o: "10.3333 4.6427", deu: 90, s: "150O .5, 240L .5, 430O 1.12, 510L 1.12, 690G .95, 820G 1", r: "150O -25, 240L -25, 490S 98, 660G 88, 800G 90", ty: "150O .1, 240L .1, 440O 0, 510L 0, 700G 0", tx: "150O .4, 240L .4, 400O 1.7, 500L 1.7, 700G 0" },
  }, { tron: true }),
  ve: {
    outline: nui + net("truoc", TRUOC) + mang("dom", DOM, 2),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + nui + net("truoc", TRUOC) + mang("dom", DOM),
    fill: khoet(den("truoc", TRUOC) + netDen("truoc", TRUOC, 6), dac("sau", SAU), "s") + dac("truoc", TRUOC) + mang("dom", DOM, 2),
    "fill-duo": mang("dom", DOM, 2, 'opacity=".4"') + dac("sau", SAU, 2, 'opacity=".4"') + dac("truoc", TRUOC),
  },
};
