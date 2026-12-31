import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Khung, trời như image.mjs; sườn núi của hình này thấp hơn và lệch phải, vẽ dài thêm theo đúng độ dốc rồi cắt theo khung nên chân núi luôn liền khung.
const KHUNG = "M6.3333 3.6667h11.3333a2.6667 2.6667 0 0 1 2.6667 2.6667v11.3333a2.6667 2.6667 0 0 1-2.6667 2.6667h-11.3333a2.6667 2.6667 0 0 1-2.6667-2.6667v-11.3333a2.6667 2.6667 0 0 1 2.6667-2.6667z", TROI = "M6.3333 2.6667h11.3333a3.6667 3.6667 0 0 1 3.6667 3.6667v11.3333a3.6667 3.6667 0 0 1-3.6667 3.6667h-11.3333a3.6667 3.6667 0 0 1-3.6667-3.6667v-11.3333a3.6667 3.6667 0 0 1 3.6667-3.6667z";
const SUON = "M1.8667 24.3635L13.4467 12.7813C13.967 12.2607 14.6497 12.0003 15.332 12.0003C16.0143 12.0003 16.6967 12.2607 17.2173 12.7813L25.3333 20.8973", TROID = SUON + "V-8H1.8667z";
const NUIF = "M1.0667 23.75L12.74 12.0747C13.432 11.3821 14.3823 11.0357 15.3326 11.0357C16.283 11.0357 17.2333 11.3821 17.9253 12.0747L25.3333 19.4827V29.3333H1.0667z", NUID = "M1.0667 25.1613L13.4465 12.7813C13.967 12.2607 14.6497 12.0003 15.332 12.0003C16.0143 12.0003 16.6967 12.2607 17.2172 12.7813L25.3333 20.8975V29.3333H1.0667z";
const DOM = "M12.2107 8.6773l-1.684-.5613-.5613-1.684c-.1827-.544-1.0827-.544-1.2653 0l-.5613 1.684-1.684.5613c-.272.0907-.456.3453-.456.632s.184.5413.456.632l1.684.5613.5613 1.684c.0907.272.3467.456.6333.456s.5413-.184.6333-.456l.5613-1.684 1.684-.5613c.272-.0907.456-.3453.456-.632s-.184-.5413-.456-.632Z";
const trong = (k) => den("khung", `M-53.3333-53.3333h130.6667v130.6667h-130.6667z${k}`, 'fill-rule="evenodd"');
export default {
  y: "Đốm sáng ở chỗ mặt trời thu nhỏ xoay ngược lấy đà, bùng to xoay một phần tư vòng, nhấn góc tranh nghiêng xuống, núi thụt nhường chỗ rồi trồi cao lên đón sáng và cùng đứng yên",
  spec: spec(880, {
    root: { o: "21.3333 21.3333", r: "310L 0, 440O -3.6, 480L -3.6, 650G .8, 800G 0" },
    dom: { o: "9.3333 9.3093", deu: 90, r: "160O -24, 190G -24, 430S 97, 590G 88.5, 740G 90", s: "160O .5, 195G .5, 320F 1, 420O 1.32, 470G 1.32, 640G .93, 790G 1", tx: "325L 0, 435O .5333, 475G .5333, 640G 0", ty: "325L 0, 435O .5333, 475G .5333, 640G 0" },
    nui: { o: "12 20", ty: "305L 0, 450O 2.1333, 490L 2.1333, 670G -.9333, 820G 0" },
  }, { tron: true }),
  ve: {
    outline: khoet(trong(KHUNG), net("nui", SUON, 2)) + net("khung", KHUNG) + mang("dom", DOM, 2),
    "outline-duo": khoet(trong(KHUNG), mang("nui", TROID, 2, 'opacity=".3"') + net("nui", SUON)) + net("khung", KHUNG) + mang("dom", DOM),
    fill: khoet(trong(KHUNG), mang("nui", NUIF, 2)) + net("khung", KHUNG) + mang("dom", DOM, 2),
    "fill-duo": mang("khung", TROI, 2, 'opacity=".4"') + khoet(trong(TROI), mang("nui", NUID)) + mang("dom", DOM),
  },
};
