import { spec, net, mang, khoet, den } from "./_dung.mjs";
const CANG = "M7.6667 11V6.6667C7.6667 4.2733 9.6067 2.3333 12 2.3333C14.3933 2.3333 16.3333 4.2733 16.3333 6.6667", LO = "M12 15.6667V17", THAN = "M17 11H7C5.5272 11 4.3333 12.1939 4.3333 13.6667V19C4.3333 20.4728 5.5272 21.6667 7 21.6667H17C18.4728 21.6667 19.6667 20.4728 19.6667 19V13.6667C19.6667 12.1939 18.4728 11 17 11Z";
const KHOI = "M17 10H7C4.9773 10 3.3333 11.644 3.3333 13.6667V19C3.3333 21.0227 4.9773 22.6667 7 22.6667H17C19.0227 22.6667 20.6667 21.0227 20.6667 19V13.6667C20.6667 11.644 19.0227 10 17 10Z", CANGF = "M7.6667 12c-.552 0-1-.448-1-1v-4.3333c0-2.9413 2.392-5.3333 5.3333-5.3333s5.3333 2.392 5.3333 5.3333c0 .552-.448 1-1 1s-1-.448-1-1c0-1.8373-1.496-3.3333-3.3333-3.3333s-3.3333 1.496-3.3333 3.3333v4.3333c0 .552-.448 1-1 1Z", LOF = "M12 14.6667C12.5523 14.6667 13 15.1144 13 15.6667V17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17V15.6667C11 15.1144 11.4477 14.6667 12 14.6667Z";
export default {
  y: "Khoá bị ấn xuống rồi bật chốt, càng khoá văng ngửa ra quanh chân còn cắm, lố về một chút rồi đứng yên, thân giật lại theo",
  spec: spec(940, {
    root: { o: "12 22.6667", sy: "130O .91, 270G 1", sx: "130O 1.04, 270G 1", ty: "130O .2667, 250O .8, 500G .1333, 700G 0", r: "130G 0, 270O 2.5, 490G -1.5, 760G 0" },
    cang: { o: "7.6667 11", r: "130O 4, 330O -24, 550S 4, 800S 0" },
    lo: { o: "12 16.3333", r: "150G 0, 330O 24, 560G -12, 760G 0", ty: "130O .4, 270O -.6667, 480G .2667, 680G 0" },
  }),
  ve: {
    outline: net("cang", CANG, 2) + net("lo", LO, 2) + net("than", THAN),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + net("cang", CANG) + net("lo", LO) + net("than", THAN),
    fill: mang("cang", CANGF, 2) + khoet(den("lo", LOF), mang("than", KHOI)),
    // Chân càng dài thêm xuống dưới, phần nằm trong thân bị che: nghiêng tới đâu mép vẫn khít thân.
    "fill-duo": mang("than", KHOI, 2, 'opacity=".4"') + mang("lo", LOF) + khoet(den("than", KHOI), mang("cang", CANGF), "c"),
  },
};
