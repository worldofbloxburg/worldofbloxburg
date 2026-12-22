// Change to true when applications open
const OPEN = false;
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfn7PWoN98jYRo8z5QSGJ3dc3cHm1w3-Vu0AYt8_X4bqUm6sA/viewform";

const STEPS = [
  ["Availability", "Filming takes place over a few weeks between February and March 2027. Only apply if you can keep that window clear."],
  ["Commitment", "A place in the cast is a commitment to the whole season, including preparing your looks and challenges."],
  ["Sportsmanship", "Accept critiques and results respectfully. Quitting over a placement may rule you out of future seasons."],
  ["Conduct", "No bullying, leaking results or harassing other queens or judges."],
  ["Age", "You must be at least 13 to apply."]
];

const $ = id => document.getElementById(id);
let step = 0;

function show() {
  $("count").textContent = `${step + 1} of ${STEPS.length}`;
  $("pop-title").textContent = STEPS[step][0];
  $("pop-text").textContent = STEPS[step][1];
  $("agree").checked = false;
  $("next").disabled = true;
  $("next").textContent = step === STEPS.length - 1 ? "Finish" : "Next";
}

$("start").onclick = () => { step = 0; show(); $("popup").showModal(); };
$("agree").onchange = () => { $("next").disabled = !$("agree").checked; };
$("close").onclick = () => $("popup").close();
$("next").onclick = () => {
  if (++step < STEPS.length) return show();
  $("popup").close();
  $("start").hidden = true;
  if (!OPEN) {
    $("result").textContent = "You’re all caught up. Applications aren’t open yet, so check back soon.";
    return;
  }
  const link = document.createElement("a");
  link.className = "button";
  link.href = FORM_URL;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Open the application form";
  $("result").append(link);
};
