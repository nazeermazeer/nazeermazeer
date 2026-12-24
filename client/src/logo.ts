const canvas = document.getElementById(">>o") as HTMLCanvasElement;
const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;

ctx.fillStyle = "#3498db";
ctx.fillRect(20, 20, 120, 80);

ctx.beginPath();
ctx.arc(220, 60, 40, 0, Math.PI * 2);
ctx.fillStyle = "#e74c3c";
ctx.fill();

ctx.font = "20px Arial";
ctx.fillStyle = "black";
ctx.fillText("Hello Canvas!", 20, 150);