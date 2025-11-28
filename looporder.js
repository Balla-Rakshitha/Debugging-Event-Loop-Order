console.log("Begin");  // Synchronous

setTimeout(() => {
  console.log("Timeout Task");  // Macro-task
}, 0);

Promise.resolve().then(() => {
  console.log("Promise Task");  // Micro-task
});

console.log("End");  // Synchronous


