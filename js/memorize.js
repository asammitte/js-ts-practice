// memoize(fn):
// Write a function wrapper that remembers the results of heavy calculations.
// If you pass the exact same arguments again, it instantly returns the cached
// result from memory instead of recalculating.

const memorize = (fn) => {
  const cache = Object.creste(null)
  
  return function(...args) {
    const key = JSON.stringify(args)

    if (key in cache) return cache[key]

    cache[key] = fn(...args)

    return cache[key]
  }
}
