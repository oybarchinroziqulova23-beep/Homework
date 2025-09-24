import fs from "fs"
import EventEmitter from "events"
import readline from "readline"

const emitter = new EventEmitter()
//Async
emitter.on("dataReceived", (data) => {
  console.log("Async : Ma'lumot qabul qilindi", data)
})

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

rl.on("line", (input) => {
  emitter.emit("dataReceived", input)
})


// Sync
// emitter.on("dataReceivedSync", (data) => {
//   fs.writeFileSync("output.txt", "Sync: " + data + "\n", { flag: "a" })
//   console.log("Sync: Ma'lumot faylga yozildi", data)
// })

// const testData = "Sync da test"
// emitter.emit("dataReceivedSync", testData)


