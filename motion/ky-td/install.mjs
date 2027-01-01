import { vanVit } from "../ky/install.mjs";
export default {
  y: "Mũi tên vặn ngược nhô cao hẳn khỏi màn hình, rồi xoáy vù vù như đinh vít ngập dần xuống, tới lúc siết chặt thì giật cả màn hình vặn nghiêng mạnh theo, màn bật ngược lại, lắc trên cổ chân rồi đứng thẳng",
  ...vanVit(1000, {
    mui: "200S -3.6, 230L -3.6, 500S 1.5, 590L 1.5, 770S -.4, 900G 0", duoi: "200S -6.2, 230L -6.2, 500S 1.8, 590L 1.8, 770S -.4, 900G 0", duoif: "200S -8.4, 230L -8.4, 500S 1.5, 590L 1.5, 770S -.4, 900G 0",
    xoay: "200S -180, 230L -180, 262S -167, 492L 156, 535S 180", theo: "450L 0, 490L 1",
  }, { r: "200S -5, 270L -5, 450S 2, 490F 3, 585O 13.5, 760S -6, 900G 0", ty: "200S -.5, 270L -.5, 450S 0, 540O -.1, 760S -.6, 900G 0" },
  { o: "12 20.3333", sx: "480L 1, 560O 1.15, 760S .95, 900G 1" }),
};
