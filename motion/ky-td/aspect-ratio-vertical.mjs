import goc, { K } from "../ky/aspect-ratio-vertical.mjs";
// Rơi mạnh tới mức giật tuột cả thanh treo: mép trên rơi theo, rồi được kéo trả lên cao hơn chỗ cũ.
export default {
  y: "Tấm rèm cuốn lên cao, buông ra rơi dài quá khổ, sức nặng giật mép trên tụt theo và thân rèm thon lại, rồi mép trên được kéo trả lên và tấm rèm đung đưa dài ngắn về chỗ",
  spec: K.spec(1020, {
    canh: {
      trai: "430L 0, 575S 1.1, 760S -.3, 930G 0", phai: "430L 0, 575S -1.1, 760S .3, 930G 0",
      tren: "490L 0, 640S 2.4, 825S -.7, 980G 0", duoi: "260S -6.8, 310L -6.8, 550S 4.3, 610L 4.3, 810S -1, 980G 0",
    },
    ga: { tx: "430L 0, 575S .6, 760S -.2, 930G 0", ty: "500L 0, 655S 3, 835S -.8, 980G 0" }, gb: { tx: "430L 0, 575S -.6, 760S .2, 930G 0", ty: "245S -6.5, 304L -6.5, 544S 4.7, 602L 4.7, 800S -1.3, 980G 0" },
  }),
  ve: goc.ve,
};
