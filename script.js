// index
const accountBtn = document.getElementById('account-btn');
const body = document.querySelector('body');
const baseContainer = document.querySelector('.base-container');

function openAuthForm(type) {
    const existingForm = document.querySelector('.account-form');
    if (existingForm) {
        existingForm.remove();
    }

    const formOverlay = document.createElement('div');
    formOverlay.classList.add('account-form');

    if (body.classList.contains('dark')) {
        formOverlay.classList.add('dark');
    }

    if (type === 'login') {
        formOverlay.innerHTML = `
            <form action="submit">
                <span id="form-header">
                    <h1>Create Your Account</h1>
                    <button type="button" id="cancle">X</button>
                </span>
                <label>Name&nbsp;&nbsp;&nbsp;&nbsp;<input type="text" placeholder="FirstName LastName"></label>
                <label>Email&nbsp;&nbsp;&nbsp;&nbsp;<input type="text" placeholder="abc.gmail.com"></label>
                <label>Password&nbsp;&nbsp;&nbsp;&nbsp;<input type="password" placeholder="Atleast 8 characters"></label>
                <button id="create-btn" type="submit">Create</button>
                <span id='switch-to-signin' style="cursor:pointer; text-decoration:underline;">Sign In</span>
            </form>
        `;
    } else {
        formOverlay.innerHTML = `
            <form action="submit">
                <span id="form-header">
                    <h1>Get Into Your Account</h1>
                    <button type="button" id="cancle">X</button>
                </span>
                <label>Email&nbsp;&nbsp;&nbsp;&nbsp;<input type="text" placeholder="abc.gmail.com"></label>
                <label>Password&nbsp;&nbsp;&nbsp;&nbsp;<input type="password" placeholder="Atleast 8 characters"></label>
                <button id="enter-btn" type="submit">Sign In</button>
                <span id='switch-to-login' style="cursor:pointer; text-decoration:underline;">Log In</span>
            </form>
        `;
    }

    formOverlay.style.display = 'flex';
    baseContainer.style.filter = 'blur(5px)';
    body.appendChild(formOverlay);

    document.querySelector('#cancle').addEventListener('click', () => {
        formOverlay.remove();
        baseContainer.style.filter = 'none';
    });

    const actualForm = formOverlay.querySelector('form');
    actualForm.addEventListener('submit', (e) => {
        e.preventDefault();
        baseContainer.style.filter = 'none';
        formOverlay.remove();
        window.location.href = 'todo_space.html';
    });

    const toSignIn = formOverlay.querySelector('#switch-to-signin');
    if (toSignIn) {
        toSignIn.addEventListener('click', () => openAuthForm('signin'));
    }

    const toLogIn = formOverlay.querySelector('#switch-to-login');
    if (toLogIn) {
        toLogIn.addEventListener('click', () => openAuthForm('login'));
    }
}

accountBtn.addEventListener('click', () => openAuthForm('login'));
document.getElementById('account-nav').addEventListener('click', () => openAuthForm('login'));

const savedMode = localStorage.getItem('mode') || 'light';
let mode = savedMode;

if (savedMode === 'dark') {
    body.classList.add('dark');
    accountBtn.classList.add('dark');
}

document.getElementById('theme-btn').addEventListener('click', () => {
    body.classList.toggle('dark');
    accountBtn.classList.toggle('dark');
    mode = body.classList.contains('dark') ? 'dark' : 'light';
    
    localStorage.setItem('mode', mode);

    const activeForm = document.querySelector('.account-form');
    if (activeForm) {
        activeForm.classList.toggle('dark');
    }
});