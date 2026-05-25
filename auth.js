/* =========================================================
   ROLE BUTTON ACTIVE
========================================================= */

const roleButtons = document.querySelectorAll('.role-btn');

roleButtons.forEach(button => {

    button.addEventListener('click', () => {

        roleButtons.forEach(btn => {
            btn.classList.remove('active-role');
        });

        button.classList.add('active-role');

    });

});


/* =========================================================
   PASSWORD STRENGTH
========================================================= */

const passwordInput = document.querySelector('#password');
const strengthFill = document.querySelector('.strength-fill');
const strengthText = document.querySelector('.strength-text');

if(passwordInput){

    passwordInput.addEventListener('input', () => {

        const value = passwordInput.value;

        let strength = 0;

        if(value.length >= 8) strength++;
        if(/[A-Z]/.test(value)) strength++;
        if(/[0-9]/.test(value)) strength++;
        if(/[@$!%*?&]/.test(value)) strength++;

        if(strength === 1){

            strengthFill.style.width = '25%';
            strengthFill.style.background = '#ff4d4d';
            strengthText.innerText = 'Weak Password';

        }

        else if(strength === 2){

            strengthFill.style.width = '50%';
            strengthFill.style.background = '#f39c12';
            strengthText.innerText = 'Medium Password';

        }

        else if(strength === 3){

            strengthFill.style.width = '75%';
            strengthFill.style.background = '#3498db';
            strengthText.innerText = 'Strong Password';

        }

        else if(strength === 4){

            strengthFill.style.width = '100%';
            strengthFill.style.background = '#2ecc71';
            strengthText.innerText = 'Very Strong Password';

        }

        else{

            strengthFill.style.width = '0%';
            strengthText.innerText = '';

        }

    });

}


/* =========================================================
   FORM VALIDATION
========================================================= */

const authForm = document.querySelector('.auth-form');

if(authForm){

    authForm.addEventListener('submit', (e) => {

        e.preventDefault();

        const inputs = authForm.querySelectorAll('input');

        let valid = true;

        inputs.forEach(input => {

            if(input.value.trim() === ''){

                input.classList.add('error');
                valid = false;

            }

            else{

                input.classList.remove('error');
                input.classList.add('success');

            }

        });


        /* EMAIL VALIDATION */

        const email = authForm.querySelector('input[type="email"]');

        if(email){

            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

            if(!email.value.match(emailPattern)){

                email.classList.add('error');
                valid = false;

            }

        }


        /* TERMS CHECKBOX */

        const termsCheckbox = document.querySelector('#terms');

        if(termsCheckbox){

            if(!termsCheckbox.checked){

                alert('Please accept Terms & Conditions');
                valid = false;

            }

        }


        /* SUCCESS */

        if(valid){

            window.location.href = "index.html";

        }

    });

}