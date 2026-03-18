import { cn } from '@/lib/utils'
import { upcomingExpirations } from '@/features/epi/data/mock'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const urgencyClasses = {
  high: 'text-red-700 dark:text-red-300 font-semibold',
  medium: 'text-amber-700 dark:text-amber-300 font-medium',
  low: 'text-foreground',
} as const

export function UpcomingExpirationsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Matrícula</TableHead>
          <TableHead>Nome</TableHead>
          <TableHead>EPI</TableHead>
          <TableHead>Data de Vencimento</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {upcomingExpirations.map((item) => (
          <TableRow key={`${item.registration}-${item.epi}`}>
            <TableCell>{item.registration}</TableCell>
            <TableCell className='font-medium'>{item.name}</TableCell>
            <TableCell>{item.epi}</TableCell>
            <TableCell>{item.expirationDate}</TableCell>
            <TableCell className={cn(urgencyClasses[item.urgency])}>
              {item.status}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
