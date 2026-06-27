let btn = document.querySelector(".btn");
let email = document.querySelector("#email");
let username = document.querySelector("#username");
let pass = document.querySelector("#pass");
let pass_con = document.querySelector("#pass-con");
let form = document.querySelector("form")

form.addEventListener("submit", function (e) {

    let isFormValid = true;

    if (email.value === "" || username.value === "" || pass.value === "" || pass_con.value === "") {
        e.preventDefault();
        isFormValid = false;
        alert("Fill the all fields of the form");

    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let usernamePattern = /^[a-zA-Z0-9_-]{3,16}$/;
   

    if (!emailPattern.test(email.value)) {
        e.preventDefault();
        isFormValid = false;
        alert("This Email is not valid");
    }

    if (!usernamePattern.test(username.value)) {
        e.preventDefault();
        isFormValid = false;
        alert("This username is not valid");
    }

    if (pass.value !== pass_con.value) {
        e.preventDefault();
        isFormValid = false;
        alert("the pass is not match retype your pass");
    } 

    if (!isFormValid) {
        e.preventDefault();
    } else {
        alert("Form submitted successfully!");
        email.value = "";
        username.value = "";
        pass.value = "";
        pass_con.value = "";
    }

});