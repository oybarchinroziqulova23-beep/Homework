import fs from "fs"
import path from "path"

const source = path.join(process.cwd(), "wrongFilename.txt")
const target = path.join(process.cwd(), "properFilename.md")
fs.mkdirSync(source)
try {
  if (!fs.existsSync(source)) {
    throw new Error("'wrongFilename.txt' topilmadi")
  }

  if (fs.existsSync(target)) {
    throw new Error("FS operation failed")
  }

  fs.renameSync(source, target)
  console.log("'wrongFilename.txt' muvaffaqiyatli 'properFilename.md' ga o'zgartirildi.")
} catch (err) {
  console.error(err.message)
}
