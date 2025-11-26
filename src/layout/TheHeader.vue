<template>
  <nav class="navbar navbar-expand-sm navbar-dark bg-primary">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">BoardMaster</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
        <div class="navbar-nav">
          <li class="navitem">
            <!-- <a class="nav-link active" aria-current="page" href="/">Home</a> -->
            <RouterLink class="nav-link active" aria-current="page" to="/">Home</RouterLink>
          </li>
          <li class="navitem">
            <!-- <a class="nav-link active" aria-current="page" href="/about">About</a> -->
             <RouterLink class="nav-link active" aria-current="page" to="/about">About</RouterLink>
          </li>
          <li class="navitem">
            <!-- <a class="nav-link active" aria-current="page" href="/header">Board</a> -->
             <RouterLink class="nav-link active" aria-current="page" to="/posts">Board</RouterLink>
          </li>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
</script>

<style lang="scss" scoped>

</style>
