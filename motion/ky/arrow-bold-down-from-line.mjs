import { spec } from "./_dung.mjs";
import { tenDam, vachCong, TEN_TU_VACH } from "./arrow-bold-right-from-line.mjs";
import { nuaVong, veNuaVong } from "./arrow-bold-left.mjs";
export const HINH = {
  huong: "len", ten: TEN_TU_VACH, vach: { f: 2.3333, dai: 6, vong: [-0.7, 0.7] },
  net: "M5.528 14.0813 11.4787 21.5547C11.7453 21.8893 12.2547 21.8893 12.5213 21.5547L18.472 14.0813C18.82 13.644 18.5093 13 17.9507 13H15V7.6667C15 6.9307 14.4027 6.3333 13.6667 6.3333H10.3333C9.5973 6.3333 9 6.9307 9 7.6667V13H6.0493C5.4907 13 5.18 13.6453 5.528 14.0813Z", khoi: "M17.9507 12h-1.9507v-4.3333c0-1.2867-1.0467-2.3333-2.3333-2.3333h-3.3333c-1.2867 0-2.3333 1.0467-2.3333 2.3333v4.3333h-1.9507c-.6453 0-1.2213.3613-1.5013.9427-.28.5827-.204 1.2573.1973 1.7613h0s5.9507 7.4747 5.9507 7.4747c.3187.3987.7933.628 1.304.628s.9853-.2293 1.304-.628l5.9507-7.4747c.4013-.504.4773-1.18.1973-1.7613-.28-.5813-.856-.9427-1.5013-.9427Z", khoiDuo: "M17.9507 12H16V7.6667C16 6.38 14.9533 5.3333 13.6667 5.3333H10.3333C9.0467 5.3333 8 6.38 8 7.6667V12H6.0493C5.404 12 4.828 12.3613 4.548 12.9427 4.268 13.5253 4.344 14.2 4.7454 14.704L10.696 22.1787C11.0147 22.5773 11.4893 22.8067 12 22.8067 12.5107 22.8067 12.9853 22.5773 13.304 22.1787L19.2547 14.704C19.656 14.2 19.732 13.524 19.452 12.9427 19.172 12.3613 18.596 12 17.9507 12Z",
};
/** Vạch trượt ngang như then cửa: truot là mốc dời ngang theo khung (dương là sang phải), cộng với mốc của vachCong. */
export const thenCua = (dur, truot, moc = {}) => { const { vach, ...k } = nuaVong(vachCong(dur, HINH, moc)); return { vach: { ...vach, tx: truot }, ...k }; };
const DUR = 920;
export default {
  y: "Mũi tên co người lên áp đuôi sát vạch, vạch như cái then cửa bị rút phắt sang phải, kéo lệch cả đuôi, mũi tên hụt chỗ giữ rơi thẳng xuống, khựng nhún một cái, then trượt về khép lại",
  spec: spec(DUR, {
    ...nuaVong(tenDam(DUR, HINH, {
      mui: "160S -3.4, 262L -3.4, 395F .95, 470L .95, 640S -.5, 800S 0", duoi: "160S -2.05, 262L -2.05, 415F 2.1, 470L 2.1, 640S -.7, 800S 0",
      bep: "385L 0, 445S .7, 470L .7, 590S 0", cup: "262L 0, 365S .9, 465S -.4, 600S .3, 720S 0", nghieng: "205L 0, 275S 7, 395S -3, 520S 2, 640S 0",
    })),
    ...thenCua(DUR, "160S -1.2, 205L -1.2, 320O 6.6, 520L 6.6, 680S -.6, 800S 0"),
  }, { tron: true }),
  ve: veNuaVong(HINH),
};
