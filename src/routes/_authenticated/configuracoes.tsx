import { createFileRoute } from '@tanstack/react-router'
import { ProductPlaceholder } from '@/features/shared/product-placeholder'

export const Route = createFileRoute('/_authenticated/configuracoes')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <ProductPlaceholder
      title='Configuracoes'
      description='Preferencias e parametros operacionais do sistema.'
    />
  )
}
