<template>
  <section class="settings panel">
    <div>
      <h2 class="section-title">{{ $t("settings.title") }}</h2>
      <p class="section-copy">{{ $t("settings.copy") }}</p>
    </div>

    <form class="settings-form" @submit.prevent="save">
      <label class="setting-row">
        <span>Locale por defecto</span>
        <select v-model="form.locale">
          <option value="es">Español</option>
          <option value="en">English</option>
        </select>
      </label>

      <label class="setting-row">
        <span>Vista compacta</span>
        <input v-model="form.compactMode" type="checkbox" />
      </label>

      <label class="setting-row">
        <span>Mostrar tareas terminadas</span>
        <input v-model="form.showDoneTasks" type="checkbox" />
      </label>

      <button type="submit">Guardar preferencias</button>
    </form>
  </section>
</template>

<script>
export default {
  name: "SettingsView",
  data() {
    return {
      form: Object.assign({}, this.$store.state.preferences)
    };
  },
  methods: {
    async save() {
      await this.$store.dispatch("persistPreferences", this.form);
      this.$i18n.locale = this.form.locale;
      this.$router.push("/");
    }
  }
};
</script>

<style scoped>
.settings {
  padding: 24px;
}

.settings-form {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.setting-row {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
}

button {
  width: fit-content;
  border: 0;
  border-radius: 12px;
  padding: 12px 16px;
  background: var(--accent);
  color: white;
  cursor: pointer;
}
</style>
