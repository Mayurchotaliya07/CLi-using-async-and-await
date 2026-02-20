const readline = require("readline")

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

const tasks = []

function saveTask(task){
    return new Promise((resolve,reject) => {
        setTimeout(() => {

            if(task === ""){
                return reject(new Error("task should not be empty"))
            }

            tasks.push({id: tasks.length+1,title:task,status: "pending"})
            resolve("Task saved succesfully")
        },1000)
    })
}

function view(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            if(tasks.length === 0){
                reject(new Error("There is no task in database"))
            } else {
                resolve(tasks)
            }
        },1000)
    })
}

function deleteTask(id){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            const index = tasks.findIndex(t => t.id === id)
            if(index === -1){
                reject(new Error("No task found"))
            } else {
                tasks.splice(index,1)
                resolve("Task deleted successful")
            }
        },1000)
    })
}

function mainMenu(){
    console.log("\nTask management system")
    console.log("1. Add task")
    console.log("2. View task")
    console.log('3. Delete task')
    console.log("4. Exit")

    rl.question("What do you want to do? ", flow)
}

async function flow(choice){
    try{
        if(choice === "1"){
            rl.question("Enter your task: ", async (answer)=> {
                const result1 = await saveTask(answer)
                console.log(result1)
                mainMenu()
            })
        } else if (choice === "2"){
            const result = await view()
            console.log("\nTasks")
            result.forEach(element => {
                console.log(`${element.id}. ${element.title} [${element.status}]`)
            });
            mainMenu()
        } else if (choice === "3"){
            rl.question("Enter id of task that you want to delete: ", async (answer) => {
                const result2 = await deleteTask(Number(answer))
                console.log(result2)
                mainMenu()
            })
        } else if (choice === "4"){
            console.log("Good bye")
            rl.close()
        } else {
            console.log("Invaild number")
            mainMenu()
        }
    } catch (error){
        console.log("error: ", error.message)
        mainMenu()
    }
}

mainMenu()