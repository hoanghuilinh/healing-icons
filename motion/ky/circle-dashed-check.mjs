import { spec, net, mang } from "./_dung.mjs";
/** Vòng nét đứt của họ circle-dashed: 8 đoạn, tâm (9, 9), bước lặp 45 độ. Quay xong một số bước chẵn thì trùng khít hình nghỉ (khai deu: 45); mỗi khung phải dưới 15 độ. */
export const DUT = "M6.6493 3.948C7.6867 3.2573 8.8653 2.7613 10.132 2.5147M2.5053 10.1747C2.752 8.884 3.2547 7.6853 3.96 6.632M6.6493 20.052C7.6867 20.7427 8.8653 21.2387 10.132 21.4853M2.5053 13.8253C2.752 15.116 3.2547 16.3147 3.96 17.368M13.868 2.5147C15.1347 2.7613 16.3133 3.2573 17.3507 3.948M20.04 6.632C20.7453 7.6853 21.248 8.884 21.4947 10.1747M13.868 21.4853C15.1347 21.2387 16.3133 20.7427 17.3507 20.052M20.04 17.368C20.7453 16.3147 21.248 15.116 21.4947 13.8253";
const NEN = "M12 21.6667C17.3387 21.6667 21.6667 17.3387 21.6667 12S17.3387 2.3333 12 2.3333 2.3333 6.6613 2.3333 12s4.328 9.6667 9.6667 9.6667Z";
/** Bốn style: "vong" là vòng đứt, "nen" là nền Outline Duo, dau(c) là dấu ở giữa. */
export const vongDut = (dau) => ({
  outline: net("vong", DUT) + dau(2),
  "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + net("vong", DUT) + dau(1),
  fill: net("vong", DUT) + dau(2),
  "fill-duo": net("vong", DUT, 2, 'opacity=".4"') + dau(1),
});
const TICH = "M7.6667 12.3333L10.6667 15.6667L16.3333 8.3333";
const S = "150O .94, 190G .94, 405S 1.02, 465O 1.08, 620G .985, 760G 1";
export default {
  y: "Vòng nét đứt vặn ngược lấy đà rồi quay hai nấc, nét tích quất ra tới đích thì vòng khựng lại, nảy nhẹ một cái và khớp chỗ",
  spec: spec(840, {
    vong: { o: "12 12", deu: 45, r: "150O -14, 180G -14, 405S 96, 485O 88.5, 660G 90", s: S },
    nen: { o: "12 12", s: S },
    tich: { o: "10.6667 15.6667", d: "150O .22, 235L .22, 405S 0", r: "150O -10, 235G -10, 405S 3, 620G 0", s: "150O .93, 235G .93, 405S 1.04, 465O 1.13, 620G .98, 760G 1", tx: "235L 0, 405S -.2, 465O -.4667, 620G 0", ty: "235L 0, 405S .1333, 465O .3333, 620G 0" },
  }, { tron: true }),
  ve: vongDut((c) => net("tich", TICH, c)),
};
