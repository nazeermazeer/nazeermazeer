const accounts = document.getElementById("accounts") as HTMLDivElement
const all_connections = accounts.querySelectorAll('*')

let current_x = 0;
let baseline_x = 0;
function moveConnections(timestamp: number) {
    current_x = timestamp - baseline_x
    accounts.style.transform = `translateX(${current_x / 10 - 200}px)`;
    requestAnimationFrame(moveConnections)

    if (current_x > 179.625 * 5 + 200) {
        baseline_x = timestamp
        accounts.prepend(all_connections[0].cloneNode(true))
        accounts.lastElementChild?.remove()
    }

}

requestAnimationFrame(moveConnections)
