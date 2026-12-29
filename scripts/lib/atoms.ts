// Tách <path> gồm nhiều mảng rời thành từng mảng ("nguyên tử") để từng bộ phận động riêng được, kể cả ở style fill
// vốn vẽ chung một path. File gốc trong icons/ không đổi; hình tĩnh sau khi tách giống hệt.
// Mảng con nằm trong mảng khác (lỗ khoét) hoặc chồng một phần lên nhau thì giữ chung.
import { attr, type XNode } from "../../src/lib/svg-node.ts";
import { pathBeziers, type Bez } from "../../src/lib/motion-lottie.ts";

type P = [number, number];
/** Đường gấp khúc lấy mẫu từ một đường bezier. */
export function flatten(b: Bez, n = 10): P[] {
  const out: P[] = [b.v[0]];
  for (let i = 1; i < b.v.length; i++) {
    const [x0, y0] = b.v[i - 1], [x3, y3] = b.v[i];
    const x1 = x0 + b.o[i - 1][0], y1 = y0 + b.o[i - 1][1], x2 = x3 + b.i[i][0], y2 = y3 + b.i[i][1];
    for (let k = 1; k <= n; k++) {
      const t = k / n, u = 1 - t;
      out.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]);
    }
  }
  return out;
}
export const inside = (p: P, poly: P[]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

/** Các đường con của d, mỗi đường viết lại độc lập (điểm đầu tuyệt đối). null nếu không tách chắc chắn được. */
function subpaths(d: string): { d: string; poly: P[] }[] | null {
  const segs = d.match(/[Mm][^Mm]*/g) ?? [];
  const bz = pathBeziers(d);
  if (segs.length < 2 || segs.length !== bz.length) return null;
  return segs.map((s, i) => {
    const m = /^([Mm])\s*(-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?)[\s,]*(-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?)\s*,?\s*([\s\S]*)$/i.exec(s)!;
    const rest = m[4];
    const [x, y] = bz[i].v[0].map((v) => +v.toFixed(4));
    return { d: `M${x} ${y}${rest && /^[-.\d]/.test(rest) ? (m[1] === "m" ? "l" : "L") : ""}${rest}`, poly: flatten(bz[i]) };
  });
}

export type Atom = { node: XNode; /** thứ tự phần tử gốc */ src: number };

/** Danh sách nguyên tử của một icon (phần tử con trực tiếp của <svg>, bỏ defs). */
export function atomsOf(kids: XNode[]): Atom[] {
  return kids.flatMap((n, src): Atom[] => {
    if (n.tag === "defs") return [];
    if (n.tag !== "path") return [{ node: n, src }];
    const subs = subpaths(attr(n, "d") ?? "");
    if (!subs) return [{ node: n, src }];
    const filled = (attr(n, "fill") ?? "") !== "none" && !/fill:none/.test(attr(n, "style") ?? "");
    const g = subs.map((_, i) => i);
    const find = (i: number): number => (g[i] === i ? i : (g[i] = find(g[i])));
    if (filled)
      for (let i = 0; i < subs.length; i++)
        for (let j = 0; j < subs.length; j++)
          if (i !== j && subs[i].poly.some((p) => inside(p, subs[j].poly))) g[find(i)] = find(j);
    const groups = new Map<number, string[]>();
    subs.forEach((s, i) => groups.set(find(i), [...(groups.get(find(i)) ?? []), s.d]));
    // Giữ thứ tự xuất hiện đầu tiên
    const order = [...new Set(subs.map((_, i) => find(i)))];
    if (order.length < 2) return [{ node: n, src }];
    return order.map((k) => ({ node: { ...n, attrs: n.attrs.map(([a, v]) => (a === "d" ? [a, groups.get(k)!.join("")] : [a, v]) as [string, string]) }, src }));
  });
}

/** Gắn data-part theo thứ tự nguyên tử (null: không gắn), ghép lại các mảng liền nhau cùng path gốc cùng bộ phận. */
export function tagAtoms(kids: XNode[], parts: (string | null)[]): XNode[] | null {
  const atoms = atomsOf(kids);
  if (atoms.length !== parts.length) return null;
  const out: XNode[] = kids.filter((n) => n.tag === "defs");
  let last: { src: number; part: string | null; node: XNode } | null = null;
  atoms.forEach((a, i) => {
    const part = parts[i];
    if (last && last.src === a.src && last.part === part && a.node.tag === "path") {
      const d = last.node.attrs.find(([k]) => k === "d")!;
      d[1] += attr(a.node, "d");
      return;
    }
    const attrs = a.node.attrs.filter(([k]) => k !== "data-part").map(([k, v]) => [k, v] as [string, string]);
    if (part) attrs.push(["data-part", part]);
    const node = { ...a.node, attrs };
    out.push(node);
    last = { src: a.src, part, node };
  });
  return out;
}
