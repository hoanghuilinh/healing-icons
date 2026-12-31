import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 12.5847V8.8855C20.3333 8.532 20.1933 8.1921 19.9427 7.9428L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H11.6667", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667", L2D = "M7.6667 13H12.4722", L2T = "M7.6667 13H16.3333";
const TAM = "M16.7187 15.0973L22.324 18.4C22.7813 18.6693 22.7813 19.3293 22.324 19.5987L16.7187 22.9013C16.2533 23.176 15.6667 22.8413 15.6667 22.3027V15.696C15.6667 15.1573 16.2547 14.8227 16.7187 15.0973Z";
const TAMT = "M22.8307 17.5387L17.2267 14.236C16.7027 13.9267 16.0493 13.924 15.5213 14.224C14.9947 14.5253 14.6667 15.0893 14.6667 15.696V22.3027C14.6667 22.9093 14.9947 23.4733 15.5213 23.7747C15.7827 23.9227 16.0733 23.9973 16.364 23.9973C16.6627 23.9973 16.9613 23.9187 17.2267 23.7627L22.832 20.4587C23.3547 20.1507 23.6653 19.604 23.6653 18.9987C23.6653 18.3933 23.3533 17.8467 22.8307 17.5387Z";
// Khoảng hở 1,5: góc khuyết vốn có đi theo trang, phần còn lại đi theo tam giác (nhỏ hơn 0,15 để hai mép không chồng khít).
const vien = (p, w = 6) => netDen(p, TAM, w).replace('fill="none"', 'fill="#000"'), HO = vien("than") + vien("play", 5.6) + den("than", "M16 18.6667H25.3333V25.3333H12.6667V22.6667H14.6667z");
export default {
  y: "Tam giác lùi lại nén người lấy đà rồi lao tới, mũi nhọn đi trước, trang giấy bị đạp ngả ra sau, góc giấy gập hé lên",
  // Hai bản tô: rãnh của dòng chữ dưới chạy dài vào khoảng hở của tam giác, như hình gốc.
  // Mẫu dấu play: gốc ở cạnh sau; lúc lùi thì nén theo hướng đi, lúc lao thì vươn, dừng thì cạnh sau dồn tới.
  spec: spec(860, {
    play: { o: "14.6667 19", tx: "175O -.9333, 215L -.9333, 310F -.7333, 400O .48, 450L .48, 610G -.1333, 760G 0", sx: "175O .82, 215L .82, 310F 1.07, 400O .95, 450L .95, 620G 1", ty: "175O .2, 215L .2, 310F 0", sy: "2L .98, 175O .9, 215L .9, 310F .92, 400O .96, 460L .96, 640G .98, 857L .98, 859L 1" },
    than: { o: "12 22.6667", r: "300L 0, 420O -5.5, 460L -5.5, 630G 1, 780G 0", tx: "300L 0, 420O -.6, 460L -.6, 630G .1333, 780G 0" },
    ...gap(860, "310L 1, 445O .43, 620G 1.08, 780G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("play", TAM, 2),
    "outline-duo": nenDuo(HO) + mang("play", TAM, 2, 'opacity=".3"') + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2D) + net("play", TAM),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + mang("play", TAMT, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + khoet(vien("than"), net("than", L2T), "c") + mang("play", TAMT),
  },
};
