"use strict";
document.addEventListener("DOMContentLoaded", setSpotify);
const title = document.getElementById("nowplaying-title");
const artist = document.getElementById("nowplaying-artist");
const album = document.getElementById("nowplaying-album");
const picture = document.getElementById("nowplaying-pic");
async function getSpotify() {
    const URL = "https://br-blue-river-behwhd19-nowplaying.compute.c-9.us-east-2.aws.neon.tech/";
    try {
        const response = await fetch(URL, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        return data;
    }
    catch (error) {
        console.error("failed to fetch now playing:", error);
    }
}
async function setSpotify() {
    const spotify = await getSpotify();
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
}
