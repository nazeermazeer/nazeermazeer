"use strict";
const content = document.getElementById("testimonial-content");
const origination = document.getElementById("testimonial-origin");
function do_random(seed) {
    return function () {
        let t = (seed += 0x6d2b79f5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const todays_seed = Math.floor(Date.now() / 86400000);
const daily_roll = do_random(todays_seed);
const testimonials = [
    { id: 0, content: "Who is this clown", date: "9/9/2019" },
    { id: 0, content: "I love bold fonts", date: "9/11/2019" },
    { id: 0, content: "Add: Nazeer", date: "9/17/2019" },
    { id: 0, content: "No running in the halls.", date: "11/1/2019" },
    { id: 0, content: "Oh poor poor poor Nazeer. He doesn't know what's coming...", date: "1/1/2020" },
    { id: 0, content: "Get rid of the evidence", date: "2/17/2020" },
    { id: 0, content: "Im telling mom you said a bad word", date: "2/19/2020" },
    { id: 0, content: "Im dead", date: "3/26/2020" },
    { id: 0, content: "567 + 436 = 903", date: "4/4/2020" },
    { id: 0, content: "🤑💰💴💷💶💵💳💸👛🏧💹💲💱", date: "4/19/2020" },
    { id: 0, content: "Nazeer got mauled by a bear", date: "8/17/2020" },
    { id: 0, content: "This is HTML you doofus", date: "11/18/2020" },
    { id: 0, content: "من خيلي تو را دوست دارم. تو همیشه در قلبم هستی", date: "12/1/2020" },
    { id: 0, content: "You sussy baka", date: "1/21/2021" },
    { id: 0, content: "You are going in the hall.", date: "11/22/2022" },
    { id: 0, content: "I'll punch you", date: "2/5/2023" },
    { id: 0, content: "We are going to die tonight", date: "5/10/2023" },
    { id: 0, content: "What you say", date: "5/25/2023" },
    { id: 0, content: "You are a tool.", date: "4/12/2023" },
    { id: 0, content: "Who is this fool", date: "5/23/2023" },
    { id: 0, content: "Good afternoon Mr. Chairman, Judges, and People of the Audience...", date: "9/18/2023" },
    { id: 0, content: "Great job, time to pause.", date: "4/16/2024" },
    { id: 0, content: "I will cut you", date: "1/17/2024" }
];
const todays_testimonial = testimonials[Math.floor(daily_roll() * testimonials.length)];
content.textContent = todays_testimonial.content;
origination.textContent = `Testimonial #${todays_testimonial.id} (${todays_testimonial.date})`;
