import { createFileRoute } from '@tanstack/react-router'
import { ProductPlaceholder } from '@/features/shared/product-placeholder'

export const Route = createFileRoute('/_authenticated/colaboradores')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <ProductPlaceholder
      title='Colaboradores'
      description='Base de colaboradores vinculada ao processo de entrega de EPI.'
    />
  )
}
