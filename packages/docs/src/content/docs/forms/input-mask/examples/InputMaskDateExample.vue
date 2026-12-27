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
    if (complete) {
      result.value = `Raw value: ${raw}`
    } else {
      result.value = raw.length === 10 ? 'This date does not exist or is before 1900' : ''
    }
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
    aria-describedby="inputMaskDateResult"
  />
  <output id="inputMaskDateResult" class="d-block mt-2">{{ result }}</output>
</template>
