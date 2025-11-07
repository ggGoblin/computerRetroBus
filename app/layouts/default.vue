<template>
  <v-app>
    <navbar />
    <v-main class="main-background">
      <v-container>
        <v-sheet>
        <slot />
      </v-sheet>
      </v-container>
    </v-main>
  </v-app>
</template>

<style>
.main-background {
  background: repeating-linear-gradient(
      45deg,
      transparent,
      transparent 35px,
      rgba(255, 255, 255, 0.1) 35px,
      rgba(255, 255, 255, 0.1) 70px
    ),
    linear-gradient(to right, #6a11cb 0%, #2575fc 100%);
}
</style>
