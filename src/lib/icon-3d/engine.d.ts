export type Engine3d = {
  load(id: number, style: "clay" | "arm"): void;
  turn(yaw: number, tilt: number): void;
  ease(t: number): void;
  size(px: number): void;
  render(): void;
  shoot(px: number): Promise<Blob>;
  dispose(): void;
};
/** `fine` nhỏ hơn 1 là lưới mịn hơn (0.5 khi chụp ảnh), dựng lâu hơn. */
export function createEngine(canvas: HTMLCanvasElement, options?: { fine?: number }): Engine3d;
