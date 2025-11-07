<template>
  <div>
    <v-app-bar
      scroll-behavior="collapse elevate"
      height="260"
      image="https://yt3.googleusercontent.com/oC1rkK0l24-76YotQMacPmNgkgzDHrl7t8nVSHxO_akiXzDEFKlMH6968Q_QM18_EBd7lUG69A=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj">
      <template v-slot:img>
        <v-img
            gradient="to top right, rgba(19,84,122,.8), rgba(128,208,199,.8)"
          ></v-img>     
      </template>

      <template v-slot:prepend>
        <v-app-bar-nav-icon @click.stop="drawer = !drawer" v-if="$vuetify.display.mobile" color="white"></v-app-bar-nav-icon>
      </template>

      <v-spacer></v-spacer>

      <div v-if="!$vuetify.display.mobile">
        <v-btn variant="primary" color="white">Home</v-btn>
        <v-btn variant="secondary" color="white">Videos</v-btn>
        <v-btn variant="primary" color="white">About</v-btn>
      </div>


      <template v-slot:append>
        <v-btn icon color="white">
          <v-icon>mdi-dots-vertical</v-icon>
        </v-btn>
      </template>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer" temporary color="background">
      <v-list>
        <v-list-item prepend-icon="mdi-home" title="Home"></v-list-item>
        <v-list-item prepend-icon="mdi-video" title="Videos"></v-list-item>
        <v-list-item prepend-icon="mdi-information" title="About"></v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const drawer = ref(false)
</script>
