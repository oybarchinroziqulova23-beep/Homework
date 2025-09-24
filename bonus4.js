import fs from "fs"
import path from "path"

const filePath = path.join(process.cwd(), "fileToRemove.txt")
fs.mkdirSync(filePath)
try {
  if (!fs.existsSync(filePath)) {
    throw new Error("FS operation failed")
  }

  fs.unlinkSync(filePath)
  console.log("'fileToRemove.txt' muvaffaqiyatli o'chirildi.")
} catch (err) {
  console.error(err.message)
}
