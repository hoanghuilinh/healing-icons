import { spec, net, mang, den } from "./_dung.mjs";
import { giay, veBanDo } from "./map-check.mjs";
const CANG = "M17 18.3333V16.3333C17 15.2293 17.896 14.3333 19 14.3333C20.104 14.3333 21 15.2293 21 16.3333V18.3333", KHOA = "M21.6667 18.3333H16.3333C15.5973 18.3333 15 18.9307 15 19.6667V21.6667C15 22.4027 15.5973 23 16.3333 23H21.6667C22.4027 23 23 22.4027 23 21.6667V19.6667C23 18.9307 22.4027 18.3333 21.6667 18.3333Z";
const KHOAT = "M16.3333 17.3333h5.3333A2.3333 2.3333 0 0 1 24 19.6667v2A2.3333 2.3333 0 0 1 21.6667 24h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 16.3333 17.3333";
const lo = (p, d, w) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
export const PHAI = 10.9896, DAY = 11.1035;
const DUR = 920, MO = 165, T = 455;
export default {
  y: "Càng khoá bật mở thì tờ bản đồ được thả lỏng, trôi lên và ngả ra xa khoá, càng sập xuống khoá lại thì cả tờ bị giật mạnh về phía khoá, các nếp gấp co rúm rồi nằm yên",
  spec: spec(DUR, {
    // Một nhịp hai chiều: 1 là thả lỏng (từ lúc càng mở), số âm là bị giật về phía khoá (từ lúc càng sập).
    ...giay(DUR, { cham: MO, keo: [-0.45, -0.6], sau: -0.35, nghieng: -3, quanh: "6 20", tre: 14, phai: PHAI, day: DAY, nhip: [[150, "O", 0.9], [T - MO, "L", 1], [T - MO + 90, "O", -1.05], [T - MO + 235, "G", 0.2], [T - MO + 350, "G", 0]] }),
    // Khoá chạm mép phải và đáy: lúc động giữ lùi vào 0,16.
    khoa: { o: "19 24", tx: "2L -.16, 50G -.36, 120L -.36, 200O -.7, 380L -.7, 440L -.5, 570L -.5, 720G -.36, 820G -.16, 918.6L -.16, 919.3L 0", ty: "2L -.16, 50G -.4, 720L -.4, 820G -.16, 918.6L -.16, 919.3L 0", sy: `120O .84, 270O .96, 380L .96, ${T}F .92, 530O .81, 570G .83, 740P 1` },
    cang: { o: "21 18.3333", up: "khoa", r: `120G 0, 300P 48, 355L 48, ${T}F 0` },
  }, { tron: true }),
  ve: veBanDo({
    phai: PHAI, day: DAY, nep: 12.6, ho: lo("cang", CANG, 4.8) + lo("khoa", KHOAT, 2.8), hoT: lo("cang", CANG, 5.6) + lo("khoa", KHOAT, 3.6),
    khuyet: "M8.6987 17.8C8.9909 17.9049 12.0321 19.0856 12.0762 18.8531C12.3031 17.6587 13.0203 16.6379 14.0104 16.0079C14.1781 13.3987 16.3485 11.3333 19 11.3333C19.7977 11.3333 20.5519 11.5202 21.2211 11.8527H30V30H8.6987Z",
    khuyetT: "M12 20.064V19.6667C12 18.1613 12.796 16.8013 14.0093 16.024C14.1693 13.4107 16.3466 11.3333 19 11.3333C20.4547 11.3333 21.752 11.972 22.6667 12.9666H30V30H12Z",
    khuyetD: "M12 20.0648V19.6667C12 18.1276 12.8018 16.7773 14.0104 16.0085C14.0997 14.6165 14.7591 13.3792 15.7573 12.5276C16.6304 11.7829 17.7628 11.3333 19 11.3333C20.4485 11.3333 21.7533 11.9497 22.6667 12.9344H30V30H12Z",
  }, (c, s) => (/fill/.test(s) ? net("cang", CANG, c) + mang("khoa", KHOAT, c) : (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c))),
};
