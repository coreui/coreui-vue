<template>
  <CChart
    ref="chartBubbleRef"
    type="bubble"
    :data="{
      datasets: [
        {
          label: 'First Dataset',
          data: [
            {
              x: 20,
              y: 30,
              r: 15,
            },
            {
              x: 40,
              y: 10,
              r: 10,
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
  />
</template>

<script setup>
import { CChart } from '@coreui/vue-chartjs'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { getStyle } from '@coreui/utils'

const chartBubbleRef = ref()

const handleColorSchemeChange = () => {
  const { chart } = chartBubbleRef.value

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
