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
    { id: 0, content: "ching chong ding dong ping pong ling long sing song ring rong sting stong bing bong", date: "8/14/2026" }
];
const todays_testimonial = testimonials[Math.floor(daily_roll() * testimonials.length)];
content.textContent = "\"" + todays_testimonial.content + "\"";
origination.textContent = `  - Testimonial #${todays_testimonial.id} (${todays_testimonial.date})`;
