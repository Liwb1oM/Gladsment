const API_URL = "http://127.0.0.1:8000/api/submit";
const SITE_NAME = "main-site"; // змінюй під кожен сайт

const form = document.getElementById("appForm");
const btn = document.getElementById("submitBtn");
const statusMsg = document.getElementById("statusMsg");

function collectClientMeta() {
  return {
    site: SITE_NAME,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown",
    language: navigator.language || "unknown",
    languages: navigator.languages || [],
    platform: navigator.platform || "unknown",
    screen: `${window.screen.width}x${window.screen.height}`,
  };
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  statusMsg.textContent = "";

  const name = form.name.value.trim();
  const contact = form.contact.value.trim();
  const details = form.details.value.trim();

  if (!name || !contact || !details) {
    statusMsg.textContent = "Заповни всі обов’язкові поля.";
    return;
  }

  btn.disabled = true;
  btn.textContent = "Надсилаємо...";

  const payload = { name, contact, details, client: collectClientMeta() };

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await res.json().catch(() => ({}));
    if (!res.ok || !result.ok) {
      throw new Error(result.error || `HTTP ${res.status}`);
    }

    statusMsg.textContent = "Заявку надіслано!";
    form.reset();
  } catch (err) {
    statusMsg.textContent = `Помилка: ${err.message || "не вдалося з'єднатися з бекендом"}`;
  } finally {
    btn.disabled = false;
    btn.textContent = "Надіслати заявку";
  }
});