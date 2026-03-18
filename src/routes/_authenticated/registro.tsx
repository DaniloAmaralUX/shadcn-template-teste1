import { createFileRoute } from '@tanstack/react-router'
import { RegistroWizard } from '@/features/registro'

export const Route = createFileRoute('/_authenticated/registro')({
  component: RegistroWizard,
})
