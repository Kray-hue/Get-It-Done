// totdo_space
const body = document.querySelector('body');
const savedMode = localStorage.getItem('mode') || 'light';
let mode = savedMode;

if (savedMode === 'dark') {
    body.classList.add('dark');
    document.getElementById('input-area').classList.add('dark');
    document.getElementById('due-date-time-btn').classList.add('dark');
    document.getElementById('add-btn').classList.add('dark');
}

document.getElementById('theme-btn').addEventListener('click', () => {
    body.classList.toggle('dark');
    document.getElementById('input-area').classList.toggle('dark');
    document.getElementById('due-date-time-input').classList.toggle('dark');
    document.getElementById('add-btn').classList.toggle('dark');
    mode = body.classList.contains('dark') ? 'dark' : 'light';
    
    localStorage.setItem('mode', mode);
});

const dynamic = document.getElementById('dynamic');
const arrayOfTittle = [...'et It Done.'];
let i = 0;
setInterval(() => {
    if(i < arrayOfTittle.length){
        dynamic.innerHTML += arrayOfTittle[i];
        i++;
    }else{
        dynamic.innerHTML = '';
        i = 0;
    }
}, 300);

const list = JSON.parse(localStorage.getItem('todoList')) || [];

const addbtn = document.getElementById('add-btn');
const jobList = document.getElementById('job-list');
const textInput = document.getElementById('input-area');
const dateInput = document.getElementById('due-date-time-input');

function showList(){
    if (!jobList) return; 
    jobList.innerHTML = '';

    if(list.length === 0){
        jobList.innerHTML = '<p>You are all caught up!</p>';
        return;
    }

    for(let i = 0; i < list.length; i++){
        jobList.innerHTML += `
            <div class="job-item">
                <span>Task: ${list[i].name}</span> | 
                <span>Date: ${list[i].date}</span> | 
                <span>Time: ${list[i].time}</span> | 
                <span><button id='deletebtn' onclick="deleteItem(${i})">Delete</button></span>
            </div>`;
    }
}

window.deleteItem = function(i) {
    list.splice(i, 1);
    
    localStorage.setItem('todoList', JSON.stringify(list));
    
    showList();
};

if (addbtn && textInput && dateInput) {
    addbtn.addEventListener('click', () => {
        const name = textInput.value;
        const dateTime = dateInput.value;
        
        if (name === "" || dateTime === "") {
            alert('Please fill all the fields');
            return;
        }

        const [date, time] = dateTime.split('T');
        list.push({name, date, time});

        localStorage.setItem('todoList', JSON.stringify(list));

        textInput.value = '';
        dateInput.value = '';

        showList();
    });
}

showList();
