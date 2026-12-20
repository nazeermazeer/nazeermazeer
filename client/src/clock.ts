const clock = document.getElementById("clock") as HTMLTextAreaElement

const date_formatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Denver',
  dateStyle: 'long',
  timeStyle: 'medium'
});

function do_clock() {
    clock.textContent = "Today is " + date_formatter.format(new Date())
    requestAnimationFrame(do_clock)
}

do_clock()