import { bungLeu } from "../ky/square-expand.mjs";
export default {
  y: "Lều tự bung: bốn gọng ở góc gập khuỷu chụm hẳn vào giữa, vải khung chùng lõm theo, rồi bốn gọng cùng bật mở, khuỷu thúc vào bốn góc khung, vải bị giật căng rộng gần gấp rưỡi, cả lều nhảy khỏi mặt đất, rơi xuống nhún một cái rồi nằm yên",
  ...bungLeu(980, {
    gap: "165S 30, 200L 30, 325S -10, 470L -10, 660S 5, 810S 0", ra: "165S -.8, 200L -.8, 264F .25, 375O 4.45, 480L 4.45, 680S -.5, 850S 0",
    to: "165S -1.1, 248L -1.1, 355O 4.2, 480L 4.2, 700S 0", vach: "165S -.5, 245L -.5, 265L -.5, 365S .5, 480S .3, 680S 0", h: { ty: "215L 0, 360O -1.5, 430S -1.2, 570S .8, 720S -.2, 850S 0" },
  }, [0.7, 0.35]),
};
