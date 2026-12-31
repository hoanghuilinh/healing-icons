// Icon chuẩn Linh đã duyệt 29/12/2026: không sửa số khi chưa hỏi.
import { spec } from "./_dung.mjs";
export default {
  y: "Chuông đu quanh điểm treo, quả lắc đi trễ và văng xa hơn",
  spec: spec(1100, {
    root: { o: "12 1.3333", s: "0 1, 140O 0.84, 620G 0.86, 1050G 1" },
    body: { o: "12 2.1333", r: "0 0, 150O -8, 340G 14, 540G -11, 730G 6, 900G -2.5, 1080G 0" },
    clapper: { o: "12 2.1333", r: "0 0, 200O -3, 330G 3, 430G 25, 640G -20, 830G 11, 980G -4, 1100G 0" },
  }),
  ve: {
    "outline": `<path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M21 17a2.6667 2.6667 0 0 1-2.6667-2.6667V8.6667a6.3333 6.3333 0 0 0-12.6667 0v5.6667a2.6667 2.6667 0 0 1-2.6667 2.6667z' data-part='body'/><path fill='none' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M14 20.512a2.308 2.308 0 0 1-4 0' data-color='color-2' data-part='clapper' style='stroke:var(--hi-c2,currentColor)'/>`,
    "outline-duo": `<path fill-opacity='.3' d='M21 17a2.6667 2.6667 0 0 1-2.6667-2.6667V8.6667a6.3333 6.3333 0 0 0-12.6667 0v5.6667a2.6667 2.6667 0 0 1-2.6667 2.6667z' data-color='color-2' data-part='body' data-stroke='none' style='fill:var(--hi-c2,currentColor)'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M21 17a2.6667 2.6667 0 0 1-2.6667-2.6667V8.6667a6.3333 6.3333 0 0 0-12.6667 0v5.6667a2.6667 2.6667 0 0 1-2.6667 2.6667z' data-part='body'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M14 20.512a2.308 2.308 0 0 1-4 0' data-part='clapper'/>`,
    "fill": `<path fill='currentColor' d='M21 16c-.9187 0-1.6667-.748-1.6667-1.6667V8.6667C19.3333 4.6227 16.044 1.3333 12 1.3333a7.3413 7.3413 0 0 0-7.3333 7.3333v5.6667c0 .9187-.748 1.6667-1.6667 1.6667a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2' data-part='body'/><path d='M10.4013 20a.6667.6667 0 0 0-.652.804C9.98 21.9 10.9067 22.6667 12.0013 22.6667s2.0213-.7667 2.252-1.8627a.6667.6667 0 0 0-.652-.804z' data-color='color-2' data-part='clapper' style='fill:var(--hi-c2,currentColor)'/>`,
    "fill-duo": `<path fill-opacity='.4' fill-rule='evenodd' d='M4.6667 8.6667a7.3333 7.3333 0 0 1 14.6667 0v5.6667c0 .92.7467 1.6667 1.6667 1.6667a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2c.92 0 1.6667-.7467 1.6667-1.6667z' clip-rule='evenodd' data-color='color-2' data-part='body' style='fill:var(--hi-c2,currentColor)'/><path fill='currentColor' d='M13.6 20H10.4013a.6667.6667 0 0 0-.652.804C9.98 21.9 10.9067 22.6667 12.0013 22.6667s2.0213-.7667 2.252-1.8627A.6667.6667 0 0 0 13.6 20' data-part='clapper'/>`,
  },
};
