/*
- Signup
- Login
- Welcome Page
- Logout Button
*/

var users = [];
var loggedInUser = {};

// Go by default to welcome page if there's loggedInUser
if (!window.location.pathname.includes("welcome.html") && localStorage.getItem("loggedInUser")) {
    window.location.href = "welcome.html";
}

// To prevent access welcome page without loggedInUser
if (!localStorage.getItem("loggedInUser") && window.location.pathname.includes("welcome.html")) {
     window.location.href = "index.html";
}

function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}

// Note: [] is a truthy value.
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function findUser(storedUsers, user) {
    return storedUsers.find(u => u.email === user.email && u.password === user.password);
}

function findUserByEmail(storedUsers, user) {
    return storedUsers.find(u => u.email === user.email);
}

var signupForm = document.getElementById("signupForm");
if (signupForm) // That means if we can acsess this element  
{
    signupForm.addEventListener("submit", function (e) {
        var user = {
            Name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            password: document.getElementById("password").value.trim()
        }

        e.preventDefault();
        var signupStatus = document.getElementById("signupStatus");

        if (user.Name.length < 3) {
            signupStatus.classList.add("text-danger", "d-block", "text-center");
            signupStatus.innerHTML = "Name must be greater than 3 characters!";
            return;
        }

        var passRegex = /^(?=.*[0-9])(?=.*[A-Za-z])(?=.*[^A-Za-z0-9]).{4,}$/;
        if (!passRegex.test(user.password)) {
            signupStatus.classList.add("text-danger", "d-block", "text-center");
            signupStatus.innerHTML = "Password must be at least 4 characters and include at least 1 letter, 1 number and 1 special character.";
            return;
        }

        users = getUsers();
        if (!findUserByEmail(users, user)) {
            users.push(user);
            saveUsers();
            signupStatus.classList.remove("text-danger");
            signupStatus.classList.add("text-success", "d-block", "text-center");
            signupStatus.innerHTML = "Sign up success!";
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);
        }
        else {
            signupStatus.classList.add("text-danger", "d-block", "text-center");
            signupStatus.innerHTML = "This email is already exist!";
        }
    });
}

var loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var user = {
            email: document.getElementById("loginEmail").value.trim(),
            password: document.getElementById("loginPassword").value.trim()
        }

        var loginStatus = document.getElementById("loginStatus");
        var existedUsers = getUsers();
        loggedInUser = findUser(existedUsers, user);
        if (loggedInUser) {
            loginStatus.classList.remove("text-danger");
            loginStatus.classList.add("text-success", "d-block", "text-center");
            loginStatus.innerHTML = "Login success!";
            localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
            setTimeout(() => {
                window.location.href = "welcome.html";
            }, 1000);
        }
        else {
            loginStatus.classList.add("text-danger", "d-block", "text-center");
            loginStatus.innerHTML = "Login fail!";
        }
    });
}

var welcomeMessage = document.getElementById("welcomeMessage");
if (welcomeMessage) {
    loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
        welcomeMessage.innerHTML = `Welcome, ${loggedInUser.Name}! 🩵`;
    }
    // Logout Button
    var logoutBtn = document.getElementById("logoutBtn");
    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("loggedInUser");
        window.location.href = "index.html";
    });
}
