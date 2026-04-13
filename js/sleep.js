// sleep(ms):
// Build a function that pauses execution for X milliseconds without using a while loop,
// allowing you to await sleep(1000).

const sleep = async (ms) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(), ms)
  })
}
