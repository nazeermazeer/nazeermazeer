document.addEventListener("DOMContentLoaded", setSpotify)

const link = document.getElementById("spotify-link") as HTMLAnchorElement
const activity = document.getElementById("spotify-activity");
const title = document.getElementById("spotify-title") as HTMLAnchorElement | null;
const artist = document.getElementById("spotify-artist")
const album = document.getElementById("spotify-album")
const picture = document.getElementById("spotify-pic") as HTMLImageElement | null;

async function getSpotify() {
    const URL = "https://br-young-cloud-begx7gug-getspotify.compute.c-9.us-east-2.aws.neon.tech/";

    try {
        const response = await fetch(
            URL, {method: "GET", headers: {"Content-Type": "application/json",},
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        return data[0];
    } catch (error) {
        console.error("failed to fetch now playing:", error);
    }
}

async function setSpotify() {
    const spotify = await getSpotify()
    if (activity) {
        if (spotify.isPlaying) {
            activity.textContent = "listening to";
        } else {
            activity.textContent = "was listening to";
        }
    }

    if (title) {
        title.textContent = spotify.title
    }

    if (artist) {
        artist.textContent = spotify.artist
    }

    if (album) {
        album.textContent = spotify.album
    }

    if (picture) {
        picture.src = spotify.albumImageUrl
    }

    if (link) {
        link.href = spotify.songUrl
    }

    setTimeout(setSpotify, 10000);
}

const open_btn = document.getElementById("suggestions-open") as HTMLTextAreaElement
const dialog = document.getElementById("suggestions-dialog") as HTMLDialogElement
const close_btn = document.getElementById("suggestions-close") as HTMLButtonElement
open_btn.addEventListener("click", 
    () => { dialog.showModal(); }
)

close_btn.addEventListener("click", 
    () => { dialog.close(); }
)