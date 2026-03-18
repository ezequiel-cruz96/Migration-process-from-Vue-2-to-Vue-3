import Vue from "vue";
import Vuex from "vuex";
import {
  getPreferences,
  getStats,
  getTask,
  getTasks,
  savePreferences,
  updateTaskStatus
} from "@/services/api";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    filters: {
      status: "all",
      priority: "all",
      search: ""
    },
    tasks: [],
    stats: null,
    selectedTask: null,
    preferences: {
      locale: "es",
      compactMode: false,
      showDoneTasks: true
    },
    loading: false,
    error: ""
  },
  getters: {
    visibleTasks(state) {
      if (state.preferences.showDoneTasks) {
        return state.tasks;
      }

      return state.tasks.filter(function hideDone(task) {
        return task.status !== "done";
      });
    }
  },
  mutations: {
    setLoading(state, value) {
      state.loading = value;
    },
    setError(state, value) {
      state.error = value;
    },
    setFilters(state, filters) {
      state.filters = filters;
    },
    setTasks(state, tasks) {
      state.tasks = tasks;
    },
    setStats(state, stats) {
      state.stats = stats;
    },
    setSelectedTask(state, task) {
      state.selectedTask = task;
    },
    setPreferences(state, preferences) {
      state.preferences = Object.assign({}, state.preferences, preferences);
    },
    patchTaskStatus(state, payload) {
      const task = state.tasks.find(function findTask(item) {
        return item.id === payload.id;
      });

      if (task) {
        task.status = payload.status;
        task.updatedAt = payload.updatedAt;
      }

      if (state.selectedTask && state.selectedTask.id === payload.id) {
        state.selectedTask = Object.assign({}, state.selectedTask, payload);
      }
    }
  },
  actions: {
    async bootstrap({ dispatch }) {
      await Promise.all([dispatch("fetchTasks"), dispatch("fetchStats"), dispatch("fetchPreferences")]);
    },
    async fetchTasks({ commit, state }) {
      commit("setLoading", true);
      commit("setError", "");

      try {
        const response = await getTasks(state.filters);
        commit("setTasks", response.data);
      } catch (error) {
        commit("setError", "No fue posible cargar las tareas.");
      } finally {
        commit("setLoading", false);
      }
    },
    async fetchStats({ commit }) {
      try {
        const response = await getStats();
        commit("setStats", response.data);
      } catch (error) {
        commit("setError", "No fue posible cargar las métricas.");
      }
    },
    async fetchTask({ commit }, taskId) {
      commit("setError", "");

      try {
        const response = await getTask(taskId);
        commit("setSelectedTask", response.data);
      } catch (error) {
        commit("setError", "No fue posible cargar el detalle de la tarea.");
      }
    },
    async fetchPreferences({ commit }) {
      try {
        const response = await getPreferences();
        commit("setPreferences", response.data);
      } catch (error) {
        commit("setError", "No fue posible cargar las preferencias.");
      }
    },
    async applyFilters({ commit, dispatch }, filters) {
      commit("setFilters", filters);
      await dispatch("fetchTasks");
    },
    async changeTaskStatus({ commit }, payload) {
      const response = await updateTaskStatus(payload.id, payload.status);
      commit("patchTaskStatus", response.data);
    },
    async persistPreferences({ commit }, preferences) {
      const response = await savePreferences(preferences);
      commit("setPreferences", response.data);
    }
  }
});
