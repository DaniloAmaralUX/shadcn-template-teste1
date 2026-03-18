import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { registroSteps } from '../types'

type RegistroStepperProps = {
  currentStep: number
  onStepClick?: (step: number) => void
}

export function RegistroStepper({
  currentStep,
  onStepClick,
}: RegistroStepperProps) {
  return (
    <ol className='grid gap-3 lg:grid-cols-3'>
      {registroSteps.map((step, index) => {
        const isDone = index < currentStep
        const isCurrent = index === currentStep

        return (
          <li key={step.id}>
            <button
              type='button'
              onClick={() => onStepClick?.(index)}
              className={cn(
                'flex w-full items-start gap-3 rounded-xl border p-4 text-start transition-colors',
                isCurrent && 'border-primary bg-primary/5',
                !isCurrent && 'hover:bg-muted/50'
              )}
            >
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold',
                  isDone && 'border-primary bg-primary text-primary-foreground',
                  isCurrent && 'border-primary text-primary',
                  !isDone && !isCurrent && 'text-muted-foreground'
                )}
              >
                {isDone ? <Check size={16} /> : index + 1}
              </span>
              <span className='space-y-1'>
                <span className='block text-sm font-semibold'>{step.title}</span>
                <span className='block text-sm text-muted-foreground'>
                  {step.description}
                </span>
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}
