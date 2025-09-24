import fs from "fs"
import path from "path"

const sourceDir = path.join(process.cwd(), "files")
const targetDir = path.join(process.cwd(), "files_copy")

fs.mkdirSync(targetDir)
try {
  if (!fs.existsSync(sourceDir)) {
    throw new Error("'files' papkasi topilmadi")
  }

  if (fs.existsSync(targetDir)) {
    throw new Error("FS operation failed")
  }
  fs.cpSync(sourceDir, targetDir, { recursive: true })

  console.log("'files' papkasi 'files_copy' ga muvaffaqiyatli nusxalandi.")
} catch (err) {
  console.error(err.message)
}
console.log("KOd tugadi")
