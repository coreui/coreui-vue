<template>
  <div class="d-flex flex-wrap align-items-center gap-3">
    <CButton color="primary">
      <CIcon :icon="cilCloudDownload" class="me-2" />
      Download
    </CButton>
    <CIcon :icon="cilWarning" size="xl" title="Warning" />
    <CButton color="danger">
      <CIcon :icon="cilTrash" title="Delete" />
    </CButton>
  </div>
</template>

<script setup>
import { CButton } from '@coreui/vue'
import { CIcon } from '@coreui/icons-vue'
import { cilCloudDownload, cilTrash, cilWarning } from '@coreui/icons'
</script>
