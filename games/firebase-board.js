// Shared leaderboard for the public website (outside claude.ai).
// Tiny Tycoon asks window.claude.use("db") and use("user") for its online board. On claude.ai the
// artifact host provides those. Here we provide the same two things with Firebase instead:
// an anonymous sign-in (so each browser can only change its own scores) and the Firestore database.
(function () {
  if (window.claude || !window.FIREBASE_CONFIG) return;
  const V = "10.14.1", BASE = "https://www.gstatic.com/firebasejs/" + V + "/";
  const load = src => new Promise((ok, bad) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s);
  });
  const timeout = (p, ms) => Promise.race([p, new Promise((_, bad) => setTimeout(() => bad(new Error("timeout")), ms))]);
  const ready = timeout((async () => {
    await load(BASE + "firebase-app-compat.js");
    await Promise.all([load(BASE + "firebase-auth-compat.js"), load(BASE + "firebase-firestore-compat.js")]);
    const app = firebase.initializeApp(window.FIREBASE_CONFIG);
    const auth = app.auth();
    const cred = auth.currentUser ? { user: auth.currentUser } : await auth.signInAnonymously();
    return { db: app.firestore(), uid: cred.user.uid };
  })(), 12000);
  ready.catch(() => {});
  window.claude = {
    use: async name => {
      const r = await ready.catch(() => null);
      if (!r) return null;
      if (name === "db") return r.db;
      if (name === "user") return { id: async () => r.uid };
      return null;
    }
  };
})();
