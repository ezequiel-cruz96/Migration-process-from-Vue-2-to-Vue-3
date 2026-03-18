import Vue from "vue";
import VueI18n from "vue-i18n";

Vue.use(VueI18n);

const messages = {
  es: {
    appTitle: "Migration Lab",
    appSubtitle: "Panel legado en Vue 2 para migrar a Vue 3",
    nav: {
      dashboard: "Tablero",
      stats: "Equipo",
      settings: "Ajustes"
    },
    dashboard: {
      title: "Tareas activas",
      copy: "Una vista típica de operaciones con filtros, KPIs y acciones rápidas."
    },
    settings: {
      title: "Preferencias",
      copy: "Persistidas en el backend con una API simple."
    }
  },
  en: {
    appTitle: "Migration Lab",
    appSubtitle: "Legacy Vue 2 dashboard to migrate into Vue 3",
    nav: {
      dashboard: "Dashboard",
      stats: "Team",
      settings: "Settings"
    },
    dashboard: {
      title: "Active tasks",
      copy: "A typical operations view with filters, KPIs and quick actions."
    },
    settings: {
      title: "Preferences",
      copy: "Persisted on the backend through a simple API."
    }
  }
};

export default new VueI18n({
  locale: "es",
  fallbackLocale: "en",
  messages
});
