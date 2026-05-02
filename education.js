function toggleMenu() {
    document.getElementById("nav").classList.toggle("show");
}

// Modal control
function openLogin() {
    document.getElementById("loginModal").style.display = "block";
}

function openRegister() {
    document.getElementById("registerModal").style.display = "block";
}

function closeModal() {
    document.getElementById("loginModal").style.display = "none";
    document.getElementById("registerModal").style.display = "none";
}

// Fake auth
function login() {
    alert("Login Successful!");
    closeModal();
}

function register() {
    alert("Registration Successful!");
    closeModal();
}

// Form validation
function submitForm() {
    let name = document.getElementById("name").value;

    if (name.trim() === "") {
        alert("Please enter your name");
        return false;
    }

    alert("Message sent successfully!");
    return false;
}