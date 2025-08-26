document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();


    let valid = true;

    document.querySelectorAll('.error').forEach(el => el.textContent = "");

    const fullName = document.getElementById('fullname').value.trim();
    if (fullName.length < 2) {
        document.getElementById('fullNameError').textContent = "Full name must  be atleast two characters";
        valid = false;
    }

    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = "Please enter a valid email adress";
        valid = false;
    }

    const phone = document.getElementById('phone').value.trim();
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    if (phone && !phoneRegex.test(phone)) {
        document.getElementById('phoneError').textContent = "Please enter a valid number";
        valid = false; 
    }

    if (valid) {
        alert("Form submited successfully");
    }
});