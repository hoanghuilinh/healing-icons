import { spec } from "./_dung.mjs";
import { veKhien, hoKhien, gioKhien } from "./file-shield.mjs";
import { thuMuc } from "./folder-bookmark.mjs";
const DUR = 880, T = 345;
export default {
  y: "Khiên thu lùi ngả ra sau rồi giơ phắt lên chắn và dừng gấp, thư mục giật nảy góc núp sau khiên, nắp hé ra, rồi khiên hạ về và nắp khép lại",
  spec: spec(DUR, {
    khien: gioKhien(DUR, 14, 10.75, T, { len: 0.9 }),
    than: { o: "2.25 16", r: `${T - 12}L 0, 445O -4.6, 520L -4.6, 690G .8, 820G 0`, tx: `${T - 12}L 0, 445O -.4, 520L -.4, 690G 0` },
    lung: { o: "9 9", up: "than", sy: `${T}L 1, 465O 1.1, 525L 1.1, 700G .985, 820G 1` },
    truoc: { o: "9 16", up: "than", sy: `${T}L 1, 465O .97, 525L .97, 700G 1` },
  }, { tron: true }),
  ve: thuMuc({
    lung: 8.56299, vai: "M15.731 8.56299C15.636 7.54699 14.791 6.75 13.75 6.75", day: 8.26221, ho: hoKhien(14, 10.75, "khien", 0.12),
    nen: "M13.75 6.75C14.855 6.75 15.75 7.645 15.75 8.75V9.07227L15.2227 9.10547L15.0584 8.94428C14.8451 8.73284 14.5887 8.55651 14.2905 8.52106C13.8776 8.472 13.4667 8.54597 13.0684 8.70117L10.3184 9.95117C9.5158 10.3163 9.00007 11.1178 9 12L9.01074 15.2031L4.25 15.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75H13.75Z",
    khuyet: "M9.15872 16C9.05826 15.6767 9 15.3238 9 14.94V12C9 11.1244 9.50893 10.3179 10.3196 9.95088L13.0665 8.70227C13.6585 8.43242 14.3406 8.43242 14.9325 8.70227L16.5 9.41478H20V20H9.15872Z",
  }, (c) => veKhien(14, 10.75, c)),
};
