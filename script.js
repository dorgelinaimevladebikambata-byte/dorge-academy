const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-course]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.getElementById("course");
    const wanted = link.dataset.course;
    [...select.options].forEach(option => {
      if (option.text.includes(wanted) || wanted.includes(option.text)) select.value = option.value;
    });
  });
});

document.getElementById("enrollForm").addEventListener("submit", event => {
  event.preventDefault();
  const cfg = window.DORGE_CONFIG || {};
  const number = (cfg.whatsappNumber || "").replace(/\D/g, "");
  if (!number || number.includes("REMPLACER") || number.length < 11) {
    alert("Le numéro WhatsApp de DORGÉ ACADEMY n'est pas encore configuré. Contacte le propriétaire du site.");
    return;
  }
  const name = document.getElementById("fullName").value.trim();
  const course = document.getElementById("course").value;
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();
  const text = `Bonjour DORGÉ ACADEMY ! Je souhaite des informations pour m'inscrire.\\n\\nNom : ${name}\\nFormation : ${course}\\nMon WhatsApp : ${phone}\\nQuestion : ${message || "Merci de m'envoyer le programme et les modalités."}`;
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
