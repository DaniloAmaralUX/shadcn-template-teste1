import { ClipboardCheck } from 'lucide-react'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type ProductPlaceholderProps = {
  title: string
  description: string
}

export function ProductPlaceholder({
  title,
  description,
}: ProductPlaceholderProps) {
  return (
    <>
      <Header>
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main fixed className='space-y-6'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>{title}</h1>
          <p className='text-muted-foreground'>{description}</p>
        </div>

        <Card className='max-w-3xl border-dashed'>
          <CardHeader>
            <CardTitle className='flex items-center gap-3'>
              <ClipboardCheck className='size-5' />
              Etapa prevista no PRD
            </CardTitle>
          </CardHeader>
          <CardContent className='text-sm text-muted-foreground'>
            Esta area foi preparada na navegacao e recebera implementacao nas
            proximas etapas do fluxo.
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
