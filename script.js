const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open', !expanded);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
const enquiryForm = document.querySelector("#enquiry-form");
enquiryForm?.addEventListener("submit", (event) => { event.preventDefault(); const data = new FormData(enquiryForm); const message = ["Hi Talentia Academy, I would like to make an admission enquiry.", "Name: " + String(data.get("name") || "").trim(), "Phone: " + String(data.get("phone") || "").trim(), "Interested course: " + String(data.get("course") || "").trim()].join("\n"); window.open("https://wa.me/919567497943?text=" + encodeURIComponent(message), "_blank", "noopener"); });
