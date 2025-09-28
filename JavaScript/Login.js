// Sidebar
function showSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'flex';
}

function hideSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.display = 'none';
}

// Register validation
function validate() {
    let input_email = document.getElementById("email");
    let input_pw = document.getElementById("pw");

    if ( input_email.value.trim() === "" || input_pw.value.trim() === "") {
        alert("Please fill all fields");
        return false;
    } else if (!input_email.value.endsWith("@gmail.com")) {
        alert("Email must end with @gmail.com");
        return false;
    }
    alert("Logged in!");
    return true;
}