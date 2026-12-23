const accounts = document.getElementById("accounts") as HTMLDivElement
const all_connections = accounts.querySelectorAll('*')
accounts.prepend(all_connections[0].cloneNode(true))
accounts.lastElementChild?.remove()


function moveConnections(timestamp: number) {
    accounts.style.transform = `translateX(${-500}px)`;
    requestAnimationFrame(moveConnections)

}

requestAnimationFrame(moveConnections)
