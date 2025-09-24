import fs from "fs"

const filePath = process.argv[2]

if (!filePath) {
  console.log("Fayl nomini kiriting")
  process.exit(1)
}

fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    console.error(`${filePath} faylini o'qib bo'lmadi,bir qarangchi faly bormi o'zi...`)
  } else {
    console.log(`${filePath} fayl ichida shuncha narsa bor ekan:\n`)
    console.log(data)
  }
})
