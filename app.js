/*
 * PROJECT: CHIRAG
 * OWNER / CREATOR: Shiv Kumar, Uttar Pradesh, India
 * COPYRIGHT © 2026 Shiv Kumar. All Rights Reserved.
 */
const searchForm = document.getElementById("searchForm");
const searchBox = document.getElementById("searchBox");
const menuSection = document.getElementById("menu");

const outputBox = document.createElement("section");
outputBox.id = "chiragOutput";
outputBox.hidden = true;
document.querySelector("main").appendChild(outputBox);

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function showBox(title, bodyHtml) {
  outputBox.innerHTML = `
    <div class="output-heading">
      <h3>${escapeHTML(title)}</h3>
      <button type="button" onclick="document.getElementById('chiragOutput').hidden=true">✕</button>
    </div>
    <div>${bodyHtml}</div>
  `;
  outputBox.hidden = false;
  outputBox.scrollIntoView({ behavior: "smooth" });
}

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  const query = searchBox.value.trim();
  if (!query) return;
  showBox("CHIRAG सर्च", `<p><strong>${escapeHTML(query)}</strong> से संबंधित परिणाम तैयार किए जा रहे हैं।</p>`);
});

function openAI() {
  showBox("CHIRAG AI सहायक", `
    <p>नमस्ते! CHIRAG AI में आपका स्वागत है। अपना प्रश्न लिखें:</p>
    <input id="aiPrompt" type="text" placeholder="यहाँ अपना सवाल लिखें...">
    <button type="button" onclick="runAI()">उत्तर देखें</button>
    <p id="aiReply"></p>
  `);
}

function runAI() {
  const prompt = document.getElementById("aiPrompt").value.trim();
  const reply = document.getElementById("aiReply");
  if (!prompt) {
    reply.textContent = "कृपया पहले कोई प्रश्न लिखें।";
    return;
  }
  reply.textContent = `CHIRAG AI: "${prompt}" पर काम जारी है।`;
}

function toggleMenu() {
  menuSection.hidden = !menuSection.hidden;
}

document.querySelectorAll("#menu ol li").forEach((item, index) => {
  item.addEventListener("click", () => {
    const featureName = item.textContent.trim();
    menuSection.hidden = true;
    showBox(`सुविधा #${index + 1}: ${featureName}`,
      `<p><strong>${escapeHTML(featureName)}</strong> मॉड्यूल चुना गया है।</p>`);
  });
});

const helpBtn = document.createElement("button");
helpBtn.type = "button";
helpBtn.textContent = "सहायता और फ़ीडबैक";
helpBtn.className = "menu-button";
helpBtn.onclick = () => {
  showBox("सहायता और फ़ीडबैक", `
    <form id="feedbackForm">
      <input type="text" id="feedbackName" placeholder="आपका नाम" required>
      <textarea id="feedbackMessage" rows="3" placeholder="अपनी समस्या या सुझाव लिखें..." required></textarea>
      <button type="submit">फ़ीडबैक भेजें</button>
      <p id="fbStatus"></p>
    </form>
  `);
  document.getElementById("feedbackForm").addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("fbStatus").textContent =
      "धन्यवाद! आपका फ़ीडबैक इस डेमो में दर्ज हुआ है।";
    event.target.reset();
  });
};
document.querySelector("header").appendChild(helpBtn);
