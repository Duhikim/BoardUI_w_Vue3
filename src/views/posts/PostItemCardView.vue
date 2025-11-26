<template>
  <div>
    <h5>{{ title }}</h5>
    <p>{{ content }}</p>
    <p>{{ createdAt }}</p>
  </div>
</template>

<script setup>
defineProps({
  title : {
    type: String,
  required: true,
  },
  content: {
  content: String,
  },
  createdAt: {
  type: [String,  Number, Date]
  }
}
)
</script>

<style lang="scss" scoped>

</style>
