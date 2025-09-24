import fs from "fs"

const currentDir = process.cwd()

fs.readdir(currentDir, (err, files) => {
  if (err) {
    console.error("Katalogni o'qishda xatolik yuz berdi:", err.message)
  } else {
    console.log(`${currentDir} katalogidagi fayllar:`)
    files.forEach(file => {
      console.log(file)
    })
  }
})
