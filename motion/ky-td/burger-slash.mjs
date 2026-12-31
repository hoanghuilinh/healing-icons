import { spec } from "./_td.mjs";
import goc from "../ky/burger-slash.mjs";
export default {
  y: "Vạch trượt lên lấy đà rồi chém phập xuống, bánh trên bật tung lên cao há như cái miệng, bánh dưới rơi hẳn xuống, lá xà lách phất sóng lớn đi trễ, rồi hai nửa bánh sập lại nảy nhẹ",
  spec: spec(1080, {
    vach: { o: "12 12", tx: "20L 0, 230G 2.3, 300L 2.3, 395F -.6, 445O -1, 690G .2, 830G 0", ty: "20L 0, 230G -2.3, 300L -2.3, 395F .6, 445O 1, 690G -.2, 830G 0" },
    tren: { o: "13.6667 10.3333", r: "387L 0, 530O 17, 620S 17, 815F -2, 960G 0", tx: "387L 0, 530O -1.2, 620S -1.2, 815F 0", ty: "387L 0, 530O -3.4, 620S -3.4, 815F .5, 960G 0" },
    manh: { o: "19.8 10", tx: "387L 0, 530O 2.4, 620S 2.4, 815F -.1, 960G 0", ty: "387L 0, 530O -2.6, 620S -2.6, 815F .3, 960G 0", r: "387L 0, 530O 10, 620S 10, 815F 0" },
    duoi: { o: "9.3229 20.3333", r: "391L 0, 515O 11, 605S 11, 815F -1.5, 960G 0", ty: "391L 0, 515O 2.8, 605S 2.8, 815F -.4, 960G 0", tx: "391L 0, 515O -1, 605S -1, 815F 0" },
    lot: { o: "12 12", op: "0L 1, 387L 1, 388L 0, 1030L 0, 1031L 1" },
    la1: { o: "9.9653 14.0347", r: "392L 0, 475O -10, 625S 24, 770S -7, 900S 4, 1020S 0" },
    la2: { o: "15.8816 13.7745", r: "402L 0, 495O 10, 660S -18, 800S 7, 925S -4, 1040S 0", tx: "402L 0, 520O .8, 800G 0", ty: "402L 0, 520O .4, 800G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
