import { spec, net, mang } from "./_dung.mjs";
const BUT = "M3.25 15.75C3.25 15.75 6.849 15.182 7.796 14.235C8.743 13.288 15.123 6.908 15.123 6.908C15.96 6.071 15.96 4.714 15.123 3.878C14.286 3.041 12.929 3.041 12.093 3.878C12.093 3.878 5.713 10.258 4.766 11.205C3.819 12.152 3.251 15.751 3.251 15.751L3.25 15.75Z";
const BUTT = "M11.914 3.348L4.105 11.157C3.242 12.021 2.704 14.563 2.512 15.616C2.468 15.858 2.546 16.107 2.72 16.281C2.862 16.423 3.053 16.501 3.25 16.501C3.294 16.501 3.339 16.497 3.384 16.489C4.437 16.298 6.979 15.76 7.843 14.896L15.652 7.087C16.682 6.056 16.682 4.38 15.652 3.349C14.654 2.351 12.912 2.352 11.914 3.348Z";
const CONG = "M4.25 1.75V6.75M6.75 4.25H1.75";
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật, hích đuôi bút vung ra và ngòi chấm mạnh xuống giấy, rồi ngòi nhấc lên về chỗ",
  spec: spec(880, {
    // Bút nằm chéo ngay hướng 45 độ của dấu, nên dấu to nhất khi đã qua chéo góc.
    cong: { o: "4.25 4.25", deu: 90, r: "140O -24, 170G -24, 390S 96, 440G 97, 600G 88.5, 740G 90", s: "140O .84, 170G .84, 300S .95, 410G 1.2, 450G 1.2, 610G .97, 750G 1", tx: "170G 0, 400G .25, 460G .25, 610G 0", ty: "170G 0, 400G .25, 460G .25, 610G 0" },
    // Ngòi là gốc xoay: nhấc lên, chấm xuống (đuôi vung ra xa dấu), rồi nhấc lại.
    but: { o: "3.25 15.75", tx: "160O .5, 225G .5, 395F -.85, 450G -.85, 620G .15, 780G 0", ty: "160O -.7, 225G -.7, 400F 1.15, 450G 1.15, 620G -.25, 780G 0", r: "160O -2.5, 235G -2.5, 425G 9, 460G 9, 640G -1.8, 800G 0" },
  }, { tron: true }),
  ve: {
    outline: net("but", BUT) + net("cong", CONG, 2),
    "outline-duo": mang("but", BUT, 2, 'opacity=".3"') + net("but", BUT) + net("cong", CONG),
    fill: net("cong", CONG, 2) + mang("but", BUTT),
    "fill-duo": net("cong", CONG) + mang("but", BUTT, 2, 'opacity=".4"'),
  },
};
