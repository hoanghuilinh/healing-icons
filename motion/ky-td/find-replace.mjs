import { goHoa } from "../ky/find-replace.mjs";
export default {
  y: "Hai mũi tên cong vung tay thật xa rồi lần lượt quất vào hai hình: hình vuông văng ra góc dưới, quay nửa vòng trên không hoá thành hình tròn, hình tròn văng thẳng ra góc trên, vuông góc dần thành hình vuông, đứng đó một nhịp rồi hình dưới quay nốt nửa vòng về chỗ, hình trên trượt về và bo tròn trở lại",
  ...goHoa(1080, {
    m1: { vung: "185S -48, 225L -48, 335F 10, 375L 10, 500S -14, 620L -12, 820S 0", go: "225L 0, 335F 2, 370L 2, 480S 0, 690L 0, 790S -.8, 880L -.8, 1000S 0", duoi: "185S 1.9, 225L 1.9, 380S 2.4, 510S .6, 800S 0" },
    m2: { vung: "210S -40, 270L -40, 400F 10, 435L 10, 550S -14, 660L -12, 840S 5, 980S 0", go: "270L 0, 400F 2, 425L 2, 530S -.6, 660L -.6, 840S 0", duoi: "210S 2.4, 270L 2.4, 435S 2.6, 550S 1, 840S 0" },
    b: { w: "333L 5, 375O 4.2, 500S 5.8, 590S 5.3333, 650L 5.3333, 740S 4.6, 870S 5.1, 980S 5", k: "335L .4, 490S 1, 650L 1, 820S .4", xoay: "333L 0, 575S 184, 625S 180, 640L 180, 885S 366, 980S 360", day: "333L 0, 480O 4.2, 630S 3.7, 870S -.2, 980S 0" },
    a: { w: "398L 5.3333, 440O 4.6, 560S 5.6, 630S 5.2, 690L 5.2, 770S 4.7, 890S 5.6, 1000S 5.3333", k: "400L 1, 540S .4, 690L .4, 850S 1", day: "398L 0, 540O 4, 670S 3.5, 890S -.6, 1010S 0" },
  }),
};
