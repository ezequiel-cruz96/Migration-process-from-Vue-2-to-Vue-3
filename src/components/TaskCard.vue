<template>
  <article class="panel task-card">
    <div class="task-card__top">
      <div>
        <p class="task-card__area">{{ task.area }}</p>
        <h3>{{ task.title }}</h3>
      </div>

      <span class="badge" :class="statusClass">{{ task.status }}</span>
    </div>

    <p class="task-card__copy">{{ task.description }}</p>

    <div class="meta">
      <span>Owner: {{ task.owner }}</span>
      <span>Priority: {{ task.priority }}</span>
      <span>Updated: {{ task.updatedAt | shortDate }}</span>
    </div>

    <div class="actions">
      <button class="ghost" @click="$router.push('/tasks/' + task.id)">Ver detalle</button>
      <button class="solid" @click="$emit('advance', task)">
        {{ nextLabel }}
      </button>
    </div>
  </article>
</template>

<script>
export default {
  name: "TaskCard",
  props: {
    task: {
      type: Object,
      required: true
    }
  },
  computed: {
    nextLabel() {
      if (this.task.status === "todo") {
        return "Mover a doing";
      }

      if (this.task.status === "doing") {
        return "Marcar done";
      }

      return "Reabrir";
    },
    statusClass() {
      return "badge--" + this.task.status;
    }
  }
};
</script>

<style scoped>
.task-card {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.task-card__top {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.task-card__area {
  margin: 0 0 6px;
  color: var(--accent);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.78rem;
}

h3 {
  margin: 0;
}

.task-card__copy {
  margin: 0;
  color: var(--muted);
  line-height: 1.5;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: var(--muted);
  font-size: 0.9rem;
}

.actions {
  display: flex;
  gap: 12px;
}

.badge {
  align-self: flex-start;
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
}

.badge--todo {
  background: #fef3c7;
  color: #92400e;
}

.badge--doing {
  background: #dbeafe;
  color: #1d4ed8;
}

.badge--done {
  background: #dcfce7;
  color: #166534;
}

button {
  border: 0;
  border-radius: 12px;
  padding: 11px 14px;
  cursor: pointer;
}

.ghost {
  background: var(--surface-strong);
}

.solid {
  background: var(--text);
  color: white;
}
</style>
