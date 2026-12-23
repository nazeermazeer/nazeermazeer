const connections = document.getElementById("accounts") as HTMLDivElement
connections.appendChild(connections.cloneNode(true))

function moveConnections(timestamp: number) {
    connections.style.transform = `translateX(${timestamp / 4 - 500}px)`;
    requestAnimationFrame(moveConnections)

}

requestAnimationFrame(moveConnections)
