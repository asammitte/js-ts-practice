// Promise.all() from scratch

const promiseAll = (arr) => {
  return new Promise((resolve, reject) => {
    const retVal = []
    let completedCount = 0

    for (let i = 0; i < arr.length; i++) {
      Promise
        .resolve(arr[i])
        .then(res => {
          completedCount++
          retVal[i] = res
          if (completedCount === arr.length) resolve(retVal)
        })
        .catch(err => {
          completedCount++
          retVla[i] = err
          if (completedCount === arr.length) reject(retVal)
        })
    }
  })
}
