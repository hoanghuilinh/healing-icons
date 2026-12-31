import { spec, net, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { veBang, boKep } from "./clipboard-content.mjs";
import { bangHo, V2 } from "./clipboard-arrow-in.mjs";
const V1 = chia("M15.6667 3.6667H17C18.4733 3.6667 19.6667 4.86 19.6667 6.3333V8.0104");
const MUI = "M16 17.3333L19.6667 13.6667L16 10", CAN = "M11 13.6667H19.3333";
/** Mũi tên co như lò xo: đuôi theo duoi, đầu tên lùi thêm co (đơn vị, âm là lùi) và thân ngắn lại đúng bấy nhiêu. */
export const tenCo = (duoi, co) => ({ ten: { o: "15 13.6667", tx: duoi }, mui: { o: "16 13.6667", up: "ten", tx: co }, can: { o: "11 13.6667", up: "ten", d: co.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${(-v / 8.3333 / 1.01).toFixed(4)}`) } });
export default {
  y: "Mũi tên co lại như lò xo, tấm bảng rướn theo, rồi mũi tên bật thẳng ra ngoài mép phải, tấm bảng giật lùi ngả ngửa ra sau quanh đáy, chậm rãi chao về",
  spec: spec(900, {
    ...tenCo("170O -1, 235L -1, 365F 2.9, 420O 3.05, 480L 3.05, 660G -.4, 790G 0", "170O -2.4, 220L -2.4, 330F 0"),
    ...bangHo("12 22", { r: "170O 2, 235L 2, 390O -8, 480L -8, 680G 1.6, 820G 0", tx: "235L 0, 390O -1, 480L -1, 680G 0", ty: "235L 0, 390O .3, 480L .3, 680G 0" }, "170L 0, 330G .16, 500L .16, 660G 0", "170L 0, 330G .062, 500L .062, 660G 0"),
    vat: { o: "19 20", up: "bang", op: "230L 0, 300L 1, 520L 1, 620L 0" },
    ...boKep({ r: "240L 0, 370O 7, 470G 0, 620G -4, 780G 0", mo: [] }),
  }, { tron: true }),
  // vat: xén góc nền nhạt dưới phải lúc nét viền rút lại, để nền không thò ra ngoài nét.
  ve: veBang({ loNen: den("vat", "M20 17.9L17.2 21.9H20Z", AN), vien: [["v2", V2("C18.3504 21.6667 19.4537 20.6608 19.6305 19.3591")], ["v1", V1]], lo: netDen("mui", MUI, 6) + netDen("can", CAN, 6) + netDen("cua", "M18 13.6667H19.6667", 6) }, (c) => net("mui", MUI, c) + net("can", CAN, c)),
};
