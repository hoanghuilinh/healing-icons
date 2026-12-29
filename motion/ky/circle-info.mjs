import { spec, net, mang, khoet, den } from "./_dung.mjs";
const VONG = "M9 16.25C13.004 16.25 16.25 13.004 16.25 9C16.25 4.996 13.004 1.75 9 1.75C4.996 1.75 1.75 4.996 1.75 9C1.75 13.004 4.996 16.25 9 16.25Z", DIA = "M9 1C4.589 1 1 4.589 1 9s3.589 8 8 8 8-3.589 8-8S13.411 1 9 1Z";
const THAN = "M9 12.75V9.25C9 8.9739 8.7761 8.75 8.5 8.75H7.75", CHAM = "M9 6.75C8.448 6.75 8 6.301 8 5.75C8 5.199 8.448 4.75 9 4.75C9.552 4.75 10 5.199 10 5.75C10 6.301 9.552 6.75 9 6.75Z";
const THANT = "M9.75 12.75C9.75 13.1641 9.4141 13.5 9 13.5C8.5859 13.5 8.25 13.1641 8.25 12.75V9.5H7.75C7.3359 9.5 7 9.1641 7 8.75C7 8.3359 7.3359 8 7.75 8H8.5C9.1895 8 9.75 8.5605 9.75 9.25V12.75Z";
// "chu" là cả chữ i: chỉ nghiêng quanh chân chữ; thân và chấm đi theo nó nên lúc nào cũng thẳng hàng.
export default {
  y: "Chữ i nhún xuống, chấm nảy vọt lên rồi rơi xuống làm thân chữ lún và cúi chào, vòng tròn nhún theo",
  spec: spec(880, {
    chu: { o: "9 13.5", r: "150O 6, 340O 4, 500F -13, 580L -13, 760G 1.5, 860G 0" },
    than: { o: "9 13.5", up: "chu", sy: "150O .8, 250O 1.1, 360G .97, 480L .97, 560O .8, 740G 1.03, 860G 1" },
    cham: { o: "9 5.75", up: "chu", ty: "150O 1.4, 320O -1.85, 350L -1.85, 480F .7, 560O 1.4, 740G -.2, 860G 0" },
    vong: { o: "9 9", ty: "150O .3, 190L .3, 340O -.8, 480G 0, 570O .85, 740G -.1, 860G 0" },
  }),
  ve: {
    outline: net("vong", VONG) + net("than", THAN, 2) + mang("cham", CHAM, 2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + net("than", THAN) + mang("cham", CHAM),
    fill: khoet(den("than", THANT) + den("cham", CHAM), mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + mang("than", THANT) + mang("cham", CHAM),
  },
};
