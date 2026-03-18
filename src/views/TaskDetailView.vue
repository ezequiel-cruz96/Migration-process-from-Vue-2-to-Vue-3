<template>
  <section class="detail panel" v-if="task">
    <div class="detail__header">
      <div>
        <p class="detail__eyebrow">{{ task.area }}</p>
        <h2>{{ task.title }}</h2>
      </div>
      <button class="back" @click="$router.push('/')">Volver</button>
    </div>

    <div class="detail__content">
      <article>
        <h3>Descripción</h3>
        <p>{{ task.description }}</p>
      </article>

      <article>
        <h3>Checklist</h3>
        <ul>
          <li v-for="item in task.checklist" :key="item.id">
            {{ item.label }} - {{ item.done ? "done" : "todo" }}
          </li>
        </ul>
      </article>
    </div>

    <div class="detail__footer">
      <span>Owner: {{ task.owner }}</span>
      <span>Status: {{ task.status }}</span>
      <span>Updated: {{ task.updatedAt | shortDate }}</span>
    </div>
  </section>
</template>

<script>
import { mapState } from "vuex";

export default {
  name: "TaskDetailView",
  props: {
    id: {
      type: String,
      default: ""
    }
  },
  computed: {
    ...mapState({
      task: function getTask(state) {
        return state.selectedTask;
      }
    })
  },
  watch: {
    id: {
      immediate: true,
      handler(taskId) {
        this.$store.dispatch("fetchTask", taskId);
      }
    }
  }
};
</script>

<style scoped>
.detail {
  padding: 24px;
}

.detail__header,
.detail__footer {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}

.detail__eyebrow {
  margin: 0 0 8px;
  color: var(--accent);
  text-transform: uppercase;
  font-size: 0.82rem;
  font-weight: 700;
}

.detail__content {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 24px;
  margin: 24px 0;
}

h2,
h3 {
  margin-top: 0;
}

p,
li,
span {
  color: var(--muted);
  line-height: 1.6;
}

.back {
  border: 0;
  border-radius: 12px;
  background: var(--surface-strong);
  padding: 10px 14px;
  cursor: pointer;
}

@media (max-width: 768px) {
  .detail__header,
  .detail__content,
  .detail__footer {
    grid-template-columns: 1fr;
    display: grid;
  }
}
</style>
