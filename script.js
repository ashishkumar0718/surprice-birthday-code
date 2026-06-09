function loginUser() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    if (username === "") {
        alert("Please enter your name.");
        return;
    }

    if (password === "ASHISHYADAV") {

        localStorage.setItem("birthdayName", username);

        window.location.href = "birthday.html";

    } else {

        alert("Incorrect Password!");

    }
}