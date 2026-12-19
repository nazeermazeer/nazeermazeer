"use strict";
document.addEventListener("DOMContentLoaded", setSpotify);
const activity = document.getElementById("spotify-activity");
const title = document.getElementById("spotify-title");
const artist = document.getElementById("spotify-artist");
const album = document.getElementById("spotify-album");
const picture = document.getElementById("spotify-pic");
async function getSpotify() {
    const URL = "https://br-blue-river-behwhd19-nowplaying.compute.c-9.us-east-2.aws.neon.tech/";
    try {
        const response = await fetch(URL, { method: "GET", headers: { "Content-Type": "application/json", },
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error("failed to fetch now playing:", error);
    }
}
async function setSpotify() {
    console.info("updated spotify information");
    const spotify = await getSpotify();
    if (activity) {
        if (spotify.isPlaying) {
            activity.textContent = "listening to";
        }
        else {
            activity.textContent = "was listening to";
        }
    }
    if (title) {
        title.textContent = spotify.title;
        title.href = spotify.songUrl;
    }
    if (artist) {
        artist.textContent = spotify.artist;
    }
    if (album) {
        album.textContent = spotify.album;
    }
    if (picture) {
        picture.src = spotify.albumImageUrl;
    }
    setTimeout(setSpotify, 10000);
}
