"use strict";
const accounts = document.getElementById("accounts");
let all_connections;
let current_x = 0;
let baseline_x = 0;
function moveConnections(timestamp) {
    all_connections = accounts.querySelectorAll('div');
    current_x = timestamp - baseline_x;
    accounts.style.transform = `translateX(${current_x / 5 - 325}px)`;
    requestAnimationFrame(moveConnections);
    if (current_x > (219.63 + 10) * 5) {
        baseline_x = timestamp;
        console.log(all_connections);
        accounts.prepend(all_connections[all_connections.length - 1].cloneNode(true));
        accounts.lastElementChild?.remove();
    }
}
requestAnimationFrame(moveConnections);
