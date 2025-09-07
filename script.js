let passBox = document.getElementById("passBox");
let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let number = document.getElementById("number");
let symbol = document.getElementById("symbol");
let genBtn = document.getElementById("genBtn");

// slider value
sliderValue.textContent = inputSlider.value;

const value = () => {
  sliderValue.textContent = inputSlider.value;
};
inputSlider.addEventListener("input", value);

genBtn.addEventListener("click", () => {
  passBox.value = genratePassword();
});

// function to genrate password;

let upperChar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerChar = "abcdefghijklmnopqrstuvwxyz";
let allnumber = "0123456789";
let allSymbol = "~!@#$%^&*_-+";

const genratePassword = () => {
  let genPassword = " ";
  let allchar = "";

  allchar += lowercase.checked ? lowerChar : " ";
  allchar += uppercase.checked ? upperChar : " ";
  allchar += number.checked ? allnumber : " ";
  allchar += symbol.checked ? allSymbol : " ";

  let i=0;
  while(i<inputSlider.value){
      genPassword += allchar.charAt(Math.floor(Math.random()*allchar.length))
      i++;
  }
  return genPassword;
};
