// help.js: FAQ topic filter and contact form for help.html
const $$ = (selector) => document.querySelectorAll(selector);

// FAQ filter
$$(".topic-filters .filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const topic = button.dataset.topic;
    $$(".topic-filters .filter-btn").forEach((b) => {
      const active = b === button;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active);
    });
    $$(".faq").forEach((item) => {
      item.hidden = topic !== "all" && item.dataset.topic !== topic;
    });
  });
});

// Contact form (demo only: nothing is sent anywhere, the request is kept in this browser)
const form = document.querySelector("#contact-form");
const message = document.querySelector("#contact-message");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const name = data.name.trim();
  const email = data.email.trim();
  const text = data.details.trim();

  message.className = "message error";
  if (!name) return showError("Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError("Please enter a valid email address.");
  if (text.length < 10) return showError("Please describe your issue in at least 10 characters.");

  let requests = [];
  try { requests = JSON.parse(localStorage.getItem("zc_support_requests")) || []; } catch { requests = []; }
  const ticket = "ZC" + Date.now().toString().slice(-6);
  requests.push({ ticket, name, email, topic: data.topic, order: data.order.trim(), details: text, at: new Date().toISOString() });
  try { localStorage.setItem("zc_support_requests", JSON.stringify(requests)); } catch { /* storage full or blocked */ }

  form.reset();
  message.className = "message success";
  message.textContent = `Thanks, ${name.split(" ")[0]}. Your request ${ticket} has been recorded. (Demo: no email is actually sent.)`;
  message.hidden = false;
});

function showError(text) {
  message.textContent = text;
  message.hidden = false;
}
