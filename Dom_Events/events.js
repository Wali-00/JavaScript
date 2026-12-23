console.log("external file");

// option 2 for handle event
function makeYellow() {
  document.body.style.backgroundColor = "yellow";
}
function makeRed() {
  document.body.style.backgroundColor = "red";
}

//option 3: get element by id and onclick

const btnMakeblue = document.getElementById("btn-make-blue");
//    console.log(btnMakeblue);
btnMakeblue.onclick = function makeBlue() {
  document.body.style.backgroundColor = "blue";
};

// option 3 different version
const blue = document.getElementById("btn-make-purple");
blue.onclick = makePurple;
function makePurple() {
  document.body.style.backgroundColor = "purple";
}