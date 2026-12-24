"use strict";
const canvas = document.getElementById(">>o");
const ctx = canvas.getContext("2d");
// 1. Draw a filled rectangle: fillRect(x, y, width, height)
ctx.fillStyle = "#3498db";
ctx.fillRect(20, 20, 120, 80);
// 2. Draw a circle: arc(x, y, radius, startAngle, endAngle)
ctx.beginPath();
ctx.arc(220, 60, 40, 0, Math.PI * 2);
ctx.fillStyle = "#e74c3c";
ctx.fill();
// 3. Draw text: fillText(text, x, y)
ctx.font = "20px Arial";
ctx.fillStyle = "black";
ctx.fillText("Hello Canvas!", 20, 150);
