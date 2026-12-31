import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TIM = "M11.3947 18.1853C11.7773 18.3827 12.2227 18.3827 12.6053 18.1853C14.624 17.1453 21 13.372 21 7.2373C21.0093 4.5427 18.8093 2.3493 16.08 2.3333C14.4387 2.3547 12.912 3.172 12 4.52C11.088 3.172 9.5613 2.3547 7.92 2.3333C5.1907 2.3493 2.9907 4.544 3 7.2373C3 13.372 9.376 17.144 11.3947 18.1853Z", DAY = "M11.0693 23C10.4947 22.4253 10.4947 21.4933 11.0693 20.92L11.5693 20.4147C12.144 19.84 12.144 18.908 11.5693 18.3347";
const KHOI = "M16.068 1.3333C14.5333 1.3533 13.084 1.952 12 2.9827C10.916 1.9533 9.4627 1.3533 7.9147 1.3333C4.6413 1.3533 1.9893 4.0027 2 7.2373C2 13.9467 8.8373 17.992 10.936 19.0733C11.2693 19.2453 11.6347 19.332 12 19.332C12.3653 19.332 12.7293 19.2467 13.0627 19.0747C15.1587 17.9947 22 13.948 22 7.2413C22.012 4.0027 19.3587 1.352 16.068 1.3333Z";
// Bơm hơi là phồng một lần rồi giữ căng, không bóp nhịp như tim đập. Gốc co giãn ở núm buộc nên bóng lớn lên từ chỗ thổi; dây treo dưới núm, chùng khi bóng xẹp, căng ra trễ khi bóng bay.
export default {
  y: "Bóng tim xìu xuống ngả một bên, được bơm phồng căng lên từ núm buộc rồi nhẹ bẫng bay lên, nghiêng qua một chút rồi trôi về, sợi dây chùng uốn cong đi trễ theo sau",
  spec: spec(1000, {
    bong: { o: "12 18.3333", sx: "40L 1, 210S .82, 265L .82, 430O 1.06, 620G 1, 1000L 1", sy: "40L 1, 210S .8, 265L .8, 450O 1, 1000L 1", r: "210S -9, 265L -9, 470G 4.5, 700S -3, 900S 0", ty: "210S .6, 265L .6, 400S .2, 590G -1, 700L -1, 940S 0" },
    day: { o: "11.5693 18.3347", up: "bong", r: "215S 38, 285L 38, 470G -10, 640S 16, 800S -9, 950S 0", sy: "3L .97, 210S .92, 330L .8, 440S .82, 610S 1.08, 760S 1, 880S .94, 996L .97, 999L 1" },
  }),
  ve: {
    outline: net("day", DAY, 2) + net("bong", TIM),
    "outline-duo": mang("bong", TIM, 2, 'opacity=".3"') + net("day", DAY) + net("bong", TIM),
    fill: net("day", DAY, 2) + mang("bong", KHOI),
    "fill-duo": mang("bong", KHOI, 2, 'opacity=".4"') + khoet(den("bong", KHOI), net("day", DAY)),
  },
};
