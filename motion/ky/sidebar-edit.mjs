import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// Ngòi móc vào lề rồi kéo cả lề sang phải. Lề là một nét thẳng chỉ dời ngang; viền đáy bị hở ở góc bút nên đầu hở của nó (`day`) chạy theo chân lề, để lề luôn đứng trên viền.
const BUT = "m17.7279 20.6056 4.2149-4.2149c.5207-.5207.5207-1.3649 0-1.8856l-.7811-.7811c-.5207-.5207-1.3649-.5207-1.8856 0l-4.2149 4.2149-1.0611 3.7279 3.7279-1.0611Z";
const BUTT = "m22.3164 13.4648-.4472-.4472c-.8803-.8815-2.4173-.8821-3.3001-.0007l-4.2148 4.2148c-.1075.1075-.1888.2376-.2383.3808l-1.2279 3.5612c-.1251.362-.0325.7631.2383 1.0332.1908.1908.446.2929.7071.2929.1093 0 .2195-.0176.3261-.0547l3.5612-1.2279c.1432-.0495.2735-.1308.3808-.2383l4.2148-4.2148c.4408-.4408.6836-1.0267.6836-1.6497 0-.6237-.2428-1.2096-.6836-1.6497Z";
// Khoảng hở quanh bút ở Fill Duo, đi theo bút; lúc nghỉ nó trùm đúng góc khuyết của hình gốc.
const HO = "M10.8412 21.3333c.0145-.2737.0645-.5475.1561-.8125l1.2279-3.5599c.1477-.4291.3952-.8236.7148-1.1432l4.2148-4.2148c.7936-.7929 1.9101-1.2468 3.0644-1.2468.8812 0 1.7376.2679 2.4472.7451L24.3 13.8L24.6 16.6L23.6 18.3L18.7 23.2L11.4 25.4L10.7 23.5Z";
const KHUNG = "M21.6667 9.5567V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H8.4", DAY = "M6 20.3333H10.2208", LE = "M8.3333 3.6667V20.3333";
// Ruột hộp và phần bên phải lề: khoang trái là cả hộp bị che đi nửa phải, chỉ một mảng nên mép không chồng nhau.
const RUOT = "M19 3.6667H5C3.5283 3.6667 2.3333 4.8616 2.3333 6.3333V17.6667C2.3333 19.1384 3.5283 20.3333 5 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z";
const HOP = "M19 2.6667H5C2.9751 2.6667 1.3333 4.3083 1.3333 6.3333V17.6667C1.3333 19.6917 2.975 21.3333 5 21.3333H19C21.0251 21.3333 22.6667 19.6917 22.6667 17.6667V6.3333C22.6667 4.3083 21.0251 2.6667 19 2.6667Z";
// Góc dưới phải của nền Fill Duo luôn khuyết như lúc nghỉ (lùi vào 0,35 so với HO), để bút dời đi không để lại mẩu nền rời.
const GOC = "M11.1912 21.6833c.0145-.2737.0645-.5475.1561-.8125l1.2279-3.5599c.1477-.4291.3952-.8236.7148-1.1432l4.2148-4.2148c.7936-.7929 1.9101-1.2468 3.0644-1.2468.8812 0 1.7376.2679 2.4472.7451H26V26H11.1912Z";
// Phần nền dưới ngòi, đi theo bút; lúc nghỉ nằm dưới đáy hộp nên không chạm hình.
const DUOI = "M10 21.75H18V30H10Z";
const phai = (x) => den("le", `M${x} -6H50V30H${x}Z`);
/** le: mốc lề dời ngang (dương là khoang trái rộng ra); but: mốc bút, r quanh ngòi; ca: cả hộp. */
export const keoLe = (dur, { le, but, ca }) => {
  const L = doc("tx", le, dur), up = "ca";
  return {
    spec: spec(dur, {
      ca: { o: "12 12", ...ca }, le: { o: "8.3333 12", up, tx: le }, but: { o: "14 21.6667", up, ...but },
      ...nhe({ day: { o: "10 20", up, tx: ghi((t) => Math.max(0, L(t) - 1.8875), dur) } }),
    }, { tron: true }),
    ve: (() => {
      const vien = net("ca", KHUNG) + net("day", DAY), ho = (h) => khoet(phai(9.3333) + den("but", BUTT, 'stroke="#000" stroke-width="2" stroke-linejoin="round"'), h, "b");
      return {
        outline: net("le", LE) + vien + net("but", BUT, 2),
        "outline-duo": mo(0.3, khoet(phai(8.3333), mang("ca", RUOT, 2))) + net("le", LE) + vien + mang("but", BUT, 2, 'opacity=".3"') + net("but", BUT),
        fill: ho(mang("ca", RUOT)) + vien + mang("but", BUTT, 2),
        "fill-duo": khoet(den("but", HO) + den("but", DUOI) + den("ca", GOC), mo(0.4, mang("ca", HOP, 2))) + ho(mang("ca", HOP)) + mang("but", BUTT),
      };
    })(),
  };
};
export default {
  y: "Kéo rộng thanh bên: bút ghé ngòi sang trái móc vào lề, kéo cả vách sang phải cho khoang trái rộng ra thấy rõ, giữ một nhịp rồi nhả, vách bật về quá một chút rồi đứng yên, bút về chỗ",
  ...keoLe(940, {
    le: "215L 0, 420G 3.3, 490L 3.3, 610G -.4, 720S .1, 820S 0",
    but: { tx: "190S -4.07, 215L -4.07, 420G -.87, 490L -.87, 650S .15, 800S 0", ty: "160S -4, 215L -4, 420G -2.3, 490L -2.3, 680S .1, 810S 0", r: "190S 5, 215L 5, 420G 10, 490L 10, 690S -2, 830S 0" },
    ca: { tx: "215L 0, 425S .4, 490L .4, 605S -.5, 730S .12, 840S 0" },
  }),
};
