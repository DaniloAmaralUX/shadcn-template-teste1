import { Logo } from '@/assets/logo'
import { appIdentity } from '@/features/epi/data/mock'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className='container grid h-svh max-w-none items-center justify-center'>
      <div className='mx-auto flex w-full flex-col justify-center space-y-2 py-8 sm:w-[480px] sm:p-8'>
        <div className='mb-4 flex items-center justify-center gap-3 text-center'>
          <Logo className='shrink-0' />
          <div className='grid text-left leading-tight'>
            <h1 className='text-xl font-semibold'>{appIdentity.name}</h1>
            <p className='text-sm text-muted-foreground'>
              {appIdentity.subtitle}
            </p>
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}
