<template>
  <section class="stack">
    <header class="hero"><h1>Minha área</h1><p>Acompanhe suas inscrições e consulte seu perfil.</p></header>
    <nav class="row" aria-label="Área do aluno">
      <RouterLink class="button secondary" :to="{ name: 'inscricoes' }">Cursos</RouterLink>
      <RouterLink class="button secondary" :to="{ name: 'perfil' }">Perfil</RouterLink>
    </nav>
    <RouterView />
  </section>
</template>
<style scoped>
.router-link-exact-active { outline: 2px solid var(--accent); outline-offset: 1px; }
</style>
