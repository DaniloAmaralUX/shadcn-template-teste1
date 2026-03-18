import { create } from 'zustand'
import {
  collaboratorByRegistration,
  collaboratorExample,
  episByGes,
} from '@/features/epi/data/mock'
import { type RegistroWizardData } from '../types'

type RegistroWizardState = RegistroWizardData & {
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
  startSubmission: () => void
  completeSubmission: () => void
  loadCollaboratorByRegistration: (registration: string) => void
  setGes: (ges: string) => void
  updateCollaborator: (
    values: Partial<RegistroWizardData['collaborator']>
  ) => void
  updateEpiSelection: (
    values: Partial<RegistroWizardData['epiSelection']>
  ) => void
  updateEpiItem: (
    itemId: string,
    values: Partial<RegistroWizardData['epiSelection']['items'][number]>
  ) => void
  updateSignature: (
    values: Partial<RegistroWizardData['signature']>
  ) => void
  reset: () => void
}

function toIsoDate(date: string) {
  const [day, month, year] = date.split('/')
  return `${year}-${month}-${day}`
}

function buildEpiItemsForGes(ges: string) {
  return [...(episByGes[ges as keyof typeof episByGes] ?? [])].map((epi) => ({
    id: epi.id,
    description: epi.description,
    ca: epi.ca,
    selected: false,
    quantity: epi.quantity,
    receivedAt: toIsoDate(epi.receivedAt),
    expiresAt: toIsoDate(epi.expiresAt),
  }))
}

function createInitialState(): RegistroWizardData {
  return {
    currentStep: 0,
    submission: {
      status: 'editing',
      completedAt: '',
    },
    collaborator: {
      registration: collaboratorExample.registration,
      name: collaboratorExample.name,
      role: collaboratorExample.role,
      entity: collaboratorExample.entity,
      unit: collaboratorExample.unit,
      admissionDate: collaboratorExample.admissionDate,
      shirtSize: collaboratorExample.shirtSize,
      pantsSize: collaboratorExample.pantsSize,
      shoesSize: collaboratorExample.shoesSize,
      gloveSize: collaboratorExample.gloveSize,
    },
    epiSelection: {
      ges: collaboratorExample.ges,
      notes: '',
      items: buildEpiItemsForGes(collaboratorExample.ges),
    },
    signature: {
      method: '',
      completed: false,
      manualDataUrl: '',
    },
  }
}

const initialState = createInitialState()

export const useRegistroWizard = create<RegistroWizardState>()((set) => ({
  ...initialState,
  nextStep: () =>
    set((state) => ({ currentStep: Math.min(state.currentStep + 1, 2) })),
  prevStep: () =>
    set((state) => ({ currentStep: Math.max(state.currentStep - 1, 0) })),
  goToStep: (step) => set({ currentStep: Math.max(0, Math.min(step, 2)) }),
  startSubmission: () =>
    set({
      submission: {
        status: 'submitting',
        completedAt: '',
      },
    }),
  completeSubmission: () =>
    set({
      submission: {
        status: 'completed',
        completedAt: new Date().toLocaleDateString('pt-BR'),
      },
    }),
  loadCollaboratorByRegistration: (registration) =>
    set((state) => {
      const collaborator =
        collaboratorByRegistration[
          registration as keyof typeof collaboratorByRegistration
        ]

      if (!collaborator) {
        return {
          collaborator: {
            ...state.collaborator,
            registration,
          },
        }
      }

      return {
        collaborator: {
          registration: collaborator.registration,
          name: collaborator.name,
          role: collaborator.role,
          entity: collaborator.entity,
          unit: collaborator.unit,
          admissionDate: collaborator.admissionDate,
          shirtSize: collaborator.shirtSize,
          pantsSize: collaborator.pantsSize,
          shoesSize: collaborator.shoesSize,
          gloveSize: collaborator.gloveSize,
        },
        epiSelection: {
          ...state.epiSelection,
          ges: collaborator.ges,
          items: buildEpiItemsForGes(collaborator.ges),
        },
      }
    }),
  setGes: (ges) =>
    set((state) => ({
      epiSelection: {
        ...state.epiSelection,
        ges,
        items: buildEpiItemsForGes(ges),
      },
    })),
  updateCollaborator: (values) =>
    set((state) => ({
      collaborator: { ...state.collaborator, ...values },
    })),
  updateEpiSelection: (values) =>
    set((state) => ({
      epiSelection: { ...state.epiSelection, ...values },
    })),
  updateEpiItem: (itemId, values) =>
    set((state) => ({
      epiSelection: {
        ...state.epiSelection,
        items: state.epiSelection.items.map((item) =>
          item.id === itemId ? { ...item, ...values } : item
        ),
      },
    })),
  updateSignature: (values) =>
    set((state) => ({
      signature: { ...state.signature, ...values },
    })),
  reset: () => set(createInitialState()),
}))
