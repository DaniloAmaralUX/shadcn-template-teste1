export const registroSteps = [
  {
    id: 'colaborador',
    title: 'Cadastro do Colaborador',
    description: 'Identifique o colaborador e confira os dados.',
  },
  {
    id: 'epis',
    title: 'Seleção de EPIs',
    description: 'Selecione GES, itens, quantidades e datas.',
  },
  {
    id: 'assinatura',
    title: 'Assinatura Digital',
    description: 'Escolha um método de confirmação da entrega.',
  },
] as const

export type RegistroStepId = (typeof registroSteps)[number]['id']

export type RegistroWizardData = {
  currentStep: number
  submission: {
    status: 'editing' | 'submitting' | 'completed'
    completedAt: string
  }
  collaborator: {
    registration: string
    name: string
    role: string
    entity: string
    unit: string
    admissionDate: string
    shirtSize: string
    pantsSize: string
    shoesSize: string
    gloveSize: string
  }
  epiSelection: {
    ges: string
    notes: string
    items: {
      id: string
      description: string
      ca: string
      selected: boolean
      quantity: number
      receivedAt: string
      expiresAt: string
    }[]
  }
  signature: {
    method: 'biometria' | 'facial' | 'manual' | ''
    completed: boolean
    manualDataUrl: string
  }
}
