const nameError = document.getElementById("name-error");
const phoneError = document.getElementById("phone-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const submitError = document.getElementById("submit-error");

function validateName(){
    const name = document.getElementById("contact-name").value;

    if(name.length == 0){
        nameError.innerHTML = "Name is required";
        return false;
    }
    if(!name.match(/^[A-Za-z]+ [A-Za-z]+$/)){
        nameError.innerHTML = "Write full name";
        return false;
    }
    nameError.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;
}

function validatePhone(){
    const phone = document.getElementById("contact-phone").value;
    
    if(phone.length == 0){
        phoneError.innerHTML = "Phone no. is required";
        return false;
    }
    if(phone.length !=10){
        phoneError.innerHTML = "Phone no. should be 10 digits";
        return false;
    }
    if(!phone.match(/^[0-9]{10}$/)){
        phoneError.innerHTML = "Phone no. invalid";
        return false;
    }
    phoneError.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;
}

function validateEmail(){
    const email = document.getElementById("contact-email").value;

    if(email.length ==0){
        emailError.innerHTML = "Email is required";
        return false;
    }
    if(!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)){
        emailError.innerHTML = "Email invalid";
        return false;
    }
    emailError.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;
}

function validateMessage(){
    const message =  document.getElementById("contact-message").value;

    const required = 30;
    const left = required - message.length;

    if(left>0){
        messageError.innerHTML = left + ' more characters required';
        return false;
    }
    messageError.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;
}

function validateForm(){
    if(!validateName() || !validatePhone() || !validateEmail() || !validateMessage()){
        submitError.innerHTML = "Please fix errors before submit";
        return false;
    }


    //save to local storage
    const formData = {
    name: document.getElementById("contact-name").value,
    phone: document.getElementById("contact-phone").value,
    email: document.getElementById("contact-email").value,
    message: document.getElementById("contact-message").value,
};

localStorage.setItem("contactForm",JSON.stringify(formData));
// local storage only saves string and here we have object so convert it into string

    submitError.innerHTML = "Saved successfully";
    document.getElementById("contact-form").reset();
    return false;
}
window.onload = function(){
    const savedData = localStorage.getItem("contactForm");

    if(savedData){
        const data = JSON.parse(savedData);

        document.getElementById("contact-name").value = data.name;
        document.getElementById("contact-phone").value = data.phone;
        document.getElementById("contact-email").value = data.email;
        document.getElementById("contact-message").value = data.message;
      }
}

