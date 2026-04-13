// Promise Concurrency Limiter:
// You have 100 API URLs, but your server only allows 5 concurrent requests at a time.
// Write a function that processes them in a "sliding window" of 5.

const promiseConcurrency = async (fns, limiter) => {
  let currentIndex = 0
  const results = []

  const worker = async () => {
    while (currentIndex < fns.length) {
      let myIndex = currentIndex
      currentIndex++
      results[myIndex] = await fns[myIndex]()
    }
  }

  const activeWorkers = [];
  for (let i = 0; i < limiter; i++) {
    activeWorkers.push(worker())
  }

  await Promise.all(activeWorkers)

  return results
}