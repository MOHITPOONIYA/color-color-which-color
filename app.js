let btn = document.querySelector("button");
btn.addEventListener("click",fun);
function fun () {
  let num1 = (Math.floor(Math.random()*255)+1) ;
  let num2 = (Math.floor(Math.random()*255)+1) ;
  let num3 = (Math.floor(Math.random()*255)+1) ;
  let d = document.querySelector(".para");
  let heading= document.querySelector("h3");
  heading.innerText=`rgb(${num1},${num2},${num3})`;
  d.style.backgroundColor=`rgb(${num1},${num2},${num3})`;
  // console.log(heading.innnertext);
}

// let btn = document.querySelector("button");

// btn.addEventListener("click", fun);

// function fun () {
//   let num1 = Math.floor(Math.random() * 255) + 1;
//   let num2 = Math.floor(Math.random() * 255) + 1;
//   let num3 = Math.floor(Math.random() * 255) + 1;

//   let d = document.querySelector(".para");
//   let heading = document.querySelector("h3");

//   heading.innerText = `rgb(${num1}, ${num2}, ${num3})`;
//   d.style.backgroundColor = `rgb(${num1}, ${num2}, ${num3})`;
// }



