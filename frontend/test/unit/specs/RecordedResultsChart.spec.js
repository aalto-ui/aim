import { fillData } from '@/components/RecordedResultsChart'
import metricsConfig from '../../../../metrics.json'

describe('RecordedResultsChart', () => {
  it('keeps the tallest WAVE histogram bar close to the top of the chart', () => {
    const chartData = {}
    const chartOptions = {}
    const result = metricsConfig.metrics.m10.results[0]

    fillData({
      chartData,
      chartOptions,
      chartPlugins: {},
      results: { m10: [{ id: result.id, result, value: 0.5153 }] }
    })

    const bins = chartData[result.id].datasets[0].data
    const peakFrequency = Math.max(...bins)
    const yAxisMax = chartOptions[result.id].scales.yAxes[0].ticks.max
    expect(peakFrequency).to.be.above(0)
    expect(yAxisMax).to.be.above(peakFrequency)
    expect(yAxisMax).to.be.at.most(peakFrequency + Math.ceil(peakFrequency / 4))
  })
})
