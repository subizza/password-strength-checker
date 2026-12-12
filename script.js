
let password = document.getElementById("password");
let result = document.getElementById("result");
let fill = document.getElementById("fill");
let toggle = document.getElementById("toggle");
password.addEventListener("input", function() 
{
    let value = password.value;
    let upper = 0;
    let lower = 0;
    let number = 0;
    let special = 0;
    let i;
    for 
    (i = 0; i < value.length; i++)
     {
        let ch = value[i];
        if (ch >= 'A' && ch <= 'Z') {
            upper = 1;
        }
        else if (ch >= 'a' && ch <= 'z') {
            lower = 1;
        }
        else if (ch >= '0' && ch <= '9') {
            number = 1;
        }
        else {
            special = 1;
        }
    }
    if (value.length == 0) 
        {
        result.textContent = "Password Strength: None";
        fill.style.width = "0%";
        fill.style.backgroundColor = "lightgray";
    }
    else if (value.length < 6) 
        {
        result.textContent = "Password Strength: Weak";
        fill.style.width = "33%";
        fill.style.backgroundColor = "red";
    }
    else if (value.length >= 8 && upper && lower && number && special) {
        result.textContent = "Password Strength: Strong";
        fill.style.width = "100%";
        fill.style.backgroundColor = "green";
    }
    else {
        result.textContent = "Password Strength: Medium";
        fill.style.width = "66%";
        fill.style.backgroundColor = "orange";
    }

}
);
toggle.addEventListener("click", function() {

    if (password.type == "password") 
        {
        password.type = "text";
        toggle.textContent = "Hide";
    }
    else
     {
        password.type = "password";
        toggle.textContent = "Show";
    }
}
);
