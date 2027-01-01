import goc, { G } from "../ky/circle-chevron-expand.mjs";
import { nhipGocTron } from "../ky/circle-chevron-down.mjs";
export default {
  y: "Như hai khuỷu tay chống căng vành thun: hai góc thúc ra ghì vòng bầu lên một chút mà chưa thắng, co lại lấy hơi rồi dô mạnh, vòng bị kéo thành bầu dục chéo thật dài, hết sức thì vành thun bóp trả về",
  spec: nhipGocTron(G, 1020, [0, 25].map((t) => ({
    tien: `${185 + t}S 1.8, ${215 + t}L 1.8, ${365 + t}S -1.7, ${385 + t}L -1.7, 595S 3.42, 640L 3.42, 890S -.45, 1005G 0`,
    m: `${185 + t}S -5, ${215 + t}L -5, ${365 + t}S 21, ${385 + t}L 21, 590S -5, 640L -5, 890S 6, 1005G 0`,
    l: `${215 + t}L 0, ${365 + t}S .5, ${385 + t}L .5, 590S 1.1, 640L 1.1, 890S 0`,
  })), {
    h: 45,
    doc: "115L 0, 235S .055, 255L .055, 400S -.02, 455L -.02, 600S .215, 640L .215, 885S -.06, 1005G 0",
    ngang: "115L 0, 235S -.035, 255L -.035, 400S .015, 455L .015, 600S -.14, 640L -.14, 885S .045, 1005G 0",
  }),
  ve: goc.ve,
};
