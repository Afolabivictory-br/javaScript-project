const text = [
  `I'm baby woke milkshake wolf bitters live-edge blue bottle, hammock freegan copper mug whatever cold-pressed.`,
  `Zombie ipsum reversus ab viral inferno, nam rick grimes malum cerebro.`,
  `Vaporware banjo lumbersexual brooklyn, tousled tilde chartreuse.`,
  `Helvetica artisan kinfolk thundercats lumbersexual blue bottle.`,
  `Cred tacos intelligentsia, hammock church-key tote bag.`,
  `Next level tbh everyday carry, cold-pressed pitchfork.`,
  `Biodiesel artisan seitan plaid sriracha.`,
  `Chillwave disrupt skateboard gastropub.`,
  `Fixie tousled hoodie authentic.`,
];

const form = document.querySelector(".lorem-form");
const amount = document.getElementById("amount");
const result = document.querySelector(".lorem-text");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const value = parseInt(amount.value);
  const random = Math.floor(Math.random() * text.length);

  if (isNaN(value) || value <= 0 || value > 9) {
    result.innerHTML = `<p>${text[random]}</p>`;
  } else {
    let tempText = text.slice(0, value);
    tempText = tempText
      .map(function (item) {
        return `<p>${item}</p>`;
      })
      .join("");
    result.innerHTML = tempText;
  }
});
