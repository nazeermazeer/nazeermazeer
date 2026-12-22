"use strict";
document.addEventListener("DOMContentLoaded", setSpotify);
const link = document.getElementById("spotify-link");
const activity = document.getElementById("spotify-activity");
const title = document.getElementById("spotify-title");
const artist = document.getElementById("spotify-artist");
const album = document.getElementById("spotify-album");
const picture = document.getElementById("spotify-pic");
async function getSpotify() {
    const URL = "https://br-young-cloud-begx7gug-getspotify.compute.c-9.us-east-2.aws.neon.tech/";
    try {
        const response = await fetch(URL, { method: "GET", headers: { "Content-Type": "application/json", },
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        return data[0];
    }
    catch (error) {
        console.error("failed to fetch now playing:", error);
    }
}
async function setSpotify() {
    const spotify = await getSpotify();
    if (activity) {
        if (spotify.isPlaying) {
            activity.textContent = "listening to";
        }
        else {
            activity.textContent = "was listening to";
        }
    }
    title.textContent = spotify.title;
    artist.textContent = spotify.artist;
    album.textContent = spotify.album;
    picture.src = spotify.albumImageUrl;
    link.href = spotify.songUrl;
    const last_updated = new Date(spotify.updatedAt);
    const updated = new Date(last_updated.getTime() + 6000);
    console.log(updated);
    setTimeout(setSpotify, updated.getTime() - Date.now());
}
const open_btn = document.getElementById("suggestions-open");
const dialog = document.getElementById("suggestions-dialog");
const close_btn = document.getElementById("suggestions-close");
open_btn.addEventListener("click", () => { dialog.showModal(); });
close_btn.addEventListener("click", () => { dialog.close(); });
