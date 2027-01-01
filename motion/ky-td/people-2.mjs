import { spec } from "./_td.mjs";
import goc, { doiChan } from "../ky/people-2.mjs";
const SO = { hong: [-4, 11.5, -11.5], nguoc: 1.2, hep: 0.95, dau: 0.6 };
export default {
  y: "Hai người đứng chờ lâu mỏi chân: đẩy hẳn hông sang một bên dồn sức lên một chân, rồi đổi hông sang bên kia, vai và đầu ngả bù rộng, người bên phải đổi theo chậm một nhịp",
  spec: spec(960, { ...doiChan(1, 5.8267, 0, { ...SO, xa: -1.25 }), ...doiChan(2, 18.1747, 110, { ...SO, xa: -0.9 }) }, { tron: true }),
  ve: goc.ve,
};
