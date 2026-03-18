import { ContentSection } from '../components/content-section'
import { DisplayForm } from './display-form'

export function SettingsDisplay() {
  return (
    <ContentSection
      title='Exibicao'
      desc='Ative ou desative itens para controlar o que e exibido no app.'
    >
      <DisplayForm />
    </ContentSection>
  )
}
