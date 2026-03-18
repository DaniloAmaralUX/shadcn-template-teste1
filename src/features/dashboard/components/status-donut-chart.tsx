import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { dashboardStatusData } from '@/features/epi/data/mock'

export function StatusDonutChart() {
  const chartData = dashboardStatusData.map((item) => ({ ...item }))

  return (
    <ResponsiveContainer width='100%' height={320}>
      <PieChart>
        <Pie
          data={chartData}
          dataKey='value'
          nameKey='label'
          innerRadius={72}
          outerRadius={108}
          paddingAngle={3}
        >
          {chartData.map((entry) => (
            <Cell key={entry.label} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => `${value ?? 0} colaboradores`} />
        <Legend verticalAlign='bottom' />
      </PieChart>
    </ResponsiveContainer>
  )
}
