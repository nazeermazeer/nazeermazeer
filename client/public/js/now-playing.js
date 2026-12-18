"use strict";
document.addEventListener("DOMContentLoaded", getUsers);
async function getUsers() {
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
