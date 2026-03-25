// const div = document.querySelector("div");
const div = document.querySelector("div");
let time = new Date();
setInterval(() => {
  //   const div = document.querySelector("div");
  let time = new Date();
  div.textContent = time.toLocaleTimeString();
}, 1000);
// console.log(time.toTimeString());
