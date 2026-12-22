// Soát chính tả tên icon và tag: từ không có trong từ điển (gói word-list) và không nằm trong data/spelling-ok.json.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const dir = path.dirname(createRequire(import.meta.url).resolve("word-list"));
const dictionary = new Set(readFileSync(path.join(dir, "words.txt"), "utf8").split("\n"));
const allowed = new Set(JSON.parse(readFileSync(path.join(ROOT, "data/spelling-ok.json"), "utf8")) as string[]);

/** Từ 3 chữ cái trở lên trong text mà không nhận ra. */
export const unknownWords = (text: string) => text.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2 && !dictionary.has(w) && !allowed.has(w));

/** Từ đúng gần nhất (lệch một chữ cái), ưu tiên từ đang dùng trong bộ icon. */
export const suggestWord = (word: string, used: Iterable<string>) => {
  const near = new Set<string>();
  for (let i = 0; i <= word.length; i++) {
    near.add(word.slice(0, i) + word.slice(i + 1));
    for (const c of "abcdefghijklmnopqrstuvwxyz") near.add(word.slice(0, i) + c + word.slice(i)).add(word.slice(0, i) + c + word.slice(i + 1));
  }
  near.delete(word);
  for (const w of used) if (near.has(w)) return w;
  return [...near].find((w) => dictionary.has(w));
};
