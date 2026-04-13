// throttle(fn, interval):
// Similar to debounce, but instead of waiting for the user to stop,
// it forces the function to only execute exactly once every interval milliseconds
// (crucial for scroll events).

const throttle = (fn, interval) => {
  let isCooldown = false

  return async function(...args) {
    if (isCooldown) return
    
    fn(...args)

    isCooldown = true

    setTimeout(() => {
      isCooldown = false
    }, interval)
  }
}
