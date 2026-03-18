<template>
  <section class="panel filter-bar">
    <div class="field">
      <label for="search">Buscar</label>
      <input
        id="search"
        :value="value.search"
        placeholder="Checkout, docs, test..."
        @input="emitFilter('search', $event.target.value)"
      />
    </div>

    <div class="field">
      <label for="status">Estado</label>
      <select id="status" :value="value.status" @change="emitFilter('status', $event.target.value)">
        <option value="all">Todos</option>
        <option value="todo">Pendiente</option>
        <option value="doing">En progreso</option>
        <option value="done">Hecha</option>
      </select>
    </div>

    <div class="field">
      <label for="priority">Prioridad</label>
      <select id="priority" :value="value.priority" @change="emitFilter('priority', $event.target.value)">
        <option value="all">Todas</option>
        <option value="high">Alta</option>
        <option value="medium">Media</option>
        <option value="low">Baja</option>
      </select>
    </div>
  </section>
</template>

<script>
export default {
  name: "FilterBar",
  props: {
    value: {
      type: Object,
      required: true
    }
  },
  methods: {
    emitFilter(field, newValue) {
      this.$emit(
        "input",
        Object.assign({}, this.value, {
          [field]: newValue
        })
      );
    }
  }
};
</script>

<style scoped>
.filter-bar {
  padding: 18px;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 14px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  font-size: 0.88rem;
  color: var(--muted);
}

input,
select {
  min-height: 44px;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 10px 12px;
  background: white;
}

@media (max-width: 768px) {
  .filter-bar {
    grid-template-columns: 1fr;
  }
}
</style>
