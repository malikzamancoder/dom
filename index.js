let studentsname = ["Abdullah", "Ali", "Ahmed", "Talha", "Talal"];
studentsname.map((studentsname) => {
  console.log(studentsname);
});
//Dom
document.writeln("Hi I'm Zaman");

const resultRef = document.getElementById("result");
resultRef.innerText = "Today Lahore Weather is 40 degrees";

const chasisRef = document.getElementById("chasis");
console.log(chasisRef.innerText);

function sayGreet() {
  alert("i am working ");
}

function changename() {
  const nameRef = document.getElementById("name");
  console.log((nameRef.innerText = "Zeeshan ali"));
}