const accounts_one = document.getElementById("accounts-one") as HTMLDivElement
let all_connections_one

let current_x_one = 0;
let baseline_x_one = 0;
function moveAllConnections(timestamp: number) {
    moveConnectionOne(timestamp)
    moveConnectionTwo(timestamp)
    moveConnectionThree(timestamp)
    requestAnimationFrame(moveAllConnections)

}

function moveConnectionOne(timestamp: number) {
    if (current_x_one > (224) * 5) {
        const lastConnection = accounts_one.lastElementChild

        if (lastConnection) {
            accounts_one.prepend(lastConnection)
            baseline_x_one = timestamp
        }
    }

    all_connections_one = accounts_one.querySelectorAll('div') 
    current_x_one = timestamp - baseline_x_one
    accounts_one.style.transform = `translateX(${current_x_one / 5 - 200}px)`;

    all_connections_one[0].style.opacity = (current_x_one / 1150).toString()
    all_connections_one[all_connections_one.length - 1].style.opacity = (1 - (current_x_one / 1150)).toString()
}


const accounts_two = document.getElementById("accounts-two") as HTMLDivElement
let all_connections_two;
let current_x_two = 0;
let baseline_x_two = 0;
function moveConnectionTwo(timestamp: number) {
    if (current_x_two > (224) * 10) {
        const lastConnection = accounts_two.lastElementChild

        if (lastConnection) {
            accounts_two.prepend(lastConnection)
            baseline_x_two = timestamp
        }
    }

    all_connections_two = accounts_two.querySelectorAll('div') 
    current_x_two = timestamp - baseline_x_two
    accounts_two.style.transform = `translateX(${current_x_two / 10 - 200}px)`;

    all_connections_two[0].style.opacity = (current_x_two / 1150).toString()
    all_connections_two[all_connections_two.length - 1].style.opacity = (1 - (current_x_two / 1150)).toString()
}

const accounts_three = document.getElementById("accounts-three") as HTMLDivElement
let all_connections_three;
let current_x_three = 0;
let baseline_x_three = 0;
function moveConnectionThree(timestamp: number) {
    if (current_x_three > (224) * 7) {
        const lastConnection = accounts_three.lastElementChild

        if (lastConnection) {
            accounts_three.prepend(lastConnection)
            baseline_x_three = timestamp
        }
    }

    all_connections_three = accounts_three.querySelectorAll('div') 
    current_x_three = timestamp - baseline_x_three
    accounts_three.style.transform = `translateX(${current_x_three / 7 - 200}px)`;

    all_connections_three[0].style.opacity = (current_x_three / 1150).toString()
    all_connections_three[all_connections_three.length - 1].style.opacity = (1 - (current_x_three / 1150)).toString()
}

requestAnimationFrame(moveAllConnections)
