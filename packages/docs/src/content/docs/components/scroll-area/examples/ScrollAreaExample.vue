<script setup>
import { CScrollArea } from '@coreui/vue-scroll-area'
import '@coreui/scroll-area/styles.css'
</script>

<template>
  <CScrollArea
    aria-label="Project files"
    class="border rounded"
    orientation="vertical"
    visibility="auto"
    style="height: 12rem"
  >
    <ul class="list-group list-group-flush">
      <li class="list-group-item">Design brief.pdf</li>
      <li class="list-group-item">Cover photo.png</li>
      <li class="list-group-item">Budget.xlsx</li>
      <li class="list-group-item">Presentation.pptx</li>
      <li class="list-group-item">Meeting notes.docx</li>
      <li class="list-group-item">Interview.mp3</li>
      <li class="list-group-item">Brand assets.zip</li>
      <li class="list-group-item">Release notes.md</li>
    </ul>
  </CScrollArea>
</template>
