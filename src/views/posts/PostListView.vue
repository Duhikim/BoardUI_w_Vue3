<template>
  <div>
    <h2>여기에 게시글 목록을 띄울 거임</h2>
    <div v-for="post in posts" :key="post.id">
      <PostItemCardView
      :title="post.title"
      :content="post.content"
      :createAt="post.createAt"
      @click="goPage(post.id)" >
      </PostItemCardView>
    </div>



  </div>

</template>

<script setup>
import PostItemCardView from './PostItemCardView.vue';
import { getPosts } from '@/api/posts'
import { useRouter } from 'vue-router';
const posts = getPosts();
const router = useRouter();

function goPage(id){
  router.push(`/posts/${id}`);
}
</script>

<style lang="scss" scoped>

</style>
