# Chirag-
/*
 * PROJECT: CHIRAG
 * OWNER / CREATOR: Shiv Kumar, Uttar Pradesh, India
 * COPYRIGHT © 2026 Shiv Kumar. All Rights Reserved.
 */

const searchForm = document.getElementById("searchForm");
const searchBox = document.getElementById("searchInput");
const menuSection = document.getElementById("menu");

const outputBox = document.createElement("section");
outputBox.id = "chiragOutput";
outputBox.hidden = true;
document.querySelector("main").appendChild(outputBox);

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function showBox(title, bodyHTML) {
  outputBox.innerHTML = `
    <div class="output-heading">
      <h2>${escapeHTML(title)}</h2>
      <button type="button" onclick="document.getElementById('chiragOutput').hidden = true;">✕</button>
    </div>
    <div>${bodyHTML}</div>
  `;
  outputBox.hidden = false;
  outputBox.scrollIntoView({ behavior: "smooth" });
}

function toggleMenu() {
  if (!menuSection) return;
  menuSection.hidden = !menuSection.hidden;
}

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = searchBox.value.trim();
  if (!query) return;

  showBox(
    "CHIRAG सर्च",
    `<p><strong>${escapeHTML(query)}</strong> से संबंधित परिणाम तैयार किए जा रहे हैं।</p>`
  );

  try {
    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        api_key: "YOUR_TAVILY_API_KEY",
        query: query,
        max_results: 5
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || `HTTP ${response.status}`);
    }

    const resultsHTML = (data.results || [])
      .map(
        (item) => `
          <div class="result-item" style="margin-bottom: 14px;">
            <a href="${escapeHTML(item.url || "#")}" target="_blank" rel="noopener noreferrer">
              <strong>${escapeHTML(item.title || item.url || "परिणाम")}</strong>
            </a>
            <p>${escapeHTML(item.content || "")}</p>
          </div>
        `
      )
      .join("");

    showBox(
      "CHIRAG सर्च",
      resultsHTML || `<p><strong>${escapeHTML(query)}</strong> के लिए कोई परिणाम नहीं मिला।</p>`
    );
  } catch (error) {
    showBox(
      "CHIRAG सर्च",
      `<p>सर्च करने में त्रुटि आई: ${escapeHTML(error.message)}</p>`
    );
  }
});

function openAI() {
  showBox(
    "CHIRAG AI",
    `
      <p>CHIRAG AI से अपना सवाल पूछें:</p>
      <input id="aiPrompt" type="text" placeholder="यहाँ अपना सवाल लिखें..." />
      <button type="button" onclick="runAI()">भेजें</button>
      <p id="aiReply"></p>
    `
  );
}

function runAI() {
  const promptInput = document.getElementById("aiPrompt");
  const reply = document.getElementById("aiReply");
  if (!promptInput || !reply) return;

  const prompt = promptInput.value.trim();
  if (!prompt) {
    reply.textContent = "कृपया कोई सवाल लिखें।";
    return;
  }

  reply.textContent = `CHIRAG AI: "${prompt}" पर काम जारी है।`;
}
