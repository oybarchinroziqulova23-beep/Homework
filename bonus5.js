import fs from "fs"
import path from "path"

const dirPath = path.join(process.cwd(), "files")

try {
  if (!fs.existsSync(dirPath)) {
    throw new Error("FS operation failed")
  }

  const files = fs.readdirSync(dirPath)

  if (files.length === 0) {
    console.log("'files' papkasi bo'sh.")
  } else {
    console.log("'files' papkasidagi fayllar:")
    files.forEach(file => console.log(file))
  }
} catch (err) {
  console.error(err.message)
}
