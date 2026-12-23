"use strict";
const connections = document.getElementById("accounts");
function moveConnections(timestamp) {
    connections.style.transform = `translateX(${timestamp / 4 - 500}px)`;
    requestAnimationFrame(moveConnections);
}
requestAnimationFrame(moveConnections);
