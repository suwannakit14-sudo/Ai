/* Local-only conversation storage. Nothing is uploaded to a server. */
const ZenyaStorage = (() => {
  const KEY = "zenya_ai_chats_v1";
  const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch { return []; }
  };
  const write = chats => localStorage.setItem(KEY, JSON.stringify(chats));
  return {
    all: read,
    save(chat) {
      const chats = read();
      const index = chats.findIndex(item => item.id === chat.id);
      if (index >= 0) chats[index] = chat; else chats.unshift(chat);
      write(chats.slice(0, 60));
    },
    remove(id) { write(read().filter(chat => chat.id !== id)); },
    clear() { localStorage.removeItem(KEY); }
  };
})();
