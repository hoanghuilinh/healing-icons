import { spec, net, mang, khoet, den } from "./_dung.mjs";
const VONG = "M12 21.6667C17.3387 21.6667 21.6667 17.3387 21.6667 12C21.6667 6.6613 17.3387 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 17.3387 6.6613 21.6667 12 21.6667Z", DIA = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z";
const THAN = "M12 17V12.3333C12 11.9652 11.7015 11.6667 11.3333 11.6667H10.3333", CHAM = "M12 9C11.264 9 10.6667 8.4013 10.6667 7.6667C10.6667 6.932 11.264 6.3333 12 6.3333C12.736 6.3333 13.3333 6.932 13.3333 7.6667C13.3333 8.4013 12.736 9 12 9Z";
const THANT = "M13 17C13 17.5521 12.5521 18 12 18C11.4479 18 11 17.5521 11 17V12.6667H10.3333C9.7812 12.6667 9.3333 12.2188 9.3333 11.6667C9.3333 11.1145 9.7812 10.6667 10.3333 10.6667H11.3333C12.2527 10.6667 13 11.414 13 12.3333V17Z";
// "chu" là cả chữ i: chỉ nghiêng quanh chân chữ; thân và chấm đi theo nó nên lúc nào cũng thẳng hàng.
export default {
  y: "Chữ i nhún xuống, chấm nảy vọt lên rồi rơi xuống làm thân chữ lún và cúi chào, vòng tròn nhún theo",
  spec: spec(880, {
    chu: { o: "12 18", r: "150O 6, 340O 4, 500F -13, 580L -13, 760G 1.5, 860G 0" },
    than: { o: "12 18", up: "chu", sy: "150O .8, 250O 1.1, 360G .97, 480L .97, 560O .8, 740G 1.03, 860G 1" },
    cham: { o: "12 7.6667", up: "chu", ty: "150O 1.8667, 320O -2.4667, 350L -2.4667, 480F .9333, 560O 1.8667, 740G -.2667, 860G 0" },
    vong: { o: "12 12", ty: "150O .4, 190L .4, 340O -1.0667, 480G 0, 570O 1.1333, 740G -.1333, 860G 0" },
  }),
  ve: {
    outline: net("vong", VONG) + net("than", THAN, 2) + mang("cham", CHAM, 2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + net("than", THAN) + mang("cham", CHAM),
    fill: khoet(den("than", THANT) + den("cham", CHAM), mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + mang("than", THANT) + mang("cham", CHAM),
  },
};
