// Array.prototype.reduce()
// from scratch: The most complex array method.
// Write the accumulator logic that boils an array down to a single value.

const arrayReduce = (arr, fn, initialValue) => {
  let accumulator = initialValue;

  for (let i = 0; i < arr.length; i++) {
    accumulator = fn(accumulator, arr[i], i, arr);
  }

  return accumulator;
}
