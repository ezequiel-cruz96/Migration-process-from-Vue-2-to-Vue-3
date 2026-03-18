<template>
  <section class="dashboard">
    <div class="hero">
      <div>
        <h2 class="section-title">{{ $t("dashboard.title") }}</h2>
        <p class="section-copy">{{ $t("dashboard.copy") }}</p>
      </div>
      <button class="refresh" @click="reload">Actualizar</button>
    </div>

    <div class="kpi-grid">
      <article class="panel kpi">
        <strong>{{ totalTasks }}</strong>
        <span>Total tasks</span>
      </article>
      <article class="panel kpi">
        <strong>{{ doneTasks }}</strong>
        <span>Done</span>
      </article>
      <article class="panel kpi">
        <strong>{{ highPriority }}</strong>
        <span>Alta prioridad</span>
      </article>
    </div>

    <FilterBar v-model="localFilters" />

    <p v-if="error" class="error">{{ error }}</p>

    <div class="task-grid">
      <TaskCard
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @advance="advanceTask"
      />
    </div>

    <p v-if="!loading && !tasks.length" class="empty-state">
      No hay resultados para los filtros seleccionados.
    </p>
  </section>
</template>

<script>
import { mapGetters, mapState } from "vuex";
import FilterBar from "@/components/FilterBar.vue";
import TaskCard from "@/components/TaskCard.vue";

export default {
  name: "DashboardView",
  components: {
    FilterBar,
    TaskCard
  },
  data() {
    return {
      localFilters: Object.assign({}, this.$store.state.filters),
      localStatuses: {}
    };
  },
  computed: {
    ...mapState(["loading", "error"]),
    ...mapGetters(["visibleTasks"]),
    tasks() {
      return this.visibleTasks;
    },
    totalTasks() {
      return this.tasks.length;
    },
    doneTasks() {
      return this.tasks.filter(function countDone(task) {
        return task.status === "done";
      }).length;
    },
    highPriority() {
      return this.tasks.filter(function countHigh(task) {
        return task.priority === "high";
      }).length;
    }
  },
  watch: {
    localFilters: {
      deep: true,
      handler(newValue) {
        this.$store.dispatch("applyFilters", newValue);
      }
    }
  },
  async created() {
    await this.$store.dispatch("bootstrap");
    this.$i18n.locale = this.$store.state.preferences.locale;
  },
  methods: {
    reload() {
      this.$store.dispatch("bootstrap");
    },
    async advanceTask(task) {
      const nextStatusMap = {
        todo: "doing",
        doing: "done",
        done: "todo"
      };

      const nextStatus = nextStatusMap[task.status];
      this.$set(this.localStatuses, task.id, nextStatus);
      await this.$store.dispatch("changeTaskStatus", {
        id: task.id,
        status: nextStatus
      });
    }
  }
};
</script>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.hero {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 16px;
}

.refresh {
  border: 0;
  border-radius: 12px;
  padding: 12px 14px;
  background: var(--accent);
  color: white;
  cursor: pointer;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.kpi {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.kpi strong {
  font-size: 2rem;
}

.task-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.error {
  margin: 0;
  padding: 14px;
  border-radius: 14px;
  background: #ffedd5;
  color: var(--danger);
}

.empty-state {
  margin: 0;
  color: var(--muted);
}

@media (max-width: 960px) {
  .kpi-grid,
  .task-grid {
    grid-template-columns: 1fr;
  }

  .hero {
    flex-direction: column;
    align-items: start;
  }
}
</style>
