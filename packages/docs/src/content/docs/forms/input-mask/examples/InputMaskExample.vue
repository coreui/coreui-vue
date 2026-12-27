<script setup>
import { ref } from 'vue'
import { CFormInput } from '@coreui/vue'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref()
const raw = ref('')

useInputMask(field, {
  mask: '+1 (000) 000-0000',
  onValueChange: (state) => {
    raw.value = state.raw
  },
})
</script>

<template>
  <CFormInput
    id="inputMaskPhone"
    ref="field"
    type="tel"
    label="Phone number, 10 digits"
    autocomplete="tel"
  />
  <div class="mt-2">Raw value: {{ raw }}</div>
</template>
