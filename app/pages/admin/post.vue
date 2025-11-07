<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Create New Post</h1>
        <v-form @submit.prevent="createPost">
          <v-text-field v-model="title" label="Title"/>
          <v-textarea v-model="content" label="Content"/>
          <v-file-input v-model="image" label="Image"/>
          <v-btn type="submit" color="primary">Create Post</v-btn>
        </v-form>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'
import { useFirestore, useFirebaseStorage } from 'vuefire'

const db = useFirestore()
const storage = useFirebaseStorage()

const title = ref('')
const content = ref('')
const image = ref(null)

const createPost = async () => {
  if (title.value.trim() !== '' && content.value.trim() !== '' && image.value) {
    const imageName = `${Date.now()}-${image.value[0].name}`;
    const imageFileRef = storageRef(storage, imageName);
    await uploadBytes(imageFileRef, image.value[0]);

    const imageUrl = await getDownloadURL(imageFileRef);

    await addDoc(collection(db, 'posts'), {
      title: title.value,
      content: content.value,
      image: imageUrl,
      createdAt: serverTimestamp()
    })

    title.value = ''
    content.value = ''
    image.value = null
  }
}
</script>
