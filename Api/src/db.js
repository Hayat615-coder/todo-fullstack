import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";

export async function load() {
  const data = await readFile(file, "utf8");
  db = JSON.parse(data);
  return db;
}

let queue = Promise.resolve();
export function save() {
  const write = async () => {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file + ".tmp", JSON.stringify(db, null, 2));
    await rename(file + ".tmp", file);
  };
  queue = queue.then(write, write);
  return queue;
}
const file = process.env.DATA_FILE;
export let db;
