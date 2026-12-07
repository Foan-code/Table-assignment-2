const form = document.getElementById(`signupForm`);
const nameInput = document.getElementById(`name`);
const emailInput = document.getElementById(`email`);
const passwordInput = document.getElementById(`password`);
const strengthBar = document.getElementById(`strengthBar`)
let timer;

form.addEventListener(`input`,(e) => {
    clearTimeout(timer);
    timer = setTimeout(() => checkField(e.target), 400);
})

function checkField(input) {
  const value = input.value.trim();
  const group = input.closest(`.input-group`);
  const errorText = group.querySelector(`.error-message`);
  let message = ``;

  if (input.id === `name` && value.length < 3) {
    message = `NAME MUST BE AT LEAST 3 CHARACTERS.`;
  }else if (input.id === `email` && !value.includes(`@`)) {
    message = `PLEASE ENTER A VALID EMAIL ADDRESS.`;
  } else if (input.id === 'password') {
    if (value.length === 0) {
      strengthBar.style.width = '0%';
    } else if (value.length < 6) {
      strengthBar.style.width = '33%';
      strengthBar.style.backgroundColor = '#f43f5e';
    } else if (value.length < 9) {
      strengthBar.style.width = '66%';
      strengthBar.style.backgroundColor = '#f59e0b'; 
    } else {
      strengthBar.style.width = '100%';
      strengthBar.style.backgroundColor = '#10b981'; 
    }
    if (value.length < 6) message = 'Password must be at least 6 characters.';
  }
group.classList.toggle(`error`, message !== ``);
group.classList.toggle(`success`, message === ``);
errorText.textContent = message;
return message === ``;  
}
form.addEventListener('submit', (e) => {
 e.preventDefault();

  const valid = checkField(nameInput) & checkField(emailInput) & checkField(passwordInput);

  if (valid) {
    document.getElementById('successRedirect').style.display = 'block';
    setTimeout(() => location.reload(), 2000); 
  }
});