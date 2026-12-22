// The checkbox question's ID from your pre-filled link, for example "entry.123456789"
const AWARE_ID = "entry.1283483905";
const ACTION = "https://docs.google.com/forms/d/e/1FAIpQLSeYyLehJ8bgdTqxIKSARmJdLpjXNQiCEifzug_gV6B5UDC0bA/formResponse";

const form = document.getElementById("song-form");
const status = document.getElementById("status");

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!AWARE_ID) {
    status.textContent = "Requests aren’t connected yet. Please check back soon.";
    return;
  }
  const data = new URLSearchParams(new FormData(form));
  data.set(AWARE_ID, data.get("aware"));
  data.delete("aware");
  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    await fetch(ACTION, { method: "POST", mode: "no-cors", body: data });
    form.reset();
    status.textContent = "Request sent.";
  } catch {
    status.textContent = "Couldn’t send. Check your connection and try again.";
  }
  button.disabled = false;
});
