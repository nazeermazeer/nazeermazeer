const accounts = document.getElementById("accounts") as HTMLDivElement
let all_connections

let current_x = 0;
let baseline_x = 0;
function moveConnections(timestamp: number) {
    all_connections = accounts.querySelectorAll('div') 
    current_x = timestamp - baseline_x
    accounts.style.transform = `translateX(${current_x / 5 - 325}px)`;
    all_connections[0].style.opacity = (current_x / 1000).toString()
    all_connections[all_connections.length - 1].style.opacity = (1 - (current_x / 1000)).toString()
    requestAnimationFrame(moveConnections)

    if (current_x > (219.63 + 10) * 5 ) {
        baseline_x = timestamp
        accounts.prepend(all_connections[all_connections.length - 1].cloneNode(true))
        accounts.lastElementChild?.remove()
    }

}

requestAnimationFrame(moveConnections)
