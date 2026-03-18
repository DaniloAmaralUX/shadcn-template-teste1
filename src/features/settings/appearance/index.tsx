import { ContentSection } from '../components/content-section'
import { AppearanceForm } from './appearance-form'

export function SettingsAppearance() {
  return (
    <ContentSection
      title='Aparencia'
      desc='Personalize a aparencia do app. Alterne automaticamente entre os temas diurno e noturno.'
    >
      <AppearanceForm />
    </ContentSection>
  )
}
