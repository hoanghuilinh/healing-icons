import { spec, net, mang, mo } from "./_dung.mjs";
const THAN = "M1.75 5.75v7a2 2 0 0 0 2 2h10.5a2 2 0 0 0 2-2v-7", MEP = "M1.75 5.75v-.5a2 2 0 0 1 2-2h10.5a2 2 0 0 1 2 2v.5", NAP = "m1.75 5.75 6.767 3.733a1 1 0 0 0 .966 0L16.25 5.75";
const than = { o: "9 15.5", sy: "150O .84, 400G .88, 500G .88, 690F .8, 1020P 1", sx: "150O 1.04, 400G .98, 500G .98, 690F 1.05, 1020P 1" };
export default {
  y: "Nắp thư lật ngược mở toang, ngả ra một chút rồi sập xuống, phong bì bẹp xuống rồi bật lại",
  spec: spec(1060, {
    than,
    // Fill một màu: nắp là tam giác lật quanh nếp gấp, hạ xuống chạm vai thân, để lộ miệng thư trống. Không lót miệng: một màu sẽ thành khối đặc.
    napt: { o: "9 4.54", up: "than", sy: "150O .9, 400O -1.4, 500G -1.32, 690F 1, 760O 1.06, 900S 1", sx: "150G 1, 330O 1.015, 590G 1.015, 690F 1", ty: "150G 0, 330O 1.66, 590G 1.66, 690F 0" },
    gapt: { o: "9 4.54", up: "than", sy: "150G 1, 290O 0, 630G 0, 690F 1", ty: "150G 0, 330O 1.66, 590G 1.66, 690F 0" },
    // Fill Duo: nắp rộng nhất ở y 5,25 nên lật quanh đúng chỗ đó, không lòi góc thân.
    napd: { o: "9 5.25", up: "than", sy: "150O .9, 400O -1.12, 500G -1, 690F 1, 760O 1.06, 900S 1" },
    // Nắp lật quanh nếp gấp; mép trên của phong bì hạ xuống nếp gấp để lộ miệng thư.
    nap: { o: "9 5.75", up: "than", sy: "150O .9, 400O -1.25, 500G -1.1, 690F 1, 760O 1.06, 900S 1" },
    mep: { o: "9 5.75", up: "than", ty: "150G 0, 330O 2.5, 590G 2.5, 690F 0" },
    gap: { o: "9 5.75", up: "than", sy: "150G 1, 290O 0, 630G 0, 690F 1" },
    gapd: { o: "9 5.25", up: "than", sy: "150G 1, 290O 0, 630G 0, 690F 1" },
  }),
  ve: {
    outline: net("nap", NAP, 2) + net("mep", MEP) + net("than", THAN),
    "outline-duo": mo(0.3, mang("nap", "M1.75 5.643 8.565 9.54a1 1 0 0 0 .869 0l6.816-3.898V5.2H1.75z", 2), mang("gap", "M1.75 5.643V5.25a2 2 0 0 1 2-2h10.5a2 2 0 0 1 2 2v.393l-1 .5H2.75z", 2)) + net("nap", NAP) + net("mep", MEP) + net("than", THAN),
    fill: mang("gapt", "M16.897 4.544A2.75 2.75 0 0 0 14.25 2.5H3.75a2.745 2.745 0 0 0-2.643 2.033l.793.011 2.7 1.5h8.8l2.7-1.5z", 2) + mang("napt", "M16.897 4.544 16.6 4.03H1.4l-.293.503L8.88 8.827a.24.24 0 0 0 .24 0l7.777-4.283z", 2) + mang("than", "M9.845 10.14a1.74 1.74 0 0 1-1.69-.001L1 6.188v6.562a2.75 2.75 0 0 0 2.75 2.75h10.5A2.75 2.75 0 0 0 17 12.75V6.2z"),
    "fill-duo": mo(0.4, mang("than", "M1 5.2v7.55a2.75 2.75 0 0 0 2.75 2.75h10.5A2.75 2.75 0 0 0 17 12.75V5.2z", 2), mang("gapd", "M1 5.3v-.05A2.75 2.75 0 0 1 3.75 2.5h10.5A2.75 2.75 0 0 1 17 5.25v.05z", 2)) + mang("gapd", "M1 5.35v-.1A2.75 2.75 0 0 1 3.75 2.5h10.5A2.75 2.75 0 0 1 17 5.25l-.7.45-1.7 1.05H3.4L1.7 5.7z") + mang("napd", "M1 5.25a.75.75 0 0 0 .388.657L8.155 9.64a1.75 1.75 0 0 0 1.69 0l6.767-3.733A.75.75 0 0 0 17 5.25z"),
  },
};
