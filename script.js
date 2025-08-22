// document.addEventListener('DOMContentLoaded',()=>{ //once the dom is loaded or ready then furthur code execution can occurs...

// const todoinput=  document.getElementById("todo-input");
// const addtaskbtn = document.getElementById("todo-list-button");
// const todolist= document.getElementById("todo-list");


// let tasks= JSON.parse(localStorage.getItem("tasks")) || [] ;  //grabing element from local storage or(||)  suppose if the string was empty
// tasks.forEach(tasks => rendertask(tasks))


// addtaskbtn.addEventListener("click", () =>{
//    const tasktext= todoinput.value.trim()//trim s agar koi extra space hoga to delete ho jayega 
//    if (tasktext=="")
//     return;
// const newtask={
//     id: Date.now(),
//     text: tasktext,
//     completed:false,
// }

// tasks.push(newtask);
// savetask();//by this task is going into local storage
// todoinput.value="";//it clears the input
// console.log(tasks);


// })

// function rendertask(tasks){    //grabing element from local storage
//     const li=document.createElement("li");
//    li.setAttribute("data-id",tasks.id)
//     if(tasks.completed) li.classList.add("completed")
//     li.innerHTML=`
//     <span> ${tasks.text}</span>
//     <button>delete</delete>
//     `;
//     li.addEventListener('click',(e)=>{
//         if(e.target.tagname=="BUTTON")
//             return;
//         tasks.completed= !tasks.completed
//         li.classList.toggle('completed')
//         savetask()
//     })
//     // li.querySelector('button').addEventListener("click",(e)=>{
//     //     e.stopPropagation();//prevents toggle from firing
//     //     tasks= tasks.filter((t) => t.id !== tasks.id)
//     //     li.remove();
//     //     savetask();
//     li.querySelector('button').addEventListener("click", (e) => {
//     e.stopPropagation(); // toggle se bacha
//     const taskId = li.getAttribute("data-id"); // get ID
//     tasks = tasks.filter((t) => t.id !== taskId); // filter out
//     li.remove(); // UI se hatao
//     savetask(); // localStorage update
// });


//     todolist.appendChild(li);
    
// }

// function savetask(){  //pushing araays elements to the local storage...
//     localStorage.setItem('tasks',JSON.stringify(tasks))
// }
// })

document.addEventListener('DOMContentLoaded', () => {
    const todoinput = document.getElementById("todo-input");
    const addtaskbtn = document.getElementById("todo-list-button");
    const todolist = document.getElementById("todo-list");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => rendertask(task));  // ✅ renamed here

    addtaskbtn.addEventListener("click", () => {
        const tasktext = todoinput.value.trim();
        if (tasktext == "")
            return;

        const newtask = {
            id: Date.now(),
            text: tasktext,
            completed: false,
        };
        tasks.push(newtask);
        savetask();
        todoinput.value = "";
        console.log(tasks);
        rendertask(newtask); // ✅ render the new task
    });

    function rendertask(task) {  // ✅ changed parameter name from tasks → task
        const li = document.createElement("li");
        li.setAttribute("data-id", task.id);

        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${task.text}</span>
            <button>delete</button>
        `;

        li.addEventListener('click', (e) => {
            if (e.target.tagName === "BUTTON") return;  // ✅ fixed case: tagName not tagname
            task.completed = !task.completed;
            li.classList.toggle('completed');
            savetask();
        });

        li.querySelector('button').addEventListener("click", (e) => {
            e.stopPropagation();
            const taskId = Number(li.getAttribute("data-id"));  // ✅ ensure number
            tasks = tasks.filter((t) => t.id !== taskId);       // ✅ working now
            li.remove();
            savetask();
        });

        todolist.appendChild(li);
    }

    function savetask() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
});




// ---

// 🔰 Ye full code ka structure hai:

// document.addEventListener('DOMContentLoaded', () => {
//     // sab elements grab karo (input, button, list)
//     // localStorage se tasks nikaalo
//     // har task ko screen pe render karo

//     // jab "Add Task" button dabega
//         // input value lo
//         // naya task banao
//         // array me daalo
//         // localStorage update karo
//         // input clear karo
//         // task list me dikhao

//     // function: rendertask (ek single task ko screen pe dikhata hai)
//         // li banao
//         // usme span + delete button dalo
//         // click se complete toggle karo
//         // delete se task hatao
//         // UI me add karo

//     // function: savetask (array ko localStorage me save karta hai)
// });


// ---

// 🧠 Line-by-Line Explanation:

// document.addEventListener('DOMContentLoaded', () => {

// > Jab pura HTML page load ho jaye tab ye code chalega (warna kabhi kabhi elements milte hi nahi JS me agar turant chalu karo).




// ---

// const todoinput = document.getElementById("todo-input");
// const addtaskbtn = document.getElementById("todo-list-button");
// const todolist = document.getElementById("todo-list");

// > HTML ke teen elements grab kiye:



// input box

// "Add Task" button

// list jaha tasks dikhte hain



// ---

// let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// > Local storage me se "tasks" naam ka array nikaala (agar kuch nahi mila to empty array [] se start kar diya).




// ---

// tasks.forEach(task => rendertask(task));

// > Har purana task (jo localStorage me pada tha) screen pe dikhaya using rendertask() function.




// ---

// addtaskbtn.addEventListener("click", () => {

// > Jab user "Add Task" button dabaye, ye code chalega.




// ---

// const tasktext = todoinput.value.trim();
// if (tasktext == "") return;

// > Input box se text liya, agar empty hai (ya sirf space diya hai) to kuch bhi mat karo.




// ---

// const newtask = {
//     id: Date.now(),       // unique ID bana diya (timestamp)
//     text: tasktext,       // user ka task text
//     completed: false      // by default task complete nahi hai
// };

// > Ek object banaya jisme task ki details hai.




// ---

// tasks.push(newtask);      // array me add kiya
// savetask();               // localStorage me update kiya
// todoinput.value = "";     // input box khali kar diya
// rendertask(newtask);      // naya task UI me dikhaya


// ---

// 🧩 function rendertask(task)

// function rendertask(task) {
//     const li = document.createElement("li");
//     li.setAttribute("data-id", task.id);

// > Ek li banaya aur usme task ka unique ID data-id me daal diya (delete ke time kaam aata hai).




// ---

// if (task.completed) li.classList.add("completed");

// > Agar task already complete tha (localStorage me save tha) to uska style "completed" class se change kar diya.




// ---

// li.innerHTML = `
//     <span>${task.text}</span>
//     <button>delete</button>
// `;

// > li ke andar span me task ka naam + ek delete button daal diya.




// ---

// li.addEventListener('click', (e) => {
//     if (e.target.tagName === "BUTTON") return;

// > Agar user ne li pe click kiya aur wo button nahi tha — tabhi toggle chale.




// ---

// task.completed = !task.completed;              // complete <-> not complete
//     li.classList.toggle('completed');              // UI me class change karo
//     savetask();                                    // localStorage update karo
// });


// ---

// ❌ Delete Button Click:

// li.querySelector('button').addEventListener("click", (e) => {
//     e.stopPropagation(); // li ke toggle ko block karo

// const taskId = Number(li.getAttribute("data-id"));

// > li me se task ka ID nikaala (jo pehle set kiya tha)



// tasks = tasks.filter((t) => t.id !== taskId);

// > tasks array me se wo task hata diya (jo delete karna hai)



// li.remove();      // HTML se hata diya
//     savetask();       // localStorage me update kiya
// });


// ---

// 💾 Save Function:

// function savetask() {
//     localStorage.setItem('tasks', JSON.stringify(tasks));
// }

// > tasks array ko JSON string me convert karke browser ke localStorage me save kar diya.




// ---

// ✅ Ab Kya Aaya Samajh?

// tasks = pura list of task objects

// task = ek task (ek object)

// savetask() = permanent store/update

// rendertask(task) = screen pe ek task dikhana

// data-id = unique ID li ke andar, delete ke liye



// ---

// Agar ab bhi koi point unclear hai, bas uss line ka screenshot bhej de, main aur simple kar dunga.

