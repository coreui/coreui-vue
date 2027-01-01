<template>
  <CChart
    ref="chartScatterRef"
    type="scatter"
    :data="{
      datasets: [
        {
          label: 'Scatter Dataset',
          data: [
            {
              x: -10,
              y: 0,
            },
            {
              x: 0,
              y: 10,
            },
            {
              x: 10,
              y: 5,
            },
            {
              x: 0.5,
              y: 5.5,
            },
          ],
          backgroundColor: 'rgb(255, 99, 132)',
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
          position: 'bottom',
          ticks: {
            color: getStyle('--cui-body-color'),
          },
          type: 'linear',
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
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { getStyle } from '@coreui/utils'

const chartScatterRef = ref()

const handleColorSchemeChange = () => {
  const { chart } = chartScatterRef.value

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
