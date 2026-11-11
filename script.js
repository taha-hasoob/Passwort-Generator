const passwortEingabe = document.querySelector("#Genaratet-Paswort");
const rangeSlider = document.querySelector("input[type=range]");
const checkbox = document.querySelectorAll("input[type=checkbox]");
const genarierenbtn = document.querySelector(".button1");
const kopierenbtn = document.querySelector(".button2");
const idlengthval = document.getElementById('12');

genarierenbtn.addEventListener("click", () => {
    const length = rangeSlider.value;
    const Großbuchstaben = checkbox[0].checked;
    const Kleinbuchstaben = checkbox[1].checked;
    const  Zahlen = checkbox[2].checked;
    const Sonderzeichen = checkbox[3].checked;

    const uppercaseAlphabet = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];   
    const lowercaseAlphabet = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];   
    const numbers = ["0","1","2","3","4","5","6","7","8","9"];   
    const specialCharacters = ["!","@","#","$","%","^","&","*","(",")","-","_","=","+","[","]","{","}","|",";","'",":",",",".","<",">","?","/","~","`"];   

    let userPassword = "";

    if (Großbuchstaben) {
      userPassword += uppercaseAlphabet.join("");
    }

     if (Zahlen) {
      userPassword += numbers.join("");
    }

        if (Kleinbuchstaben) {
      userPassword += lowercaseAlphabet.join("");
    }

        if (Sonderzeichen) {
      userPassword += specialCharacters.join("");
    }
        let finalPassword = "";
    for (let i = 0 ; i < length; i++) {
        finalPassword += userPassword[Math.floor(Math.random() * userPassword.length)];
    }

    passwortEingabe.value = finalPassword.slice(0,length);

});

kopierenbtn.addEventListener("click", () => {
    navigator.clipboard.writeText(passwortEingabe.value);
});

rangeSlider.addEventListener("input", () => {

    idlengthval.textContent = rangeSlider.value;

});
