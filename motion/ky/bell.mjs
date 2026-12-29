// Icon chuẩn Linh đã duyệt 29/12/2026: không sửa số khi chưa hỏi.
import { spec } from "./_dung.mjs";
export default {
  y: "Chuông đu quanh điểm treo, quả lắc đi trễ và văng xa hơn",
  spec: spec(1100, {
    root: { o: "9 1", s: "0 1, 140O 0.84, 620G 0.86, 1050G 1" },
    body: { o: "9 1.6", r: "0 0, 150O -8, 340G 14, 540G -11, 730G 6, 900G -2.5, 1080G 0" },
    clapper: { o: "9 1.6", r: "0 0, 200O -3, 330G 3, 430G 25, 640G -20, 830G 11, 980G -4, 1100G 0" },
  }),
  ve: {
    "outline": `<path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M15.75 12.75a2 2 0 0 1-2-2V6.5a4.75 4.75 0 0 0-9.5 0v4.25a2 2 0 0 1-2 2z' data-part='body'/><path fill='none' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M10.5 15.384a1.731 1.731 0 0 1-3 0' data-color='color-2' data-part='clapper' style='stroke:var(--hi-c2,currentColor)'/>`,
    "outline-duo": `<path fill-opacity='.3' d='M15.75 12.75a2 2 0 0 1-2-2V6.5a4.75 4.75 0 0 0-9.5 0v4.25a2 2 0 0 1-2 2z' data-color='color-2' data-part='body' data-stroke='none' style='fill:var(--hi-c2,currentColor)'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M15.75 12.75a2 2 0 0 1-2-2V6.5a4.75 4.75 0 0 0-9.5 0v4.25a2 2 0 0 1-2 2z' data-part='body'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M10.5 15.384a1.731 1.731 0 0 1-3 0' data-part='clapper'/>`,
    "fill": `<path fill='currentColor' d='M15.75 12c-.689 0-1.25-.561-1.25-1.25V6.5C14.5 3.467 12.033 1 9 1a5.506 5.506 0 0 0-5.5 5.5v4.25c0 .689-.561 1.25-1.25 1.25a.75.75 0 0 0 0 1.5h13.5a.75.75 0 0 0 0-1.5' data-part='body'/><path d='M7.801 15a.5.5 0 0 0-.489.603C7.485 16.425 8.18 17 9.001 17s1.516-.575 1.689-1.397a.5.5 0 0 0-.489-.603z' data-color='color-2' data-part='clapper' style='fill:var(--hi-c2,currentColor)'/>`,
    "fill-duo": `<path fill-opacity='.4' fill-rule='evenodd' d='M3.5 6.5a5.5 5.5 0 0 1 11 0v4.25c0 .69.56 1.25 1.25 1.25a.75.75 0 0 1 0 1.5H2.25a.75.75 0 0 1 0-1.5c.69 0 1.25-.56 1.25-1.25z' clip-rule='evenodd' data-color='color-2' data-part='body' style='fill:var(--hi-c2,currentColor)'/><path fill='currentColor' d='M10.2 15H7.801a.5.5 0 0 0-.489.603C7.485 16.425 8.18 17 9.001 17s1.516-.575 1.689-1.397A.5.5 0 0 0 10.2 15' data-part='clapper'/>`,
  },
};
