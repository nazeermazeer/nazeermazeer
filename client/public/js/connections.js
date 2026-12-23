"use strict";
const connections = document.getElementById("accounts");
connections.appendChild(connections.cloneNode(true));
function moveConnections(timestamp) {
    connections.style.transform = `translateX(${timestamp / 4 - 500}px)`;
    requestAnimationFrame(moveConnections);
}
requestAnimationFrame(moveConnections);
