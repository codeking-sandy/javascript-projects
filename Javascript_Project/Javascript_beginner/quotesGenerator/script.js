const quotes = [
  "Discipline is choosing what you want most over what you want now.",
  "Your future is built by what you do when no one is watching.",
  "Small efforts repeated daily create massive results over time.",
  "Don’t wait for opportunity—create it.",
  "Confidence grows when you keep promises to yourself.",
  "Dreams stay dreams until you start working on them.",
  "Failure is not the opposite of success, it’s part of it.",
  "Consistency beats talent when talent is inconsistent.",
  "The hardest step is always the first one.",
  "Your mindset can either limit you or launch you.",
  "Success doesn’t come from comfort zones.",
  "Focus on progress, not perfection.",
  "You become what you repeatedly do.",
  "Excuses sound best to the person making them.",
  "The pain of discipline is less than the pain of regret.",
  "Start now, improve later.",
  "Your habits shape your destiny.",
  "Hard work silently builds loud results.",
  "If it matters to you, you’ll find a way.",
  "Growth begins where comfort ends.",
];
const button = document.querySelector("button");
const quote = document.querySelector("h1");
button.addEventListener("click", (e) => {
  const index = Math.floor(Math.random() * 20);
  quote.textContent = quotes[index];
});
