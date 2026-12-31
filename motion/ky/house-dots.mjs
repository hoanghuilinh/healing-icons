import { spec } from "./_dung.mjs";
import { baCham } from "./folder-dots.mjs";
import { nhaKhuyet, hichNha } from "./house-link.mjs";
const C = baCham(17.3333, 20), DUR = 880, cham = C.bp(DUR, { cao: [2.9333, 2.2667, 2.1333], lun: 1.1333, tx: [-0.2667, -0.2667, 0.8] });
// Ba chấm chỉ cách nhau 1 nên lúc nhún bè ngang ít thôi, để không dính nhau.
for (const c of Object.values(cham)) c.sx = c.sx.replace("1.12", "1.04");
export default {
  y: "Ba chấm nhún xuống rồi nhảy lần lượt như làn sóng, chấm giữa hất một bên nhà nhấc lên cho chấm cuối nhảy qua, chấm cuối rơi thì nhà đập xuống lún một nhịp",
  spec: spec(DUR, {
    ...cham,
    // Nhà bật theo chấm giữa, rơi theo chấm cuối.
    ...hichNha(C.nhip(1).roi + 50, { do_: 5.8, dai: 130, giu: 90, roi: 120 }),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [15.7981, 9.3353], ho: C.ho(1.8),
    nen: "L20.5547 16.7619C20.1049 16.8697 19.6919 17.0688 19.3333 17.3387C18.7755 16.9187 18.0841 16.6668 17.3333 16.6668C16.5825 16.6668 15.8912 16.9187 15.3333 17.3387C14.7755 16.9187 14.0841 16.6668 13.3333 16.6668C11.4954 16.6668 10 18.1583 10 20.0001C10 20.4525 10.0919 20.8831 10.2552 21.2761L6.3333 21.6668",
    to: "V16.6667C20.5829 16.6667 19.8904 16.9147 19.3333 17.3331C18.7763 16.9147 18.0837 16.6667 17.3333 16.6667C16.5829 16.6667 15.8904 16.9147 15.3333 17.3331C14.7763 16.9147 14.0837 16.6667 13.3333 16.6667C11.4924 16.6667 10 18.1591 10 20C10 21.0904 10.5235 22.0585 11.333 22.6667",
    toD: "V16.6667H13.3333C11.4954 16.6667 10 18.1581 10 20C10 21.0908 10.5245 22.0587 11.3339 22.6667",
  }, C.ve),
};
