const bruh = document.getElementById("bruh") as HTMLButtonElement
bruh.addEventListener("click", () => {
    let existing = document.getElementById("html");

    if (existing) {
        existing.remove();
        return;
    }

    document.title = "ha"

    let overlay = document.createElement("div");
    const gif = document.createElement('img');
    const audio = document.createElement('audio');
    overlay.id = "bruh";
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "black";
    overlay.style.color = "white";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.fontSize = "48px";
    overlay.style.zIndex = "999999";

    gif.src = 'assets/images/bruh_2_6.gif';
    gif.alt = 'rickroll';
    gif.width = 360;

    audio.src = 'assets/media/bruh.mp3'
    audio.load()

    overlay.appendChild(gif)
    overlay.appendChild(audio)
    document.body.appendChild(overlay);

    audio.play().catch((err) => {
      console.error('bruh:', err);
    });
})

function toggleOverlay() {
    
}