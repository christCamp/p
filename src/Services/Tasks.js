let tasks = []

function creat(task) {
    tasks = [task, ...tasks]
    
}

function read() {
    return tasks;
}

export default {
    creat,
    read,
}