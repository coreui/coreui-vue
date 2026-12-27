<script setup>
import { ref } from 'vue'
import { CFormInput } from '@coreui/vue'
import { useInputMask } from '@coreui/vue-input-mask'

const field = ref()

useInputMask(field, { mask: '0000 0000 0000 0000' })
</script>

<template>
  <CFormInput
    id="inputMaskCreditCard"
    ref="field"
    type="text"
    label="Card number, 16 digits"
    inputmode="numeric"
    autocomplete="cc-number"
  />
</template>
