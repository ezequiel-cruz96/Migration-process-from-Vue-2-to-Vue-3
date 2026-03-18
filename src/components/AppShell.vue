<template>
  <header class="shell panel">
    <div class="brand">
      <span class="eyebrow">Vue 2 + Node 14</span>
      <h1>{{ $t("appTitle") }}</h1>
      <p>{{ $t("appSubtitle") }}</p>
    </div>

    <nav class="nav">
      <router-link exact to="/" class="nav-link">{{ $t("nav.dashboard") }}</router-link>
      <router-link to="/stats" class="nav-link">{{ $t("nav.stats") }}</router-link>
      <router-link to="/settings" class="nav-link">{{ $t("nav.settings") }}</router-link>
    </nav>

    <div class="locale-box">
      <label for="locale">Locale</label>
      <select id="locale" :value="currentLocale" @change="changeLocale($event.target.value)">
        <option value="es">ES</option>
        <option value="en">EN</option>
      </select>
    </div>
  </header>
</template>

<script>
export default {
  name: "AppShell",
  computed: {
    currentLocale() {
      return this.$store.state.preferences.locale || this.$i18n.locale;
    }
  },
  methods: {
    changeLocale(locale) {
      this.$i18n.locale = locale;
      this.$store.commit("setPreferences", { locale: locale });
    }
  }
};
</script>

<style scoped>
.shell {
  max-width: 1180px;
  margin: 18px auto 0;
  padding: 20px;
  display: grid;
  grid-template-columns: 1.7fr 1fr auto;
  gap: 18px;
  align-items: center;
}

.eyebrow {
  display: inline-flex;
  padding: 6px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

h1 {
  margin: 12px 0 4px;
  font-size: 2rem;
}

p {
  margin: 0;
  color: var(--muted);
}

.nav {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.nav-link {
  padding: 12px 16px;
  border-radius: 999px;
  color: var(--muted);
  transition: 160ms ease;
}

.nav-link.router-link-exact-active,
.nav-link.router-link-active {
  background: var(--text);
  color: white;
}

.locale-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-self: end;
}

select {
  min-width: 88px;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 12px;
  background: white;
}

@media (max-width: 900px) {
  .shell {
    grid-template-columns: 1fr;
  }

  .nav {
    justify-content: flex-start;
    overflow-x: auto;
  }

  .locale-box {
    justify-self: start;
  }
}
</style>
