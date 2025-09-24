import fs from "fs"

try {
  fs.writeFileSync("message.txt", "Hello World!", "utf8")
  console.log("'message.txt' fayliga muvaffaqiyatli yozildi.")
} catch (err) {
  console.error("Faylga yozishda xatolik yuz berdi:", err.message)
}
