<template>
  <section class="stats-view">
    <div>
      <h2 class="section-title">Estado del equipo</h2>
      <p class="section-copy">
        Esta pantalla usa datos agregados del backend para validar navegación y estado global.
      </p>
    </div>

    <div class="stats-grid" v-if="stats">
      <article class="panel stat-card">
        <strong>{{ stats.completedThisWeek }}</strong>
        <span>Completadas esta semana</span>
      </article>
      <article class="panel stat-card">
        <strong>{{ stats.blocked }}</strong>
        <span>Bloqueadas</span>
      </article>
      <article class="panel stat-card">
        <strong>{{ stats.leadTimeDays }}</strong>
        <span>Lead time promedio</span>
      </article>
    </div>

    <article class="panel team-list" v-if="stats">
      <h3>Capacidad por squad</h3>
      <ul>
        <li v-for="team in stats.teams" :key="team.name">
          <span>{{ team.name }}</span>
          <span>{{ team.open }}/{{ team.capacity }} abiertas</span>
        </li>
      </ul>
    </article>
  </section>
</template>

<script>
import { mapState } from "vuex";

export default {
  name: "TeamStatsView",
  computed: {
    ...mapState(["stats"])
  },
  created() {
    if (!this.stats) {
      this.$store.dispatch("fetchStats");
    }
  }
};
</script>

<style scoped>
.stats-view {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.stat-card,
.team-list {
  padding: 20px;
}

.stat-card strong {
  display: block;
  font-size: 2rem;
  margin-bottom: 8px;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--border);
}

li:last-child {
  border-bottom: 0;
}

@media (max-width: 860px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
