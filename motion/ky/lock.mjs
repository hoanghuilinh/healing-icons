// Icon chuẩn Linh đã duyệt 29/12/2026: không sửa số khi chưa hỏi.
import { spec } from "./_dung.mjs";
export default {
  y: "Càng khoá bật mở, lỗ khoá xoay một phần tư vòng rồi khoá sập lại",
  spec: spec(960, {
    root: { o: "9 17", sy: "0 1, 140O 0.88, 330G 0.95, 560G 0.95, 670F 0.86, 960P 1", sx: "0 1, 140O 1.05, 330G 0.95, 560G 0.95, 670F 1.07, 960P 1" },
    shackle: { o: "12.25 8.25", r: "200 0, 430P 27, 560G 25, 670F 0" },
    keyhole: { o: "9 12.25", r: "60 0, 270G 90, 560G 90, 760G 0" },
  }),
  ve: {
    "outline": `<path fill='none' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M5.75 8.25V5a3.25 3.25 0 1 1 6.5 0v3.25' data-color='color-2' data-part='shackle' style='stroke:var(--hi-c2,currentColor)'/><line x1='9' x2='9' y1='11.75' y2='12.75' fill='none' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' data-color='color-2' data-part='keyhole' style='stroke:var(--hi-c2,currentColor)'/><rect width='11.5' height='8' x='3.25' y='8.25' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' data-part='body' rx='2' ry='2'/>`,
    "outline-duo": `<path fill-opacity='.3' d='M12.75 8.25h-7.5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h7.5a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2' data-color='color-2' data-part='body' data-stroke='none' style='fill:var(--hi-c2,currentColor)'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M5.75 8.25V5a3.25 3.25 0 1 1 6.5 0v3.25' data-part='shackle'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M9 11.75v1' data-part='keyhole'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M12.75 8.25h-7.5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h7.5a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2' data-part='body'/>`,
    "fill": `<mask id='IDm' maskUnits='userSpaceOnUse' x='-9' y='-9' width='36' height='36'><rect x='-9' y='-9' width='36' height='36' fill='#fff'/><rect data-part='keyhole' x='8.25' y='11' width='1.5' height='2.5' rx='.75' fill='#000'/></mask><path d='M12.25 9a.75.75 0 0 1-.75-.75V5c0-1.378-1.122-2.5-2.5-2.5S6.5 3.622 6.5 5v3.25a.75.75 0 0 1-1.5 0V5c0-2.206 1.794-4 4-4s4 1.794 4 4v3.25a.75.75 0 0 1-.75.75' data-color='color-2' data-part='shackle' style='fill:var(--hi-c2,currentColor)'/><g data-lop='' mask='url(#IDm)'><path fill='currentColor' data-part='body' d='M12.75 7.5h-7.5a2.75 2.75 0 0 0-2.75 2.75v4A2.75 2.75 0 0 0 5.25 17h7.5a2.75 2.75 0 0 0 2.75-2.75v-4a2.75 2.75 0 0 0-2.75-2.75'/></g>`,
    "fill-duo": `<path fill-opacity='.4' fill-rule='evenodd' d='M2.5 10.25A2.75 2.75 0 0 1 5.25 7.5h7.5a2.75 2.75 0 0 1 2.75 2.75v4A2.75 2.75 0 0 1 12.75 17h-7.5a2.75 2.75 0 0 1-2.75-2.75z' clip-rule='evenodd' data-color='color-2' data-part='body' style='fill:var(--hi-c2,currentColor)'/><path fill='currentColor' fill-rule='evenodd' d='M9 11a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1A.75.75 0 0 1 9 11' clip-rule='evenodd' data-part='keyhole'/><path fill='currentColor' d='M6.5 5a2.5 2.5 0 1 1 5 0v2.5h1.25q.126 0 .25.011V5a4 4 0 1 0-8 0v2.511q.123-.01.25-.011H6.5z' data-part='shackle'/>`,
  },
};
