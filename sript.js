// =========================
// 🔧 НАЛАШТУВАННЯ
// =========================
const CONFIG = {
    serverIp: "fogwarts.imba.land",
    monoJarUrl: "https://send.monobank.ua/jar/9uoDvUsdrR"
};

// =========================
// 🚀 ГОЛОВНИЙ КОД
// =========================
document.addEventListener("DOMContentLoaded", () => {
    // ---------- IP сервера ----------
    const serverIpText = document.getElementById("serverIpText");
    const copyIpBtn = document.getElementById("copyIpBtn");

    if (serverIpText) {
        serverIpText.textContent = CONFIG.serverIp;
    }

    if (copyIpBtn) {
        copyIpBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(CONFIG.serverIp)
                .then(() => flashButton(copyIpBtn, "Скопійовано!", 900))
                .catch(() => alert("Скопіюй вручну: " + CONFIG.serverIp));
        });
    }

    // ---------- Кнопка Monobank ----------
    const monoDonateBtn = document.getElementById("monoDonateBtn");

    if (monoDonateBtn) {
        monoDonateBtn.href = CONFIG.monoJarUrl;
    }

    // ---------- Кнопка копіювання банки ----------
    const copyJarLinkBtn = document.getElementById("copyJarLinkBtn");

    if (copyJarLinkBtn) {
        copyJarLinkBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(CONFIG.monoJarUrl)
                .then(() => flashButton(copyJarLinkBtn, "Лінк скопійовано!", 900))
                .catch(() => alert("Не скопіювалося 😅: " + CONFIG.monoJarUrl));
        });
    }

    // ---------- Рік у футері ----------
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // =========================
    // 💰 DC КАЛЬКУЛЯТОР
    // =========================
    const dcInput   = document.getElementById("dcInput");
    const dcCalcBtn = document.getElementById("dcCalcBtn");
    const dcResult  = document.getElementById("dcResult");

    if (dcInput && dcCalcBtn && dcResult) {
        dcCalcBtn.addEventListener("click", (e) => {
            e.preventDefault(); // на всякий випадок, щоб сторінка не перезавантажувалась

            const value = Number(dcInput.value);

            if (!value || value <= 0) {
                dcResult.style.color = "#ff6b6b";
                dcResult.textContent = "Введи коректну суму 😅";
                return;
            }

            const dc = value * 4;
            dcResult.style.color = "#7aff91";
            dcResult.textContent = `${value} грн = ${dc} Ⓢ`;
        });
    }
});

// =========================
// 🔹 СЕРВІСНІ ФУНКЦІЇ
// =========================
function flashButton(button, tempText, timeout = 1000) {
    const originalText = button.textContent;
    button.textContent = tempText;
    button.disabled = true;

    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, timeout);
}
