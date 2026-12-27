<script setup>
import { CScrollArea } from '@coreui/vue-scroll-area'
import '@coreui/scroll-area/styles.css'
</script>

<template>
  <CScrollArea
    aria-label="Months"
    class="border rounded"
    visibility="auto"
    orientation="horizontal"
    style="height: 5rem"
  >
    <div class="d-flex gap-2 p-2" style="width: max-content">
      <span class="border rounded px-4 py-2">January</span>
      <span class="border rounded px-4 py-2">February</span>
      <span class="border rounded px-4 py-2">March</span>
      <span class="border rounded px-4 py-2">April</span>
      <span class="border rounded px-4 py-2">May</span>
      <span class="border rounded px-4 py-2">June</span>
      <span class="border rounded px-4 py-2">July</span>
      <span class="border rounded px-4 py-2">August</span>
      <span class="border rounded px-4 py-2">September</span>
      <span class="border rounded px-4 py-2">October</span>
      <span class="border rounded px-4 py-2">November</span>
      <span class="border rounded px-4 py-2">December</span>
    </div>
  </CScrollArea>
</template>
