<template>
  <v-container>
    <v-row>
      <v-col>
        <v-card>
          <v-img :src="post.image" height="400px"></v-img>
          <v-card-title>{{ post.title }}</v-card-title>
          <v-card-subtitle>{{ post.createdAt }}</v-card-subtitle>
          <v-card-text>{{ post.content }}</v-card-text>
        </v-card>

        <v-divider class="my-4"></v-divider>

        <v-card>
          <v-card-title>Comments</v-card-title>
          <v-list>
            <v-list-item v-for="comment in comments" :key="comment.id">
              <v-list-item-title>{{ comment.author }}</v-list-item-title>
              <v-list-item-subtitle>{{ comment.text }}</v-list-item-subtitle>
            </v-list-item>
          </v-list>

          <v-card-actions>
            <v-textarea
              v-model="newComment"
              label="Add a comment"
              rows="2"
            ></v-textarea>
            <v-btn color="primary" @click="addComment">Comment</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { doc, getDoc, collection, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore'
import { useFirestore, useCurrentUser } from 'vuefire'

const db = useFirestore()
const route = useRoute()
const postId = route.params.id
const post = ref({})
const comments = ref([])
const newComment = ref('')
const user = useCurrentUser()

onMounted(async () => {
  const postDoc = await getDoc(doc(db, 'posts', postId))
  post.value = postDoc.data()

  const commentsQuery = collection(db, 'posts', postId, 'comments')
  onSnapshot(commentsQuery, (snapshot) => {
    comments.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  })
})

const addComment = async () => {
  if (newComment.value.trim() !== '' && user.value) {
    await addDoc(collection(db, 'posts', postId, 'comments'), {
      text: newComment.value,
      author: user.value.displayName || 'Anonymous',
      createdAt: serverTimestamp()
    })
    newComment.value = ''
  }
}
</script>
