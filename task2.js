import fs from "fs"
import path from "path"
function readNumbersSync(filename) {
  const nums = fs.readFileSync(filename, "utf8")
  return nums.trim().split("\n").map(Number)
}

const filename = "sonlar.txt"
const res = readNumbersSync(filename)
console.log(" Sync:Fayldan o'qilgan sonlar:", res)

//Async
const filePath = "sonlar.txt"
fs.readFile(filePath, "utf8", (err, content) => {
    if (err) {
      console.error("Async: O'qishda xatolik:", err)
      return
    }

    let numbers = content.trim().split("\n").map(Number)
    console.log("Async:Fayldan o'qildi:", numbers)
})