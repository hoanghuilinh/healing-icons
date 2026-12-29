import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { biHich, phongBi } from "./envelope-ban.mjs";
const TAM = "M15.75 16.75H16.149C16.944 16.75 17.421 15.867 16.985 15.202L14.086 10.777C13.691 10.174 12.808 10.174 12.413 10.777L9.51402 15.202C9.07802 15.867 9.55502 16.75 10.35 16.75H10.749", THAN = "M13.25 13.25V15.25", CHAM = "M13.25 18a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M17.4095 14.8135L14.4764 10.1826C14.1536 9.67333 13.6009 9.36863 12.9979 9.36863C12.3949 9.36863 11.8421 9.67333 11.5194 10.1826L8.58633 14.8135C8.24503 15.3526 8.22403 16.0347 8.53163 16.5938C8.83923 17.1529 9.42663 17.5 10.0648 17.5H15.931C16.5692 17.5 17.1566 17.1528 17.4642 16.5938C17.7718 16.0348 17.7508 15.3526 17.4095 14.8135Z", THANT = "M12.9979 11.75V13.5", CHAMT = "M12.9979 16.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMD = "M17.6275 14.8135L14.7285 10.391C14.4057 9.88167 13.853 9.57697 13.25 9.57697C12.647 9.57697 12.0942 9.88167 11.7715 10.391L8.86942 14.8135C8.52812 15.3526 8.50712 16.0347 8.81472 16.5938C9.12232 17.1529 9.70972 17.5 10.3479 17.5H16.149C16.7872 17.5 17.3746 17.1528 17.6822 16.5938C17.9898 16.0348 17.9688 15.3526 17.6275 14.8135Z", THAND = "M13.25 11.75V13.5", CHAMD = "M13.25 16.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const DUR = 880, HICH = biHich(290, 110, 0, 130);
// Tam giác đứng trên cạnh đáy nên lắc là đổi chân: góc bên này chống xuống thì góc bên kia nhấc lên (CHAN là nửa bề rộng chân), như file-alert. Lấy đà thì rụt thấp (NEN) để đỉnh không chạm nắp thư.
// Dấu sát mép phải và đáy khung: lúc động giữ lùi vào 0,12, chỉ về đúng chỗ ở 2 ms cuối.
const CHAN = 3.7, NGHIENG = track("r", "130O -3, 180L -3, 290F 0, 400G 8, 440G 8, 550F 0", DUR), LUI = track("tx", "130G -.12, 290G -.16, 400G -.36, 550G -.36, 650G -.12, 877L -.12, 879L 0", DUR), DAY = track("ty", "130G -.12, 877L -.12, 879L 0", DUR), NEN = track("sy", "130O .92, 180L .92, 290F 1, 550L 1, 620O .94, 710G .95, 830G 1", DUR);
const dac = (tam, than, cham) => (c) => khoet(netDen("than2", than) + den("than2", cham), mang("dau", tam, c), "t");
export default {
  y: "Biển tam giác rụt thấp nghiêng về phong bì, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, phong bì giật ngả ra và nắp thư hé lên rồi khép",
  spec: spec(DUR, {
    dau: khung(DUR, "13.25 17.5", undefined, (t) => { const r = tai(NGHIENG, t); return { r, sy: tai(NEN, t), tx: tai(LUI, t), ty: tai(DAY, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }, [877, 879]),
    than2: { o: "13.25 17.6", up: "dau", ty: "130O -1.1, 180L -1.1, 290F 0", s: "130O .84, 180L .84, 290F 1.07, 370L 1.07, 530G 1" },
    ...HICH, nap: { ...HICH.nap, ty: "330L 0, 440O -1.3, 560G -1.25, 690G 0" }, napd: { ...HICH.napd, sy: "330L 1, 440O .71, 560G .72, 690G 1" },
  }, { tron: true }),
  ve: phongBi({
    y: 8.6792, x: 6.477, ho: den("dau", TAMD, 'stroke="#000" stroke-width="3" stroke-linejoin="round"'),
    phu: (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c),
    phut: dac(TAMT, THANT, CHAMT), phutD: dac(TAMD, THAND, CHAMD),
  }),
};
