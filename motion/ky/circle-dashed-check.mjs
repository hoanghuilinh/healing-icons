import { spec, net, mang } from "./_dung.mjs";
/** Vòng nét đứt của họ circle-dashed: 8 đoạn, tâm (9, 9), bước lặp 45 độ. Quay xong một số bước chẵn thì trùng khít hình nghỉ (khai deu: 45); mỗi khung phải dưới 15 độ. */
export const DUT = "M4.987 2.961C5.765 2.443 6.649 2.071 7.599 1.886M1.879 7.631C2.064 6.663 2.441 5.764 2.97 4.974M4.987 15.039C5.765 15.557 6.649 15.929 7.599 16.114M1.879 10.369C2.064 11.337 2.441 12.236 2.97 13.026M10.401 1.886C11.351 2.071 12.235 2.443 13.013 2.961M15.03 4.974C15.559 5.764 15.936 6.663 16.121 7.631M10.401 16.114C11.351 15.929 12.235 15.557 13.013 15.039M15.03 13.026C15.559 12.236 15.936 11.337 16.121 10.369";
const NEN = "M9 16.25C13.004 16.25 16.25 13.004 16.25 9S13.004 1.75 9 1.75 1.75 4.996 1.75 9s3.246 7.25 7.25 7.25Z";
/** Bốn style: "vong" là vòng đứt, "nen" là nền Outline Duo, dau(c) là dấu ở giữa. */
export const vongDut = (dau) => ({
  outline: net("vong", DUT) + dau(2),
  "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + net("vong", DUT) + dau(1),
  fill: net("vong", DUT) + dau(2),
  "fill-duo": net("vong", DUT, 2, 'opacity=".4"') + dau(1),
});
const TICH = "M5.75 9.25L8 11.75L12.25 6.25";
const S = "150O .94, 190G .94, 405S 1.02, 465O 1.08, 620G .985, 760G 1";
export default {
  y: "Vòng nét đứt vặn ngược lấy đà rồi quay hai nấc, nét tích quất ra tới đích thì vòng khựng lại, nảy nhẹ một cái và khớp chỗ",
  spec: spec(840, {
    vong: { o: "9 9", deu: 45, r: "150O -14, 180G -14, 405S 96, 485O 88.5, 660G 90", s: S },
    nen: { o: "9 9", s: S },
    tich: { o: "8 11.75", d: "150O .22, 235L .22, 405S 0", r: "150O -10, 235G -10, 405S 3, 620G 0", s: "150O .93, 235G .93, 405S 1.04, 465O 1.13, 620G .98, 760G 1", tx: "235L 0, 405S -.15, 465O -.35, 620G 0", ty: "235L 0, 405S .1, 465O .25, 620G 0" },
  }, { tron: true }),
  ve: vongDut((c) => net("tich", TICH, c)),
};
