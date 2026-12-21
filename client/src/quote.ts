const quote = document.getElementById("testimonial-content") as HTMLHeadingElement

function do_random(seed: number): () => number {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const todays_seed = Math.floor(Date.now() / 86_400_000);

const daily_roll = do_random(todays_seed);

const quotes = [
    "does anyone want baking soda"
]

const todays_quote = quotes[Math.floor(daily_roll() * quotes.length)]
console.log(todays_quote)
quote.textContent = todays_quote;
