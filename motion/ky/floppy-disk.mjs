import { spec, net, mang, khoet, den } from "./_dung.mjs";
const THAN = "M18.12 21H5.88C4.2893 21 3 19.7107 3 18.12V5.88C3 4.2893 4.2893 3 5.88 3H15.7813C16.1347 3 16.4747 3.14 16.724 3.3907L20.6093 7.276C20.86 7.5267 21 7.8653 21 8.2187V18.12C21 19.7107 19.7107 21 18.12 21Z";
const THANT = "M5.88 2C3.7371 2 2 3.7371 2 5.88V18.12C2 20.2629 3.7371 22 5.88 22H18.12C20.2629 22 22 20.2629 22 18.12V8.2187C22 7.6002 21.7547 7.0071 21.3164 6.5689L17.432 2.6844C16.9932 2.2439 16.3977 2 15.7813 2H5.88Z";
// Nắp trượt lướt chui sau vách trái, nhãn nhô lên hạ xuống sau vách đáy: cả hai vẽ dài dư rồi chỉ hiện trong lòng đĩa.
const NAP = "M14.3333 3V7C14.3333 7.736 13.736 8.3333 13 8.3333H8.3333C7.5973 8.3333 7 7.736 7 7V3", NHAN = "M7 25V14.3333C7 13.5973 7.5973 13 8.3333 13H15.6667C16.4027 13 17 13.5973 17 14.3333V25";
// Đoạn phụ luôn khuất dưới đáy, nới khung bao của nhãn để cạnh đứng không bị răng cưa khi đĩa nghiêng.
const GAI = "M3 27H21", BE = "M3 27H21V28H3Z";
const trong = (vien, hinh, id) => khoet(den("than", `M-54-54H78V78H-54Z${vien}`, 'fill-rule="evenodd"'), hinh, id);
const LONG = '<path data-part="than" fill="#fff" fill-rule="evenodd" d="M-54-54H78V78H-54ZM5.88 4H20V20H4V5.88A1.88 1.88 0 0 1 5.88 4Z"/>';
export default {
  y: "Nắp kim loại trên đĩa mềm nhích sang phải lấy đà, lướt ngang mở hết sang trái, rồi lò xo giật sập về làm đĩa xô sang phải và nhãn nẩy lên",
  spec: spec(900, {
    root: { o: "12 22", tx: "150O -.4, 190L -.4, 345G -.7, 440L -.7, 545F -.5, 625O .7, 780G -.2, 870G 0", r: "340L 0, 400O -2, 540F -1, 625O 4, 780G -1, 870G 0", ty: "545L 0, 625O -.4, 740G 0" },
    than: { o: "12 12" },
    nap: { o: "12 5", tx: "150O 1.5, 190L 1.5, 350G -4, 440L -4, 545F 0, 605O .5, 740G 0" },
    nhan: { o: "12 17", ty: "150O .3, 345G 0, 535L 0, 640O -1.7, 755F .5, 850O 0" },
  }, { tron: true }),
  ve: {
    outline: trong(THAN, net("nap", NAP, 2) + net("nhan", NHAN + GAI, 2), "t") + net("than", THAN),
    "outline-duo": khoet(den("nap", "M14.3333 1V7C14.3333 7.736 13.736 8.3333 13 8.3333H8.3333C7.5973 8.3333 7 7.736 7 7V1Z") + den("nhan", NHAN + "Z" + BE), mang("than", THAN, 2, 'opacity=".3"'), "n") + trong(THAN, net("nap", NAP) + net("nhan", NHAN + GAI), "t") + net("than", THAN),
    fill: khoet(den("nap", "M6.6667 4H14.6667V6.6667C14.6667 7.4 14.0667 8 13.3333 8H8C7.2667 8 6.6667 7.4 6.6667 6.6667V4Z") + den("nhan", "M17.3333 25H6.6667V14.6667C6.6667 13.9333 7.2667 13.3333 8 13.3333H16C16.7333 13.3333 17.3333 13.9333 17.3333 14.6667V25Z" + BE) + LONG, mang("than", THANT)),
    "fill-duo": mang("than", THANT, 2, 'opacity=".4"') + trong(THANT, mang("nap", "M15.3333 0V5.6667C15.3333 6.9549 14.2883 8 13 8H8.3333C7.0451 8 6 6.9549 6 5.6667V0H15.3333Z") + mang("nhan", "M18 26V15.6667C18 14.3784 16.9549 13.3333 15.6667 13.3333H8.3333C7.0451 13.3333 6 14.3784 6 15.6667V26H18Z" + BE), "t"),
  },
};
