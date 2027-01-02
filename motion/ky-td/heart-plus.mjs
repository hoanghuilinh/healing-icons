import { spec } from "./_td.mjs";
import { net } from "../ky/_dung.mjs";
import { timTheo, veTim, netDen } from "../ky/heart-2-lock.mjs";
import { TIM1 } from "../ky/heart-lock.mjs";
const CONG = "M18.6667 13.6667V20.3333M22 17H15.3333", DUR = 960;
// Nét viền hở dùng lại hình gốc; lúc tim lăn xa thì hai đầu viền mọc dài theo dấu (timTheo).
const YEN = "m21.1441,10.5472c.1097-.5589.1892-1.1315.1892-1.7353.0107-2.8265-2.272-5.1279-5.1013-5.1452-1.7027.0215-3.2853.8799-4.232,2.2933-.9453-1.4147-2.528-2.2719-4.2307-2.2933-2.8307.0172-5.112,2.3187-5.1013,5.1452,0,6.4349,6.612,10.3923,8.7055,11.484.396.2067.8587.2067,1.2547,0,.08-.0413.1768-.0947.27-.1452";
export default {
  y: "Dấu cộng lùi ra ngoài lấy đà rồi vừa xoay một phần tư vòng vừa húc vào sườn quả tim, tim mất thăng bằng lăn đổ hẳn sang trái nằm nghiêng trên sườn như quả bóng, rồi lăn trở về quá đà, đụng dấu cộng dạt ra, lắc nhẹ và đứng thẳng",
  spec: spec(DUR, timTheo(DUR, TIM1, {
    tim: { r: "235L 0, 420S -26, 480S -27, 670S 7, 790S -2, 900S 0", tx: "235L 0, 420S -.1, 480L -.1, 670S 0", sy: "235L 1, 290O .96, 400S 1.02, 560S 1, 670S 1, 730S .96, 850S 1" },
    bp: { cong: { o: "18.6667 17", deu: 90, r: "130S -18, 150L -18, 330S 96, 450S 90", s: "130S .9, 150L .9, 320S 1.15, 470S 1", tx: "130S 1.1, 150L 1.1, 300S -2.4, 420S -1.3, 600S 0, 640L 0, 720O 1.5, 880S 0", ty: "150L 0, 300S -.6, 560S 0" } },
    dau: [["cong", CONG]], nghi: [[21.1441, 10.5472], [12.8964, 20.1508]],
  }), { tron: true }),
  ve: veTim(TIM1, { yen: YEN, ho: () => netDen("cong", CONG, 6) }, (c) => net("cong", CONG, c)),
};
