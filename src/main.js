import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import i18n from "./i18n";

Vue.config.productionTip = false;

Vue.filter("shortDate", function shortDate(value) {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
});

new Vue({
  router,
  store,
  i18n,
  render: function renderApp(createElement) {
    return createElement(App);
  }
}).$mount("#app");
