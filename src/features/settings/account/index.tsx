import { ContentSection } from '../components/content-section'
import { AccountForm } from './account-form'

export function SettingsAccount() {
  return (
    <ContentSection
      title='Conta'
      desc='Atualize as configuracoes da sua conta. Defina seu idioma e fuso horario preferidos.'
    >
      <AccountForm />
    </ContentSection>
  )
}
