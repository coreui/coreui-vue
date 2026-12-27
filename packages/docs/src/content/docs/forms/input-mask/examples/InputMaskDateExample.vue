<script setup>
import { ref } from 'vue'
import { CFormInput } from '@coreui/vue'
import { dateMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref()
const result = ref('')

useInputMask(field, {
  mask: dateMask({ format: 'MM/dd/yyyy', min: '1900-01-01' }),
  onValueChange: ({ complete, raw }) => {
    result.value = complete ? raw : ''
  },
})
</script>

<template>
  <CFormInput
    id="inputMaskDate"
    ref="field"
    type="text"
    label="Date of birth, MM/DD/YYYY"
    inputmode="decimal"
    autocomplete="bday"
  />
  <div class="mt-2">Raw value: {{ result }}</div>
</template>
