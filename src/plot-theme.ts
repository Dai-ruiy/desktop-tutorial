import { ColorType, type IChartApi } from 'lightweight-charts'

// Updating colors on the chart keeps the current zoom, cursor and selected period.
export function followTheme(chart: IChartApi) {
  const update = () => {
    const dark = document.documentElement.classList.contains('night')
    const line = dark ? '#2b3c40' : '#ecf2f1'
    chart.applyOptions({
      layout: {
        background: { type: ColorType.Solid, color: dark ? '#162226' : '#ffffff' },
        textColor: dark ? '#b8cbcd' : '#5d706c',
      },
      grid: { horzLines: { color: line }, vertLines: { color: line } },
    })
  }
  update()
  const observer = new MutationObserver(update)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}
