import { bungLeu } from "../ky/square-expand.mjs";
export default {
  y: "Lều tự bung: bốn gọng ở góc gập khuỷu chụm hẳn vào giữa, vải khung chùng lõm theo, rồi bốn gọng cùng bật mở, khuỷu thúc vào bốn góc khung, vải bị giật căng rộng quá khổ, cả lều nhảy khỏi mặt đất, rơi xuống nhún một cái rồi nằm yên",
  ...bungLeu(980, {
    gap: "165S 22, 200L 22, 325S -10, 470L -10, 660S 5, 810S 0", ra: "165S -.5, 200L -.5, 264F .25, 375O 3.35, 480L 3.35, 680S -.5, 850S 0",
    to: "165S -.6, 248L -.6, 355O 3.1, 480L 3.1, 700S 0", vach: "165S -.5, 245L -.5, 265L -.5, 365S .5, 480S .3, 680S 0", h: { ty: "215L 0, 360O -1.5, 430S -1.2, 570S .8, 720S -.2, 850S 0" },
  }, [0.42, 0.45]),
};
