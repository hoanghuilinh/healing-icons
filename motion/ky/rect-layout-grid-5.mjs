import { gon, hopVach } from "./rect-layout-grid-3.mjs";
// Ô giữa dưới là người ngồi giữa. Dáng [trai, dau, phai]: vách dài dạt sang trái, vạch ngang bị đội lên, vách nhỏ dạt sang phải (âm là ô giữa hóp lại).
const cho = ([t, d, p]) => ({ a: 8.3333 - t, b: 12 - d, c: 15.6667 + p });
const H = {
  net: (v, dai) => { const { a, b, c } = cho(v); return `M${gon(a)} ${3.6667 - dai}V${20.3333 + dai}M${gon(a)} ${gon(b)}H${21.6667 + dai}M${gon(c)} ${gon(b)}V${20.3333 + dai}`; },
  nhat: (v, no) => {
    const { a, b, c } = cho(v);
    return no ? { tinh: "M4.8 2.6667C2.978 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.978 21.3333 4.8 21.3333ZM18.9 21.3333C21.0223 21.3333 22.6667 19.6888 22.6667 17.6667V17.4H18.9Z", dong: `M4.8 2.6667H${gon(a)}V21.3333H4.8L3 18V6ZM${gon(c)} ${gon(b)}H22.6667V17.4L20.5 19.5L18.9 21.3333H${gon(c)}Z` }
      : { tinh: "M5 3.6667C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333ZM19 20.3333C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V17.4H19Z", dong: `M5 3.6667H${gon(a)}V20.3333H5L3.5 18V6ZM${gon(c)} ${gon(b)}H21.6667V17.4L20 19L19 20.3333H${gon(c)}Z` };
  },
  dac: (v) => { const { a, b, c } = cho(v); return { dong: `M${gon(a - 0.3333)} ${gon(b)}H${gon(c - 0.3333)}V21.3333H${gon(a - 0.3333)}Z` }; },
  dam: (v) => { const { a, b, c } = cho(v); return { tinh: H.nhat(v, 1).tinh, dong: `M4.8 2.6667H${gon(a - 0.3333)}V21.3333H4.8L3 18V6ZM${gon(c - 0.3333)} ${gon(b)}H22.6667V17.4L20.5 19.5L18.9 21.3333H${gon(c - 0.3333)}Z` }; },
};
/** trai, dau, phai: mốc ba phía bị đẩy. */
export const vuonVai = (dur, { trai, dau, phai, khung }) => hopVach(dur, H, { moc: [trai, dau, phai], nac: [0.22, 0.38, 0.22], khung });
export default {
  y: "Người ngồi ghế giữa vươn vai: ô giữa phía dưới hóp mình lại, huých khuỷu trái đẩy vách dài dạt ra, huých khuỷu phải đẩy vách nhỏ dạt ra, rồi vươn người đội vạch ngang lên cao, ngồi choán chỗ một nhịp, rồi thu người về, lố một chút rồi yên",
  ...vuonVai(920, {
    trai: "120S -.55, 145L -.55, 255G 2.2, 520L 2.2, 705S -.3, 845S 0", phai: "120S -.55, 220L -.55, 335G 2.2, 520L 2.2, 705S -.3, 845S 0", dau: "120S -.95, 295L -.95, 440G 3.8, 520L 3.8, 705S -.5, 845S 0",
    khung: { tx: "160L 0, 250S -.9, 345S .9, 440S 0", ty: "300L 0, 445S -1.3, 525L -1.3, 690F .4, 810S 0" },
  }),
};
