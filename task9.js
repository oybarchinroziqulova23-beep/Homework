import fs from "fs"

fs.appendFile("message.txt", " This is appended content.", "utf8", (err) => {
  if (err) {
    console.error("Faylga qo'shimcha yozishda xatolik yuz berdi:", err.message)
  } else {
    console.log("'message.txt' fayliga qo'shimcha yozildi.")
  }
})
