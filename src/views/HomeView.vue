<template>
  <div>
    <h2>Home View....</h2>
  </div>
  <button @click="goAboutPage">about으로 이동</button>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const goAboutPage = () => {
  router.push('/about');
}

</script>

<style lang="scss" scoped>

</style>
