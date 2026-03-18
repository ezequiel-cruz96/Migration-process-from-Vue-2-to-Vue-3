<template>
  <div id="app" class="app-shell">
    <AppShell />
    <main class="page-content">
      <router-view />
    </main>
  </div>
</template>

<script>
import AppShell from "@/components/AppShell.vue";

export default {
  name: "App",
  components: {
    AppShell
  }
};
</script>

<style>
:root {
  --bg: #f4f0e8;
  --surface: #fffdf8;
  --surface-strong: #efe6d9;
  --text: #1f2a2f;
  --muted: #5f6b70;
  --accent: #0f766e;
  --accent-soft: #d9f1ee;
  --danger: #c2410c;
  --border: #dccfbe;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: "Segoe UI", sans-serif;
  background:
    radial-gradient(circle at top, rgba(15, 118, 110, 0.18), transparent 35%),
    linear-gradient(180deg, #f9f5ef 0%, var(--bg) 100%);
  color: var(--text);
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
select,
textarea {
  font: inherit;
}

.page-content {
  max-width: 1180px;
  margin: 0 auto;
  padding: 32px 20px 40px;
}

.panel {
  background: rgba(255, 253, 248, 0.92);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: 0 18px 60px rgba(55, 52, 46, 0.08);
}

.section-title {
  margin: 0 0 8px;
  font-size: 1.4rem;
}

.section-copy {
  margin: 0;
  color: var(--muted);
  line-height: 1.5;
}

@media (max-width: 768px) {
  .page-content {
    padding: 24px 14px 32px;
  }
}
</style>
