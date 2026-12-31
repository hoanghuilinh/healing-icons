import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { biHich, phongBi } from "./envelope-ban.mjs";
const TAM = "M21 22.3333H21.532C22.592 22.3333 23.228 21.156 22.6467 20.2693L18.7813 14.3693C18.2547 13.5653 17.0773 13.5653 16.5507 14.3693L12.6854 20.2693C12.104 21.156 12.74 22.3333 13.8 22.3333H14.332", THAN = "M17.6667 17.6667V20.3333", CHAM = "M17.6667 24a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.2127 19.7513L19.3019 13.5768C18.8715 12.8978 18.1345 12.4915 17.3305 12.4915C16.5265 12.4915 15.7895 12.8978 15.3592 13.5768L11.4484 19.7513C10.9934 20.4701 10.9654 21.3796 11.3755 22.1251C11.7856 22.8705 12.5688 23.3333 13.4197 23.3333H21.2413C22.0923 23.3333 22.8755 22.8704 23.2856 22.1251C23.6957 21.3797 23.6677 20.4701 23.2127 19.7513Z", THANT = "M17.3305 15.6667V18", CHAMT = "M17.3305 22a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMD = "M23.5033 19.7513L19.638 13.8547C19.2076 13.1756 18.4707 12.7693 17.6667 12.7693C16.8627 12.7693 16.1256 13.1756 15.6953 13.8547L11.8259 19.7513C11.3708 20.4701 11.3428 21.3796 11.753 22.1251C12.1631 22.8705 12.9463 23.3333 13.7972 23.3333H21.532C22.3829 23.3333 23.1661 22.8704 23.5763 22.1251C23.9864 21.3797 23.9584 20.4701 23.5033 19.7513Z", THAND = "M17.6667 15.6667V18", CHAMD = "M17.6667 22a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const DUR = 880, HICH = biHich(290, 110, 0, 130);
// Tam giác đứng trên cạnh đáy nên lắc là đổi chân: góc bên này chống xuống thì góc bên kia nhấc lên (CHAN là nửa bề rộng chân), như file-alert. Lấy đà thì rụt thấp (NEN) để đỉnh không chạm nắp thư.
// Dấu sát mép phải và đáy khung: lúc động giữ lùi vào 0,12, chỉ về đúng chỗ ở 2 ms cuối.
const CHAN = 4.9333, NGHIENG = track("r", "130O -3, 180L -3, 290F 0, 400G 8, 440G 8, 550F 0", DUR), LUI = track("tx", "130G -.16, 290G -.2133, 400G -.48, 550G -.48, 650G -.16, 877L -.16, 879L 0", DUR), DAY = track("ty", "130G -.16, 877L -.16, 879L 0", DUR), NEN = track("sy", "130O .92, 180L .92, 290F 1, 550L 1, 620O .94, 710G .95, 830G 1", DUR);
const dac = (tam, than, cham) => (c) => khoet(netDen("than2", than) + den("than2", cham), mang("dau", tam, c), "t");
export default {
  y: "Biển tam giác rụt thấp nghiêng về phong bì, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, phong bì giật ngả ra và nắp thư hé lên rồi khép",
  spec: spec(DUR, {
    dau: khung(DUR, "17.6667 23.3333", undefined, (t) => { const r = tai(NGHIENG, t); return { r, sy: tai(NEN, t), tx: tai(LUI, t), ty: tai(DAY, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }, [877, 879]),
    than2: { o: "17.6667 23.4667", up: "dau", ty: "130O -1.4667, 180L -1.4667, 290F 0", s: "130O .84, 180L .84, 290F 1.07, 370L 1.07, 530G 1" },
    ...HICH, nap: { ...HICH.nap, ty: "330L 0, 440O -1.7333, 560G -1.6667, 690G 0" }, napd: { ...HICH.napd, sy: "330L 1, 440O .71, 560G .72, 690G 1" },
  }, { tron: true }),
  ve: phongBi({
    y: 11.5723, x: 8.636, ho: den("dau", TAMD, 'stroke="#000" stroke-width="4" stroke-linejoin="round"'),
    phu: (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c),
    phut: dac(TAMT, THANT, CHAMT), phutD: dac(TAMD, THAND, CHAMD),
  }),
};
