const testimonial = document.getElementById("testimonial") as HTMLDivElement
const content = document.getElementById("testimonial-content") as HTMLParagraphElement
const origination = document.getElementById("testimonial-origin") as HTMLParagraphElement

const style = window.getComputedStyle(document.body);
const width = parseFloat(style.maxWidth)

interface testimonial {
    id: number
    content: string,
    date: string
}

const testimonials: testimonial[] = [
    {id: 1, content: "you stalker", date: "2/27/2026"},
    {id: 2, content: "You're special", date: "3/27/2026"},
    {id: 3, content: "Leave it to Nazeer to go to an ice cream shop and not get ice cream", date: "3/27/2026"},
    {id: 4, content: "We found a use for your baking soda", date: "3/27/2026"},
    {id: 5, content: "Silly Nazeer", date: "4/13/2026"},
    {id: 6, content: "67", date:"5/8/2026"},
    {id: 7, content: "It was his idea to bring like 5 newspapers", date: "7/7/2026"},
    {id: 8, content: "why is not very very nice! i am infact unable to have ocd, i'm Nazeer", date:"8/1/2026"},
    {id: 9, content: "why is nazeer's pfp is a random old man", date: "8/1/2026"},
    {id: 10, content: "holy ping u typing nazeer", date: "8/1/2026"},
    {id: 11, content: "🤦🤦🤦", date:"8/17/2026"},
    {id: 12, content: "Nazeer ur clankerphobic? You hate Harold?", date: "8/17/2026"},
    {id: 13, content: "ok this is nazeer's fault", date: "8/5/2026"},
    {id: 14, content: "ching chong ding dong ping pong ling long sing song ring rong sting stong bing bong", date: "8/14/2026"},
    {id: 15, content: "this mother tricker", date: "8/17/2026"},
    {id: 16, content: "???", date: "9/10/2026"},
    {id: 17, content: "u witch", date: "9/11/2026"},
    {id: 18, content: "excus me sir", date: "9/23/2026"},
    {id: 19, content: "I will sacrifice you", date: "9/28/2026"},
    {id: 20, content: "Genuinely will skin you alive with a potato peeler next period", date: "10/19/2026"},
    {id: 21, content: "This guy and his france flags", date: "10/19/2026"},
    {id: 22, content: "ahhh", date: "10/21/2026"},
    {id: 23, content: "I will break your jaw", date: "10/22/2026"},
    {id: 24, content: "YOUR DESKTOP IS MORE CLUTTERED THAN MY MIND AT 3AM", date: "10/24/2026"},
    {id: 25, content: "Your getting a whole story", date: "10/25/2026"},
    {id: 26, content: "Ooo happy birthday nerd", date: "10/25/2026"},
    {id: 27, content: "Are you close? How much longer?", date:"11/3/2026"},
    {id: 28, content: "I finally heard back from you! My dishwasher has stopped working. Are you available to come by tomorrow?", date:"11/4/2026"},
    {id: 29, content: "You make babies cry", date: "11/23/2026"},
    {id: 30, content: "You made the babies cry", date: "11/24/2026"},
    {id: 31, content: "mr. shorts", date: "11/18/2026"},
    {id: 32, content: "who tf are you", date: "11/20/2026"},
    {id: 33, content: "rest easy, fellow Auroran, for tomorrow is a new day", date: "11/20/2026"},
    {id: 34, content: "its nazeer", date: "11/21/2026"},
    {id: 35, content: "@Nazeer Mazeer @Nazeer Mazeer your back??", date: "12/6/2026"},
    {id: 36, content: "Imma jump Nazeer", date: "12/6/2026"},
    {id: 37, content: "Hello? Hello, is this Nazeer? Excuse me, Nazeer? Hello? Are you on the phone with us? We have some important information...", date:"12/12/2026"},
    {id: 38, content: "You're expelled.", date: "12/12/2026"},
    {id: 39, content: "Culpa et id quis est do duis. Labore pariatur nulla ex culpa anim ipsum elit minim excepteur laboris. Non occaecat laboris et duis. Id eiusmod incididunt enim adipisicing velit id. Laborum irure veniam mollit excepteur mollit velit.", date:"12/23/2026"}
]

function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

let testimonial_id = -1;
function changeTestimonial() {
    let chosen_testimonial;
    let random

    do {
        random = getRandomInt(0, testimonials.length - 1)
        chosen_testimonial = testimonials[random]
    } while (random == testimonial_id)
    
    content.textContent = "\"" + chosen_testimonial.content + "\"";
    origination.textContent = `- Testimonial #${chosen_testimonial.id} (${chosen_testimonial.date})`;
}

function cycleTestimonial(timestamp: number) {
    if (animation_start == 0) {
        animation_start = timestamp
    }
    const elapsed = timestamp - animation_start

    if (x_pos < 0 && !left_side) {
        animation_start = 0;
        left_side = true
        x_pos = -1
        opacity = 1
        cancelAnimationFrame(animation_id)
        return
    }
    if (x_pos < (width * -0.3)) {
        left_side = false
        x_pos = elapsed + width
        changeTestimonial()
    } else {
        if (left_side) {
            x_pos = elapsed * -1
            opacity = opacity - 0.1
        } else {
            x_pos = elapsed * -1 + width
            opacity = opacity + 0.1
        }
    }

    testimonial.style.transform = `translateX(${x_pos}px)`;
    testimonial.style.opacity = opacity.toString()
    animation_id = requestAnimationFrame(cycleTestimonial)
}

let animation_id: number;
let x_pos = -1;
let left_side = true;
let animation_start = 0;
let opacity = 1;

changeTestimonial();
setInterval(() => {
    if (!document.hidden) {
        animation_id = requestAnimationFrame(cycleTestimonial);
    }
}, 5000);

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        animation_start = 0;
        left_side = true
        x_pos = -1
        opacity = 1
        testimonial.style.transform = "translateX(0px)"
        testimonial.style.opacity = "1"
        cancelAnimationFrame(animation_id)
    }
})