import fs from "fs"
import path from "path"

function writeNumbersSync(filename) {
  let data = ""
  for (let i = 0; i < 100; i++) {
    let num = Math.floor(Math.random() * 1000)
    data += num + "\n"
  }
  fs.writeFileSync(filename, data, "utf8")
  console.log(" Sync:Sonlar faylga yozildi!")
}
const filename = "sonlar.txt"
writeNumbersSync(filename)

//Async
const filePath = "sonlar.txt"
let data = ""
for (let i = 0; i < 100; i++) {
  let num = Math.floor(Math.random() * 1000)
  data += num + "\n"
}

fs.writeFile(filePath, data, "utf8", (err) => {
  if (err) {
    console.error("Yozishda xatolik:", err)
    return
  }
  console.log("Async:Sonlar faylga yozildi")
})
