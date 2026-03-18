import Vue from "vue";
import Router from "vue-router";
import DashboardView from "@/views/DashboardView.vue";
import TaskDetailView from "@/views/TaskDetailView.vue";
import TeamStatsView from "@/views/TeamStatsView.vue";
import SettingsView from "@/views/SettingsView.vue";

Vue.use(Router);

export default new Router({
  mode: "history",
  routes: [
    {
      path: "/",
      name: "dashboard",
      component: DashboardView
    },
    {
      path: "/tasks/:id",
      name: "task-detail",
      component: TaskDetailView,
      props: true
    },
    {
      path: "/stats",
      name: "stats",
      component: TeamStatsView
    },
    {
      path: "/settings",
      name: "settings",
      component: SettingsView
    }
  ]
});
