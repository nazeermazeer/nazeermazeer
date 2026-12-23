"use strict";
const accounts = document.getElementById("accounts");
const all_connections = accounts.querySelectorAll('*');
accounts.prepend(all_connections[0].cloneNode(true));
accounts.lastElementChild?.remove();
function moveConnections(timestamp) {
    accounts.style.transform = `translateX(${-500}px)`;
    requestAnimationFrame(moveConnections);
}
requestAnimationFrame(moveConnections);
