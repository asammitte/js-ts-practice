// Array.prototype.map() from scratch:
// Recreate the exact logic of .map()
// using a standard for loop and a callback function.

const arrayMap = (arr, fn) => {
  const retVal = [];

  for (let i = 0; i < arr.length; i++) {
    
    const transformedItem = fn(arr[i], i, arr);
    retVal.push(transformedItem);
    
  }

  return retVal;
}
