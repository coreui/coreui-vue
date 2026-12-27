<script setup>
import { ref } from 'vue'
import { CFormInput } from '@coreui/vue'
import { numberMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref()
const raw = ref('')

useInputMask(field, {
  mask: numberMask({ currency: 'USD', min: 0 }),
  onValueChange: (state) => {
    raw.value = state.raw
  },
})
</script>

<template>
  <CFormInput
    id="inputMaskPrice"
    ref="field"
    type="text"
    label="Price in US dollars"
    inputmode="decimal"
  />
  <div class="mt-2">Raw value: {{ raw }}</div>
</template>
