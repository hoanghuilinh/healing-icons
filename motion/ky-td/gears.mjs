import { haiBanh, VE } from "../ky/gears.mjs";
export default {
  y: "Kẹt răng rồi văng: hai bánh ép vào nhau gồng giật, cấn quá thì bánh nhỏ bị bắn văng ra góc trên phải quay tít, bánh lớn hụt tải chồm theo xoay vù, bánh nhỏ rơi về cắn răng đánh cạch đẩy bánh lớn lùi một cái rồi cả hai khớp lại",
  spec: haiBanh(1050, { lui: 0.25,
    rl: "5S -.18, 10S .36, 13S .12, 16S .42, 20L .42, 38S 3.16, 44S 2.84, 51S 3", rn: "6S .14, 10S -.42, 13S -.06, 16S -.44, 20L -.44, 38S -4.1, 44S -3.86, 51S -4",
    lon: { tx: "5S -.4, 10S 1, 13S .5, 16S 1.3, 20L 1.3, 28S 1.9, 30L 1.9, 40S -1.6, 50S .2, 62S 0", ty: "5S .4, 10S -1, 13S -.5, 16S -1.3, 20L -1.3, 28S -1.9, 30L -1.9, 40S 1.6, 50S -.2, 62S 0" },
    nho: { tx: "5S -.2, 20L -.2, 28O 3.3, 30L 3.3, 38F -.6, 46S -.1, 62S 0", ty: "5S .2, 20L .2, 28O -3.3, 30L -3.3, 38F .6, 46S .1, 62S 0" }, truc: "5S 1, 10S .82, 20L .82, 28O 1.18, 40S .95, 50S 1",
  }),
  ve: VE,
};
