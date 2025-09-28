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
    let input_name = document.getElementById("name");
    let input_surname = document.getElementById("surname");
    let input_email = document.getElementById("email");
    let input_num = document.getElementById("num");
    let input_pw = document.getElementById("pw");
    let input_cpw = document.getElementById("cpw");
    let input_agree = document.getElementById("agree");

    if (input_name.value.trim() === "" || input_surname.value.trim() === "" || 
        input_email.value.trim() === "" || input_num.value.trim() === "" || 
        input_pw.value.trim() === "" || input_cpw.value.trim() === "") {
        alert("Please fill all fields");
        return false;
    } else if (input_name.value.length < 5) {
        alert("First name must be more than 4 letters");
        return false;
    } else if (input_surname.value.length < 5) {
        alert("Last name must be more than 4 letters");
        return false;
    } else if (!input_email.value.endsWith("@gmail.com")) {
        alert("Email must end with @gmail.com");
        return false;
    } else if (!isAlphaNum(input_pw.value)) {
        alert("Password must be alphanumeric");
        return false;
    } else if (input_pw.value !== input_cpw.value) {
        alert("Re-type the correct password");
        return false;
    } else if (!input_agree.checked) {
        alert("Please agree to terms and conditions");
        return false;
    }

    alert("Registration successful!");
    return true;
}

// Helper function to check if string is alphanumeric
function isAlphaNum(element){
    for(let i = 0; i<element.length; i++){
        if(element[i] >= 'a' && element[i]<='z'){
            continue
        }else if(element[i] >= 'A' && element[i]<='Z'){
            continue
        }else if(element[i] >= '0' && element[i]<='9'){
            continue
        }else{
            return false
        }
    }
    return true
}