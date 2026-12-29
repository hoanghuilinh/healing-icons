import { spec, net, mang, khoet, den } from "./_dung.mjs";
const CANG = "M5.75 8.25V5C5.75 3.205 7.205 1.75 9 1.75C10.795 1.75 12.25 3.205 12.25 5", LO = "M9 11.75V12.75", THAN = "M12.75 8.25H5.25C4.14543 8.25 3.25 9.14543 3.25 10.25V14.25C3.25 15.3546 4.14543 16.25 5.25 16.25H12.75C13.8546 16.25 14.75 15.3546 14.75 14.25V10.25C14.75 9.14543 13.8546 8.25 12.75 8.25Z";
const KHOI = "M12.75 7.5H5.25C3.733 7.5 2.5 8.733 2.5 10.25V14.25C2.5 15.767 3.733 17 5.25 17H12.75C14.267 17 15.5 15.767 15.5 14.25V10.25C15.5 8.733 14.267 7.5 12.75 7.5Z", CANGF = "M5.75 9c-.414 0-.75-.336-.75-.75v-3.25c0-2.206 1.794-4 4-4s4 1.794 4 4c0 .414-.336 .75-.75 .75s-.75-.336-.75-.75c0-1.378-1.122-2.5-2.5-2.5s-2.5 1.122-2.5 2.5v3.25c0 .414-.336 .75-.75 .75Z", LOF = "M9 11C9.41421 11 9.75 11.3358 9.75 11.75V12.75C9.75 13.1642 9.41421 13.5 9 13.5C8.58579 13.5 8.25 13.1642 8.25 12.75V11.75C8.25 11.3358 8.58579 11 9 11Z";
export default {
  y: "Khoá bị ấn xuống rồi bật chốt, càng khoá văng ngửa ra quanh chân còn cắm, đung đưa nhỏ dần rồi đứng yên, thân giật lại theo",
  spec: spec(940, {
    root: { o: "9 17", sy: "130O .91, 270G 1", sx: "130O 1.04, 270G 1", ty: "130O .2, 250O .6, 500G .1, 700G 0", r: "130G 0, 270O 2.5, 490G -1.5, 690G .5, 850G 0" },
    cang: { o: "5.75 8.25", r: "130O 4, 330O -24, 550S 4, 740S -2.5, 910S 0" },
    lo: { o: "9 12.25", r: "150G 0, 330O 24, 560G -12, 760G 0", ty: "130O .3, 270O -.5, 480G .2, 680G 0" },
  }),
  ve: {
    outline: net("cang", CANG, 2) + net("lo", LO, 2) + net("than", THAN),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + net("cang", CANG) + net("lo", LO) + net("than", THAN),
    fill: mang("cang", CANGF, 2) + khoet(den("lo", LOF), mang("than", KHOI)),
    // Chân càng dài thêm xuống dưới, phần nằm trong thân bị che: nghiêng tới đâu mép vẫn khít thân.
    "fill-duo": mang("than", KHOI, 2, 'opacity=".4"') + mang("lo", LOF) + khoet(den("than", KHOI), mang("cang", CANGF), "c"),
  },
};
