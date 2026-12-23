const accounts = document.getElementById("accounts") as HTMLDivElement
let all_connections

let current_x = 0;
let baseline_x = 0;
function moveConnections(timestamp: number) {
    if (current_x > (220 + 10) * 5 ) {
        const lastConnection = accounts.lastElementChild

        if (lastConnection) {
            accounts.prepend(lastConnection)
            baseline_x = timestamp
        }
    }

    all_connections = accounts.querySelectorAll('div') 
    current_x = timestamp - baseline_x
    accounts.style.transform = `translateX(${current_x / 5 - 200}px)`;

    all_connections[0].style.opacity = (current_x / 1150).toString()
    all_connections[all_connections.length - 1].style.opacity = (1 - (current_x / 1150)).toString()

    requestAnimationFrame(moveConnections)

}

requestAnimationFrame(moveConnections)
