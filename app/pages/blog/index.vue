<template>
  <v-container>
    <v-row>
      <v-col v-for="post in posts" :key="post.id" cols="12" md="6" lg="4">
        <v-card>
          <v-img :src="post.image" height="200px"></v-img>
          <v-card-title>{{ post.title }}</v-card-title>
          <v-card-subtitle>{{ post.createdAt }}</v-card-subtitle>
          <v-card-text>{{ post.content }}</v-card-text>
          <v-card-actions>
            <v-btn color="primary" :to="`/blog/${post.id}`">Read More</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { useFirestore } from 'vuefire'

const db = useFirestore()
const posts = ref([])

onMounted(() => {
  const postsQuery = query(collection(db, 'posts'), orderBy('createdAt', 'desc'))
  onSnapshot(postsQuery, (snapshot) => {
    posts.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
})
</script>
