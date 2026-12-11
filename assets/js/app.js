(() => {
  const $ = id => document.getElementById(id);
  const state = { chats: ZenyaStorage.all(), currentId: null, provider: "gemini", busy: false };
  const welcome = $("welcome"), messages = $("messages"), input = $("promptInput");
  const makeId = () => "chat_" + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  const current = () => state.chats.find(c => c.id === state.currentId);
  function toast(message) {
    const el = $("toast"); el.textContent = message; el.classList.add("show");
    clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
  }
  function format(text) {
    const escaped = ZenyaModels.escapeHtml(text);
    return escaped
      .replace(/```([\s\S]*?)```/g, (_, code) => `<pre><code>${code.trim()}</code></pre>`)
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .split(/\n\n+/).map(block => {
        if (block.startsWith("<pre>")) return block;
        if (/^\d+\.\s/m.test(block) || /^-\s/m.test(block)) {
          const items = block.split("\n").map(line => line.replace(/^(?:\d+\.|-)\s*/, "")).map(line => `<li>${line}</li>`).join("");
          return `<ul>${items}</ul>`;
        }
        return `<p>${block.replace(/\n/g,"<br>")}</p>`;
      }).join("");
  }
  function renderMessage(message) {
    const row = document.createElement("article");
    row.className = "message " + message.role;
    const avatar = message.role === "assistant" ? "Z" : "U";
    const name = message.role === "assistant" ? "ZENYA AI" : "You";
    row.innerHTML = `<div class="msg-avatar">${avatar}</div><div class="msg-body"><div class="msg-name">${name}</div><div class="bubble">${format(message.content)}</div>${message.role === "assistant" ? '<div class="message-actions"><button data-copy>Copy response</button></div>' : ""}</div>`;
    const copy = row.querySelector("[data-copy]");
    if (copy) copy.addEventListener("click", () => { navigator.clipboard?.writeText(message.content).then(() => toast("Copied to clipboard")).catch(() => toast("Copy is not available in this browser")); });
    messages.appendChild(row);
  }
  function showChat() {
    messages.innerHTML = "";
    const chat = current();
    welcome.classList.toggle("hidden", !!chat);
    if (chat) chat.messages.forEach(renderMessage);
    messages.scrollTop = messages.scrollHeight;
    renderHistory();
  }
  function renderHistory() {
    const list = $("historyList"); list.innerHTML = "";
    state.chats.slice(0,12).forEach(chat => {
      const button = document.createElement("button");
      button.className = "history-item"; button.textContent = chat.title || "New conversation";
      button.title = chat.title || "New conversation";
      button.addEventListener("click", () => { state.currentId = chat.id; showChat(); closeSidebar(); });
      list.appendChild(button);
    });
  }
  function newChat() { state.currentId = null; showChat(); input.focus(); }
  function persist() { const chat = current(); if (chat) ZenyaStorage.save(chat); renderHistory(); }
  function send() {
    const text = input.value.trim();
    if (!text || state.busy) return;
    let chat = current();
    if (!chat) {
      chat = { id: makeId(), title: text.slice(0,42), createdAt: Date.now(), messages: [] };
      state.currentId = chat.id; state.chats.unshift(chat);
    }
    chat.messages.push({ role:"user", content:text });
    input.value = ""; resizeInput(); welcome.classList.add("hidden");
    renderMessage(chat.messages[chat.messages.length - 1]); persist();
    state.busy = true; $("sendButton").disabled = true;
    const typing = document.createElement("article");
    typing.className = "message"; typing.innerHTML = '<div class="msg-avatar">Z</div><div class="msg-body"><div class="msg-name">ZENYA AI · DEMO</div><div class="typing"><i></i><i></i><i></i></div></div>';
    messages.appendChild(typing); messages.scrollTop = messages.scrollHeight;
    const response = ZenyaModels.answer(text, state.provider);
    setTimeout(() => {
      typing.remove();
      const item = { role:"assistant", content:response.text, provider:response.provider };
      chat.messages.push(item); renderMessage(item); persist();
      state.busy = false; $("sendButton").disabled = false; messages.scrollTop = messages.scrollHeight;
    }, 650 + Math.min(text.length * 8, 900));
  }
  function resizeInput() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight,160) + "px"; }
  function closeSidebar() { $("sidebar").classList.remove("open"); }
  function toggleTheme() { document.body.classList.toggle("light"); localStorage.setItem("zenya_theme", document.body.classList.contains("light") ? "light" : "dark"); }
  function openSettings() { $("settingsModal").classList.remove("hidden"); $("providerSelect").value = state.provider; }
  function closeSettings() { $("settingsModal").classList.add("hidden"); }
  $("sendButton").addEventListener("click", send);
  input.addEventListener("input", resizeInput);
  input.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } });
  $("newChat").addEventListener("click", newChat);
  $("showHistory").addEventListener("click", () => { toast("Select a conversation from Recent"); });
  $("clearHistory").addEventListener("click", () => { if (confirm("Clear all conversation history?")) { state.chats=[]; state.currentId=null; ZenyaStorage.clear(); showChat(); toast("History cleared"); } });
  $("settingsButton").addEventListener("click", openSettings);
  $("closeSettings").addEventListener("click", closeSettings);
  $("doneSettings").addEventListener("click", closeSettings);
  $("settingsModal").addEventListener("click", e => { if (e.target === $("settingsModal")) closeSettings(); });
  $("providerSelect").addEventListener("change", e => { state.provider=e.target.value; updateModelLabel(); toast("Demo provider changed"); });
  $("modelButton").addEventListener("click", () => $("modelMenu").classList.toggle("hidden"));
  document.querySelectorAll("[data-model]").forEach(button => button.addEventListener("click", () => {
    state.provider=button.dataset.model; $("providerSelect").value=state.provider; updateModelLabel(); $("modelMenu").classList.add("hidden"); toast("Switched to " + (state.provider==="openai"?"OpenAI":"Gemini") + " Demo");
  }));
  function updateModelLabel() { $("modelLabel").textContent=(state.provider==="openai"?"OpenAI":"Gemini")+" · Demo"; }
  document.addEventListener("click", e => { if (!$("modelButton").contains(e.target) && !$("modelMenu").contains(e.target)) $("modelMenu").classList.add("hidden"); });
  $("themeToggle").addEventListener("click", toggleTheme);
  $("modalTheme").addEventListener("click", toggleTheme);
  $("deleteData").addEventListener("click", () => { if (confirm("Permanently delete all local chats?")) { state.chats=[]; state.currentId=null; ZenyaStorage.clear(); showChat(); closeSettings(); toast("Local data deleted"); } });
  $("openSidebar").addEventListener("click", () => $("sidebar").classList.add("open"));
  $("closeSidebar").addEventListener("click", closeSidebar);
  document.querySelectorAll("[data-prompt]").forEach(button => button.addEventListener("click", () => { input.value=button.dataset.prompt; resizeInput(); send(); }));
  if (localStorage.getItem("zenya_theme")==="light") document.body.classList.add("light");
  updateModelLabel(); showChat();
})();