import fs from "fs"
import path from "path"

const dirAsync = "my_nodejs_files_async"
const fileAsync = "hello_world.txt"
const filePathAsync = path.join(dirAsync, fileAsync)

const dirSync = "my_nodejs_files_sync"
const fileSync = "hello_world.txt"
const filePathSync = path.join(dirSync, fileSync)

// Async
fs.mkdir(dirAsync, { recursive: true }, (err) => {
  if (err) return console.error(err)

  fs.writeFile(filePathAsync, "Hello world!\n", (err) => {
    if (err) return console.error(err)

    fs.readFile(filePathAsync, "utf8", (err, data) => {
      if (err) return console.error(err)
      console.log("Async:Fayl o'qildi:")
      console.log(data)

      const now = new Date().toLocaleString()
      fs.appendFile(filePathAsync, now + "\n", (err) => {
        if (err) return console.error(err)
      })
    })
  })
})

// Sync
try {
  if (!fs.existsSync(dirSync)) {
    fs.mkdirSync(dirSync)
  }

  fs.writeFileSync(filePathSync, "Hello world!\n", "utf8")
  const data = fs.readFileSync(filePathSync, "utf8")
  console.log("Sync:Fayl o'qildi:")
  console.log(data)

  const now = new Date().toLocaleString()
  fs.appendFileSync(filePathSync, now + "\n")
} catch (err) {
  console.error(err)
}
