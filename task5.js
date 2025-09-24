import fs from "fs"
import path from "path"

const currentDir = process.cwd()
console.log("Joriy ishchi katalog:", currentDir)

const relativePath = path.join("docs", "readme.md")
console.log("Nisbiy yo'l:", relativePath)

const absolutePath = path.join(currentDir, relativePath)

// Async
fs.access("docs", (err) => {
  if (err) {
    fs.mkdir("docs", (err) => {
      if (err) console.error(err)
      createReadmeAsync()
    })
  } else {
    createReadmeAsync()
  }
})

function createReadmeAsync() {
  fs.writeFile(absolutePath, "Async: yozildi\n", (err) => {
    if (err)  console.error(err)
    console.log("Async :readme.md yaratildi")
  })
}

// Sync
try {
  if (!fs.existsSync("docs")) {
    fs.mkdirSync("docs")
  }
  fs.writeFileSync(absolutePath.replace("async", "sync"), "Sync: yozildi\n", "utf8")
  console.log("Sync: readme.md yaratildi")
} catch (err) {
  console.error(err)
}
