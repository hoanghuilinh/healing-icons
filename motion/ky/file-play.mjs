import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 9.43851V6.66409C15.25 6.39899 15.145 6.14411 14.957 5.95711L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H8.75", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25", L2D = "M5.75 9.75H9.35413", L2T = "M5.75 9.75H12.25";
const TAM = "M12.539 11.323L16.743 13.8C17.086 14.002 17.086 14.497 16.743 14.699L12.539 17.176C12.19 17.382 11.75 17.131 11.75 16.727V11.772C11.75 11.368 12.191 11.117 12.539 11.323Z";
const TAMT = "M17.123 13.154L12.92 10.677C12.527 10.445 12.037 10.443 11.641 10.668C11.246 10.894 11 11.317 11 11.772V16.727C11 17.182 11.246 17.605 11.641 17.831C11.837 17.942 12.055 17.998 12.273 17.998C12.497 17.998 12.721 17.939 12.92 17.822L17.124 15.344C17.516 15.113 17.749 14.703 17.749 14.249C17.749 13.795 17.515 13.385 17.123 13.154Z";
// Khoảng hở 1,5: góc khuyết vốn có đi theo trang, phần còn lại đi theo tam giác (nhỏ hơn 0,15 để hai mép không chồng khít).
const vien = (p, w = 4.5) => netDen(p, TAM, w).replace('fill="none"', 'fill="#000"'), HO = vien("than") + vien("play", 4.2) + den("than", "M12 14H19V19H9.5V17H11z");
export default {
  y: "Tam giác lùi lại nén người lấy đà rồi lao tới, mũi nhọn đi trước, trang giấy bị đạp ngả ra sau, góc giấy gập hé lên",
  // Hai bản tô: rãnh của dòng chữ dưới chạy dài vào khoảng hở của tam giác, như hình gốc.
  // Mẫu dấu play: gốc ở cạnh sau; lúc lùi thì nén theo hướng đi, lúc lao thì vươn, dừng thì cạnh sau dồn tới.
  spec: spec(860, {
    play: { o: "11 14.25", tx: "175O -.7, 215L -.7, 310F -.55, 400O .36, 450L .36, 610G -.1, 760G 0", sx: "175O .82, 215L .82, 310F 1.07, 400O .95, 450L .95, 620G 1", ty: "175O .15, 215L .15, 310F 0", sy: "2L .98, 175O .9, 215L .9, 310F .92, 400O .96, 460L .96, 640G .98, 857L .98, 859L 1" },
    than: { o: "9 17", r: "300L 0, 420O -5.5, 460L -5.5, 630G 1, 780G 0", tx: "300L 0, 420O -.45, 460L -.45, 630G .1, 780G 0" },
    ...gap(860, "310L 1, 445O .43, 620G 1.08, 780G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("play", TAM, 2),
    "outline-duo": nenDuo(HO) + mang("play", TAM, 2, 'opacity=".3"') + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2D) + net("play", TAM),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + mang("play", TAMT, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + khoet(vien("than"), net("than", L2T), "c") + mang("play", TAMT),
  },
};
