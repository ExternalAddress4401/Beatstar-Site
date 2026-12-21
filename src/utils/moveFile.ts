import { promises as fs } from "fs";

export async function moveFile(source: string, dest: string) {
  try {
    await fs.rename(source, dest);
  } catch (e) {
    if (e.code !== "EXDEV") {
      throw e;
    }
    await fs.copyFile(source, dest);
    await fs.unlink(source);
  }
}
