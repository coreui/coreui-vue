<template>
  <CChart
    ref="chartLineRef"
    type="line"
    :wrapper="false"
    :data="{
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
        {
          label: 'My First dataset',
          backgroundColor: 'rgba(220, 220, 220, 0.2)',
          borderColor: 'rgba(220, 220, 220, 1)',
          pointBackgroundColor: 'rgba(220, 220, 220, 1)',
          pointBorderColor: '#fff',
          data: [40, 20, 12, 39, 10, 40, 39],
        },
        {
          label: 'My Second dataset',
          backgroundColor: 'rgba(151, 187, 205, 0.2)',
          borderColor: 'rgba(151, 187, 205, 1)',
          pointBackgroundColor: 'rgba(151, 187, 205, 1)',
          pointBorderColor: '#fff',
          data: [50, 12, 28, 29, 7, 25, 12],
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

const chartLineRef = ref()

const handleColorSchemeChange = () => {
  const { chart } = chartLineRef.value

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
