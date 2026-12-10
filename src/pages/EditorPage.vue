<script setup lang="ts">
import { useEditorStore } from "@/stores/editor";

defineProps<{ cardId: string }>();

useEditorStore();
</script>

<template>
    <main class="editor-page"></main>
</template>
