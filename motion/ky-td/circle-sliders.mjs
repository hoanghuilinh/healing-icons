import { gat, VE } from "../ky/circle-sliders.mjs";
// Ba cú nhảy theo nhịp, cú sau cao hơn cú trước; hai cần gạt nghiêng theo thân loa.
const BAY = "3S .6, 4L .6, 9O -1.4, 13F .5, 14L .5, 20O -2.8, 25F .6, 26L .6, 34O -4.4, 36L -4.4, 44F .9, 46L .9, 55S 0";
export default {
  y: "Loa nhảy theo nhạc: mỗi lần núm trên gạt thêm một nấc thì cả loa nhảy bật lên, nghiêng bên này rồi bên kia, cú sau cao hơn cú trước, cú thứ ba vọt khỏi khung thì núm dưới gạt phắt sang trái tắt tiếng, loa rơi phịch xuống bẹp rồi yên",
  spec: gat(1000, {
    tren: "2L 0, 8O 1.2, 13L 1.2, 19O 2.4, 25L 2.4, 31O 3.6, 33L 3.6, 41S -.4, 49S 0",
    duoi: "29L 0, 32S .5, 38O -3.6, 39L -3.6, 48S .3, 56S 0",
    tach: "12L 0, 17O .8, 39L .8, 46S 0",
    bay: { ty: BAY, r: "4L 0, 9O -9, 14S 0, 20O 11, 26S 0, 34O -13, 37L -13, 45S 0" },
    vong: {
      dat: BAY,
      doc: "3S -.05, 4L -.05, 9O .03, 13L .02, 15O -.04, 20O .05, 25L .03, 27O -.035, 34O .07, 43L .04, 46O -.12, 54S .03, 59S 0",
      ngang: "3S .04, 4L .04, 9O .01, 13L 0, 15O .035, 20O .03, 25L 0, 27O .035, 34O .05, 43L 0, 46O .1, 54S -.02, 59S 0",
    },
  }),
  ve: VE,
};
