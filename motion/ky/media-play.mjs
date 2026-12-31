import { spec, net, mang } from "./_dung.mjs";
const TAM = "M6.9933 3.8373L19.6493 10.8453C20.5627 11.3507 20.5627 12.6493 19.6493 13.1547L6.9933 20.1627C6.1013 20.6573 5 20.0187 5 19.008V4.992C5 3.9813 6.1 3.3427 6.9933 3.8373Z";
const KHOI = "M20.1333 9.9707L7.4773 2.9627C6.74 2.5547 5.8693 2.5667 5.1453 2.9933C4.428 3.416 4 4.1627 4 4.992V19.008C4 19.8373 4.428 20.584 5.1453 21.0067C5.5173 21.2253 5.9267 21.336 6.3387 21.336C6.7293 21.336 7.12 21.236 7.4773 21.0387L20.132 14.0307C20.8733 13.6213 21.3333 12.8427 21.3333 12.0013C21.3333 11.16 20.8733 10.38 20.1333 9.9707Z";
// Gốc ở cạnh sau (x 3): tx là chỗ của cạnh sau, mũi nằm ở 3 + tx + 13 sx. Mũi đi trước, cạnh sau tới trễ rồi dồn vào khi phanh.
export default {
  y: "Tam giác lùi lại co mình lấy đà, mũi nhọn lao tới trước kéo thân dài ra, cạnh sau đuổi kịp và dồn vào khi phanh gấp",
  spec: spec(800, {
    tam: { o: "4 12", tx: "170S -2.8, 230F -2.4, 320L -.9333, 365L -.2667, 485O 1.6, 720G 0", sx: "170S .89, 320F 1.18, 365L 1.14, 485O .93, 720G 1", sy: "170S 1.04, 320F .92, 365L .94, 485O 1.03, 720G 1" },
  }),
  ve: {
    outline: net("tam", TAM),
    "outline-duo": mang("tam", TAM, 2, 'opacity=".3"') + net("tam", TAM),
    fill: mang("tam", KHOI),
    "fill-duo": mang("tam", KHOI, 2, 'opacity=".4"'),
  },
};
