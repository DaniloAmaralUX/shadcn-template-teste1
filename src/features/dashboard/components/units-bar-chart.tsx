import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { dashboardUnitData } from '@/features/epi/data/mock'

export function UnitsBarChart() {
  const chartData = dashboardUnitData.map((item) => ({ ...item }))

  return (
    <ResponsiveContainer width='100%' height={320}>
      <BarChart
        data={chartData}
        layout='vertical'
        margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
      >
        <XAxis type='number' stroke='#888888' fontSize={12} axisLine={false} tickLine={false} />
        <YAxis
          type='category'
          dataKey='unit'
          stroke='#888888'
          fontSize={12}
          width={108}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip formatter={(value) => `${value ?? 0} registros`} />
        <Bar dataKey='records' radius={[0, 6, 6, 0]} className='fill-primary' />
      </BarChart>
    </ResponsiveContainer>
  )
}
