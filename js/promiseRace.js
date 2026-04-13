// Promise.race() from scratch:
// Take an array of promises and return the result of the very first one that finishes,
// ignoring the rest.

const promiseRace = (arr) => {
  return new Promise((resolve, reject) => {
    for (let i =0; i< arr.length; i++) {
      Promise
        .resolve(arr[i])
        .then(res => resolve(res))
        .catch(err => reject(err))
    }
  })
}
