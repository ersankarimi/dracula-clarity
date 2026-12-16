<script setup lang="ts">
import { computed, ref } from "vue";

// Lavender comments remain readable without competing with code.
const name = ref("Dracula Clarity");
const greeting = computed(() => `Welcome to ${name.value}`);
</script>

<template>
  <section class="rounded-xl p-6">
    <h1>{{ greeting }}</h1>
    <p>Layered charcoal surfaces, bright labels, and vivid accents.</p>
    <button :title="name" @click="name = 'Zed'">
      Explore
    </button>
  </section>
</template>
