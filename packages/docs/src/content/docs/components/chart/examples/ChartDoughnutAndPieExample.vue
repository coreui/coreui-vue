<template>
  <CChart
    ref="chartDoughnutRef"
    type="doughnut"
    :data="{
      labels: ['VueJs', 'EmberJs', 'ReactJs', 'AngularJs'],
      datasets: [
        {
          backgroundColor: ['#41B883', '#E46651', '#00D8FF', '#DD1B16'],
          data: [40, 20, 80, 10],
        },
      ],
    }"
    :options="{
      plugins: {
        legend: {
          labels: {
            color: getStyle('--cui-body-color'),
          },
        },
      },
    }"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { getStyle } from '@coreui/utils'

const chartDoughnutRef = ref()

const handleColorSchemeChange = () => {
  const { chart } = chartDoughnutRef.value

  chart.options.plugins.legend.labels.color = getStyle('--cui-body-color')
  chart.update()
}

onMounted(() => {
  document.documentElement.addEventListener('ColorSchemeChange', handleColorSchemeChange)
})

onBeforeUnmount(() => {
  document.documentElement.removeEventListener('ColorSchemeChange', handleColorSchemeChange)
})
</script>
