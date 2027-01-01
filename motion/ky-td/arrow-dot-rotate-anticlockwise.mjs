import goc, { chamQuay } from "../ky/arrow-dot-rotate-anticlockwise.mjs";
// bk âm: chấm đi qua tâm sang góc đối diện, đúng khoảng hở khi mũi mới quay nửa vòng.
export default {
  y: "Chấm lùi lấy đà rồi húc đuôi cung bắn mũi tên quay đi, mới nửa vòng mũi đã khựng lại, chấm tưởng xong thò ra khoảng hở ở góc đối diện, mũi bất ngờ chạy tiếp suýt húc, chấm giật mình thụt vào giữa, chờ vòng về đủ mới nhảy ra đúng chỗ",
  spec: chamQuay(1100, -1, {
    mui: "80L 0, 170S -2, 238L -2, 276L 13, 416L 150, 456L 174, 490L 182, 525L 180, 560L 180, 595L 195, 735L 333, 775L 357, 820L 368, 960G 360", bot: "80L 0, 170S 2, 238L 2, 380S 0", s: "170S .96, 380S 1.05, 735L 1.05, 920G 1", canh: "1L 0", het: 1000,
    goc: "165S 149, 175L 149, 238F 129.5, 276L 129.5, 396L 137.86", bk: "165S 10.5, 175L 10.5, 238F 9.5, 244L 9.5, 341O 0, 396L 0, 495S -10.4, 535L -10.4, 610O 0, 740L 0, 855O 10.6, 950F 9.2, 995O 9.4398", bop: "165S 1, 238F 1.06, 276S .9, 386S 1.05, 495S 1.12, 535L 1.12, 595O .8, 715S 1, 815S .96, 950L 1, 972O 1.06, 1030G 1",
    root: { tx: "165S -.5, 238L -.5, 380O 1.5, 535L 1.5, 715S .5, 895G -.3, 1010G 0", ty: "165S .3, 238L .3, 380O -1, 535L -1, 715S -.4, 895G .2, 1010G 0" },
  }),
  ve: goc.ve,
};
