<template>
  <CChart
    ref="chartBarRef"
    type="bar"
    :data="{
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
        {
          label: 'GitHub Commits',
          backgroundColor: '#f87979',
          data: [40, 20, 12, 39, 10, 40, 39, 80, 40],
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
      scales: {
        x: {
          grid: {
            color: getStyle('--cui-border-color-translucent'),
          },
          ticks: {
            color: getStyle('--cui-body-color'),
          },
        },
        y: {
          grid: {
            color: getStyle('--cui-border-color-translucent'),
          },
          ticks: {
            color: getStyle('--cui-body-color'),
          },
        },
      },
    }"
    labels="months"
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { getStyle } from '@coreui/utils'

const chartBarRef = ref()

const handleColorSchemeChange = () => {
  const { chart } = chartBarRef.value

  chart.options.plugins.legend.labels.color = getStyle('--cui-body-color')
  chart.options.scales.x.grid.color = getStyle('--cui-border-color-translucent')
  chart.options.scales.x.ticks.color = getStyle('--cui-body-color')
  chart.options.scales.y.grid.color = getStyle('--cui-border-color-translucent')
  chart.options.scales.y.ticks.color = getStyle('--cui-body-color')
  chart.update()
}

onMounted(() => {
  document.documentElement.addEventListener('ColorSchemeChange', handleColorSchemeChange)
})

onBeforeUnmount(() => {
  document.documentElement.removeEventListener('ColorSchemeChange', handleColorSchemeChange)
})
</script>
