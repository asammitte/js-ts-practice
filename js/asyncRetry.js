// Async Retry:
// Write a wrapper function that attempts to fetch() data.
// If it fails, it waits a delay and tries again, up to a maximum of N attempts
// before finally throwing an error.

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const asyncRetry = async (fn, tries, delay) => {
  try {
      
    return await fn();
    
  } catch (err) {
      
    if (tries <= 1) {
        throw err;
    }
    
    await sleep(delay);
    
    return await asyncRetry(fn, tries - 1, delay);
  }
}
