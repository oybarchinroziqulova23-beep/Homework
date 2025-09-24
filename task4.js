import os from "os"

// Async
function getSystemInfoAsync(callback) {
  setImmediate(() => {
    const hostname = os.hostname()
    const username = os.userInfo().username
    callback(null, { hostname, username })
  })
}

getSystemInfoAsync((err, info) => {
  if (err) {
    console.error(err)
    return
  }
  console.log("Async Hostname:", info.hostname, ", Username:", info.username)
})

// Sync
try {
  const hostname = os.hostname()
  const username = os.userInfo().username
  console.log("Sync Hostname:", hostname, ", Username:", username)
} catch (err) {
  console.error(err)
}
