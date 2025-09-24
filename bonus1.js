import fs from "fs"
import path from "path"

const fileDir = path.join(process.cwd(), "files")
const filePath = path.join(fileDir, "fresh.txt")

try {
  if (!fs.existsSync(fileDir)) {
    fs.mkdirSync(fileDir)
  }

  if (fs.existsSync(filePath)) {
    throw new Error("FS operation failed")
  }

  fs.writeFileSync(filePath, "I am fresh and young", "utf8")
  console.log("'fresh.txt' fayli muvaffaqiyatli yaratildi.")
} catch (err) {
  console.error(err.message)
}
