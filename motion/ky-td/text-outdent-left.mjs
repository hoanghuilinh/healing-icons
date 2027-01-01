import goc, { thutLe } from "../ky/text-outdent-left.mjs";
export default {
  y: "Kéo dây thun: mũi với vào trong, khép cánh ngậm lấy đầu hai dòng giữa rồi lôi tuốt ra ngoài lề trái, hai dòng bị kéo căng dài vượt cả lề, đuôi dòng trượt theo, rồi tuột khỏi cánh, mũi văng thêm ra, hai dòng bật thun về dúi quá lề phải rồi nằm lại, mũi trôi về chỗ",
  spec: thutLe(980, -1, { tx: "175S -1.75, 205L -1.75, 385S 4.2, 440O 4.8, 480L 4.8, 530O 5.7, 550L 5.7, 715S -.8, 870S 0", cup: "60L 0, 175S 20, 215L 20, 360S 0, 440O -14, 490L -14, 660S 7, 850S 0" }, [
    { bam: [175, 460], ngon: "175L 0, 460L 8.1, 590S -3.7, 760S .8, 900S 0", goc: "240L 0, 430S 2.3, 460L 2.3, 590S -2, 760S .3, 890S 0" },
    { bam: [175, 490], ngon: "175L 0, 490L 8.1, 630S -3.7, 795S .8, 930S 0", goc: "240L 0, 430S 2.3, 490L 2.3, 630S -2, 795S .3, 920S 0" },
  ]),
  ve: goc.ve,
};
