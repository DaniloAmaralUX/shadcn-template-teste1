import { Link } from '@tanstack/react-router'
import { ClipboardPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { ConfigDrawer } from '@/components/config-drawer'
import { appIdentity, dashboardStatusData, loggedTechnician } from '@/features/epi/data/mock'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'
import { StatusDonutChart } from './components/status-donut-chart'
import { UnitsBarChart } from './components/units-bar-chart'
import { UpcomingExpirationsTable } from './components/upcoming-expirations-table'

export function Dashboard() {
  const totalCollaborators = dashboardStatusData.reduce(
    (acc, item) => acc + item.value,
    0
  )

  return (
      <>
      <Header>
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main className='space-y-6'>
        <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
          <div className='space-y-1'>
            <p className='text-sm font-medium text-primary'>
              {appIdentity.subtitle}
            </p>
            <h1 className='text-3xl font-bold tracking-tight'>Dashboard</h1>
            <p className='text-muted-foreground'>
              Visão consolidada dos EPIs da unidade e acompanhamento de
              vencimentos próximos.
            </p>
          </div>
          <div className='flex flex-col gap-2 text-sm text-muted-foreground lg:items-end'>
            <span>Técnica responsável: {loggedTechnician.name}</span>
            <Button asChild size='lg' className='gap-2'>
              <Link to='/registro'>
                <ClipboardPlus size={18} />
                Novo Registro
              </Link>
            </Button>
          </div>
        </div>

        <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
          <Card>
            <CardHeader className='pb-2'>
              <CardDescription>Total de colaboradores</CardDescription>
              <CardTitle className='text-3xl'>{totalCollaborators}</CardTitle>
            </CardHeader>
            <CardContent className='text-sm text-muted-foreground'>
              Base consolidada em 36 unidades do Sistema FIEPE.
            </CardContent>
          </Card>
          {dashboardStatusData.slice(0, 3).map((item) => (
            <Card key={item.label}>
              <CardHeader className='pb-2'>
                <CardDescription>{item.label}</CardDescription>
                <CardTitle className='text-3xl'>{item.value}</CardTitle>
              </CardHeader>
              <CardContent className='text-sm text-muted-foreground'>
                {item.percentage}% do total monitorado.
              </CardContent>
            </Card>
          ))}
        </div>

        <div className='grid gap-4 xl:grid-cols-5'>
          <Card className='xl:col-span-2'>
            <CardHeader>
              <CardTitle>Status Geral dos EPIs</CardTitle>
              <CardDescription>
                Em dia, próximos ao vencimento, vencidos e não recebidos.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <StatusDonutChart />
            </CardContent>
          </Card>

          <Card className='xl:col-span-3'>
            <CardHeader>
              <CardTitle>EPIs por Unidade</CardTitle>
              <CardDescription>
                Volume de registros por unidade do Sistema FIEPE.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <UnitsBarChart />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Vencimentos Próximos</CardTitle>
            <CardDescription>
              Colaboradores com EPIs vencendo nos próximos 30 dias.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UpcomingExpirationsTable />
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
