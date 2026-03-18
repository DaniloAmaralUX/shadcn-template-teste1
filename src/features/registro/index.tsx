import { Link } from '@tanstack/react-router'
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Fingerprint,
  LoaderCircle,
  PenSquare,
  RotateCcw,
} from 'lucide-react'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { ConfigDrawer } from '@/components/config-drawer'
import { gesOptions, loggedTechnician } from '@/features/epi/data/mock'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { SignatureCanvas } from './components/signature-canvas'
import { RegistroStepper } from './components/registro-stepper'
import { registroSteps } from './types'
import { useRegistroWizard } from './store/use-registro-wizard'

export function RegistroWizard() {
  const {
    currentStep,
    submission,
    collaborator,
    epiSelection,
    signature,
    nextStep,
    prevStep,
    goToStep,
    startSubmission,
    completeSubmission,
    loadCollaboratorByRegistration,
    setGes,
    updateCollaborator,
    updateEpiSelection,
    updateEpiItem,
    updateSignature,
    reset,
  } = useRegistroWizard()

  useEffect(() => {
    if (submission.status !== 'submitting') return

    const timeout = window.setTimeout(() => {
      completeSubmission()
    }, 2500)

    return () => window.clearTimeout(timeout)
  }, [submission.status, completeSubmission])

  const deliveredEpis = epiSelection.items.filter((item) => item.selected)
  const canAdvanceFromEpiStep =
    currentStep !== 1 || deliveredEpis.length > 0

  const handleConfirm = () => {
    if (!signature.completed) return
    startSubmission()
  }

  const handleDownloadPdf = () => {
    toast.success('PDF gerado com sucesso e pronto para download.')
  }

  const handleNewRegister = () => {
    reset()
  }

  const handleRegistrationChange = (value: string) => {
    loadCollaboratorByRegistration(value)
  }

  return (
    <>
      <Header>
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main fixed className='min-h-0 space-y-6 overflow-y-auto pr-1'>
        <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
          <div className='space-y-1'>
            <p className='text-sm font-medium text-primary'>Novo Registro</p>
            <h1 className='text-3xl font-bold tracking-tight'>
              Registro de Entrega de EPI
            </h1>
            <p className='text-muted-foreground'>
              Fluxo guiado de entrega e assinatura de EPIs.
            </p>
          </div>
          <div className='flex gap-2'>
            <Button variant='outline' onClick={reset} className='gap-2'>
              <RotateCcw size={16} />
              Reiniciar rascunho
            </Button>
            <Button asChild variant='secondary'>
              <Link to='/dashboard'>Voltar ao dashboard</Link>
            </Button>
          </div>
        </div>

        <RegistroStepper currentStep={currentStep} onStepClick={goToStep} />

        {submission.status === 'submitting' ? (
          <Card className='border-dashed'>
            <CardContent className='flex min-h-96 flex-col items-center justify-center gap-4 text-center'>
              <LoaderCircle className='size-14 animate-spin text-primary' />
              <div className='space-y-2'>
                <h2 className='text-2xl font-semibold'>
                  Processando registro de EPI
                </h2>
                <p className='max-w-xl text-muted-foreground'>
                  Arquivando dados no GED e no TOTVS, gerando comprovante e
                  finalizando o registro.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : submission.status === 'completed' ? (
          <div className='space-y-6'>
            <Card>
              <CardContent className='flex flex-col items-center gap-4 py-10 text-center'>
                <CheckCircle2 className='size-16 text-green-600' />
                <div className='space-y-2'>
                  <h2 className='text-3xl font-bold'>
                    EPI registrado com sucesso!
                  </h2>
                  <p className='max-w-2xl text-muted-foreground'>
                    O registro foi arquivado no GED e no TOTVS. O PDF foi
                    gerado automaticamente.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className='grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]'>
              <Card>
                <CardHeader>
                  <CardTitle>Resumo do registro</CardTitle>
                </CardHeader>
                <CardContent>
                  <table className='w-full text-sm'>
                    <tbody className='divide-y'>
                      <SummaryRow label='Colaborador' value={collaborator.name} />
                      <SummaryRow
                        label='Matrícula'
                        value={collaborator.registration}
                      />
                      <SummaryRow
                        label='Data do Registro'
                        value={submission.completedAt}
                      />
                      <SummaryRow
                        label='Técnico Responsável'
                        value={loggedTechnician.name}
                      />
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>EPIs entregues neste registro</CardTitle>
                  <CardDescription>
                    Apenas os itens marcados na etapa de seleção seguem para a
                    conclusão.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {deliveredEpis.length > 0 ? (
                    <table className='w-full text-sm'>
                      <thead>
                        <tr className='border-b text-left text-muted-foreground'>
                          <th className='pb-3 font-medium'>Descricao</th>
                          <th className='pb-3 font-medium'>C.A.</th>
                          <th className='pb-3 font-medium'>Qtd</th>
                          <th className='pb-3 font-medium'>Recebimento</th>
                          <th className='pb-3 font-medium'>Vencimento</th>
                        </tr>
                      </thead>
                      <tbody className='divide-y'>
                        {deliveredEpis.map((epi) => (
                          <tr key={epi.id}>
                            <td className='py-3 pr-4 font-medium'>
                              {epi.description}
                            </td>
                            <td className='py-3 pr-4'>{epi.ca}</td>
                            <td className='py-3 pr-4'>{epi.quantity}</td>
                            <td className='py-3 pr-4'>
                              {formatDate(epi.receivedAt)}
                            </td>
                            <td className='py-3'>
                              {formatDate(epi.expiresAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className='rounded-xl border border-dashed bg-muted/20 p-6 text-sm text-muted-foreground'>
                      Nenhum EPI foi selecionado neste registro.
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className='flex flex-wrap gap-3'>
              <Button onClick={handleDownloadPdf}>Baixar PDF</Button>
              <Button variant='outline' onClick={handleNewRegister}>
                Novo Registro
              </Button>
              <Button asChild variant='secondary'>
                <Link to='/dashboard'>Voltar ao Dashboard</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className='grid gap-6'>
            <Card>
              <CardHeader>
                <CardTitle>{registroSteps[currentStep].title}</CardTitle>
                <CardDescription>
                  {registroSteps[currentStep].description}
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                {currentStep === 0 && (
                  <div className='grid gap-4 md:grid-cols-2'>
                    <Field
                      label='Matrícula'
                      value={collaborator.registration}
                      onChange={handleRegistrationChange}
                    />
                    <Field
                      label='Nome do colaborador'
                      value={collaborator.name}
                      onChange={(value) => updateCollaborator({ name: value })}
                      readOnly
                    />
                    <Field
                      label='Funcao / Cargo'
                      value={collaborator.role}
                      onChange={(value) => updateCollaborator({ role: value })}
                      readOnly
                    />
                    <Field
                      label='Entidade'
                      value={collaborator.entity}
                      onChange={(value) => updateCollaborator({ entity: value })}
                      readOnly
                    />
                    <Field
                      label='Unidade'
                      value={collaborator.unit}
                      onChange={(value) => updateCollaborator({ unit: value })}
                      readOnly
                    />
                    <Field
                      label='Data de Admissao'
                      value={collaborator.admissionDate}
                      onChange={(value) =>
                        updateCollaborator({ admissionDate: value })
                      }
                      readOnly
                    />
                    <Field
                      label='Camiseta'
                      value={collaborator.shirtSize}
                      onChange={(value) =>
                        updateCollaborator({ shirtSize: value })
                      }
                    />
                    <Field
                      label='Calça'
                      value={collaborator.pantsSize}
                      onChange={(value) =>
                        updateCollaborator({ pantsSize: value })
                      }
                    />
                    <Field
                      label='Calçado'
                      value={collaborator.shoesSize}
                      onChange={(value) =>
                        updateCollaborator({ shoesSize: value })
                      }
                    />
                    <Field
                      label='Luva'
                      value={collaborator.gloveSize}
                      onChange={(value) =>
                        updateCollaborator({ gloveSize: value })
                      }
                    />
                  </div>
                )}

                {currentStep === 1 && (
                  <div className='grid gap-4'>
                    <div className='grid gap-2'>
                      <Label htmlFor='ges'>GES selecionado</Label>
                      <Select
                        value={epiSelection.ges}
                        onValueChange={(value) => setGes(value)}
                      >
                        <SelectTrigger id='ges' className='w-full'>
                          <SelectValue placeholder='Selecione um GES' />
                        </SelectTrigger>
                        <SelectContent>
                          {gesOptions.map((ges) => (
                            <SelectItem key={ges} value={ges}>
                              {ges}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <Card className='border-dashed'>
                      <CardHeader className='pb-4'>
                        <CardTitle className='text-base'>
                          EPIs vinculados ao GES
                        </CardTitle>
                        <CardDescription>
                          Marque apenas os itens entregues neste atendimento. Ao
                          trocar o GES, a tabela e os dados das linhas sao
                          recarregados.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className='overflow-x-auto'>
                          <table className='min-w-full text-sm'>
                            <thead>
                              <tr className='border-b text-left text-muted-foreground'>
                                <th className='w-14 pb-3 font-medium'>
                                  Selecionar
                                </th>
                                <th className='pb-3 font-medium'>Descricao</th>
                                <th className='pb-3 font-medium'>C.A.</th>
                                <th className='w-28 pb-3 font-medium'>
                                  Quantidade
                                </th>
                                <th className='w-44 pb-3 font-medium'>
                                  Data de recebimento
                                </th>
                                <th className='w-44 pb-3 font-medium'>
                                  Data de vencimento
                                </th>
                              </tr>
                            </thead>
                            <tbody className='divide-y'>
                              {epiSelection.items.map((item) => (
                                <tr
                                  key={item.id}
                                  className={cn(
                                    'align-top',
                                    item.selected && 'bg-primary/5'
                                  )}
                                >
                                  <td className='py-3 pr-4'>
                                    <Checkbox
                                      checked={item.selected}
                                      onCheckedChange={(checked) =>
                                        updateEpiItem(item.id, {
                                          selected: checked === true,
                                        })
                                      }
                                      aria-label={`Selecionar ${item.description}`}
                                    />
                                  </td>
                                  <td className='py-3 pr-4 font-medium'>
                                    {item.description}
                                  </td>
                                  <td className='py-3 pr-4'>{item.ca}</td>
                                  <td className='py-3 pr-4'>
                                    <Input
                                      type='number'
                                      min={1}
                                      value={String(item.quantity)}
                                      onChange={(event) =>
                                        updateEpiItem(item.id, {
                                          quantity: Math.max(
                                            1,
                                            Number(event.target.value) || 1
                                          ),
                                        })
                                      }
                                    />
                                  </td>
                                  <td className='py-3 pr-4'>
                                    <Input
                                      type='date'
                                      value={item.receivedAt}
                                      onChange={(event) =>
                                        updateEpiItem(item.id, {
                                          receivedAt: event.target.value,
                                        })
                                      }
                                    />
                                  </td>
                                  <td className='py-3'>
                                    <Input
                                      type='date'
                                      value={item.expiresAt}
                                      onChange={(event) =>
                                        updateEpiItem(item.id, {
                                          expiresAt: event.target.value,
                                        })
                                      }
                                    />
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>

                    <div className='grid gap-2'>
                      <Label htmlFor='notes'>Observações gerais</Label>
                      <Textarea
                        id='notes'
                        value={epiSelection.notes}
                        onChange={(event) =>
                          updateEpiSelection({ notes: event.target.value })
                        }
                        placeholder='Registre observações do atendimento ou da entrega.'
                      />
                    </div>

                    <div className='rounded-xl border border-dashed bg-muted/20 p-4 text-sm text-muted-foreground'>
                      <span className='font-medium text-foreground'>
                        {deliveredEpis.length}
                      </span>{' '}
                      EPI(s) selecionado(s) para seguir no registro.
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className='grid gap-4 xl:grid-cols-3'>
                    <Card className='xl:col-span-3'>
                      <CardHeader>
                        <CardTitle>Revisão dos EPIs selecionados</CardTitle>
                        <CardDescription>
                          Confira os itens abaixo antes de capturar a assinatura
                          do colaborador.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {deliveredEpis.length > 0 ? (
                          <table className='w-full text-sm'>
                            <thead>
                              <tr className='border-b text-left text-muted-foreground'>
                                <th className='pb-3 font-medium'>Descricao</th>
                                <th className='pb-3 font-medium'>Quantidade</th>
                                <th className='pb-3 font-medium'>Vencimento</th>
                              </tr>
                            </thead>
                            <tbody className='divide-y'>
                              {deliveredEpis.map((epi) => (
                                <tr key={epi.id}>
                                  <td className='py-3 pr-4 font-medium'>
                                    {epi.description}
                                  </td>
                                  <td className='py-3 pr-4'>{epi.quantity}</td>
                                  <td className='py-3'>
                                    {formatDate(epi.expiresAt)}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        ) : (
                          <div className='rounded-xl border border-dashed bg-muted/20 p-6 text-sm text-muted-foreground'>
                            Nenhum EPI selecionado para revisão.
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <SignatureOption
                      title='Biometria Digital'
                      description='Solicite ao colaborador que posicione o dedo no leitor.'
                      icon={Fingerprint}
                      completed={signature.method === 'biometria'}
                      buttonText='Simular leitura biométrica'
                      successText='Impressão digital capturada com sucesso'
                      onConfirm={() =>
                        updateSignature({
                          method: 'biometria',
                          completed: true,
                        })
                      }
                    />

                    <SignatureOption
                      title='Reconhecimento Facial'
                      description='Posicione o rosto do colaborador em frente à câmera.'
                      icon={Camera}
                      completed={signature.method === 'facial'}
                      buttonText='Simular reconhecimento facial'
                      successText='Rosto reconhecido com sucesso'
                      onConfirm={() =>
                        updateSignature({
                          method: 'facial',
                          completed: true,
                        })
                      }
                    />

                    <Card
                      className={cn(
                        'border-dashed',
                        signature.method === 'manual' &&
                          'border-green-600 bg-green-50/40 dark:bg-green-950/20'
                      )}
                    >
                      <CardHeader>
                        <CardTitle className='flex items-center gap-2 text-base'>
                          <PenSquare
                            className={cn(
                              'size-5 text-muted-foreground',
                              signature.method === 'manual' && 'text-green-600'
                            )}
                          />
                          Assinatura Manual
                        </CardTitle>
                        <CardDescription>
                          O colaborador pode assinar com mouse ou toque.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className='space-y-3'>
                        <SignatureCanvas
                          value={signature.manualDataUrl}
                          onChange={(value) =>
                            updateSignature({
                              method: value ? 'manual' : '',
                              completed: !!value,
                              manualDataUrl: value,
                            })
                          }
                        />
                        {signature.method === 'manual' &&
                          signature.completed && (
                            <p className='flex items-center gap-2 text-sm font-medium text-green-700 dark:text-green-300'>
                              <CheckCircle2 size={16} />
                              Assinatura manual capturada com sucesso
                            </p>
                          )}
                      </CardContent>
                    </Card>
                  </div>
                )}

                <div className='flex items-center justify-between border-t pt-4'>
                  <Button
                    variant='outline'
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className='gap-2'
                  >
                    <ArrowLeft size={16} />
                    Voltar
                  </Button>

                  {currentStep < registroSteps.length - 1 ? (
                    <Button
                      onClick={nextStep}
                      className='gap-2'
                      disabled={!canAdvanceFromEpiStep}
                    >
                      Proximo
                      <ArrowRight size={16} />
                    </Button>
                  ) : (
                    <Button
                      disabled={!signature.completed}
                      className='gap-2'
                      onClick={handleConfirm}
                    >
                      Confirmar Registro
                      <CheckCircle2 size={16} />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </Main>
    </>
  )
}

type FieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  readOnly?: boolean
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  readOnly = false,
}: FieldProps) {
  const id = label.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className='grid gap-2'>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
      />
    </div>
  )
}

type SignatureOptionProps = {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  completed: boolean
  buttonText: string
  successText: string
  onConfirm: () => void
}

function SignatureOption({
  title,
  description,
  icon: Icon,
  completed,
  buttonText,
  successText,
  onConfirm,
}: SignatureOptionProps) {
  return (
    <Card
      className={cn(
        'border-dashed',
        completed && 'border-green-600 bg-green-50/40 dark:bg-green-950/20'
      )}
    >
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-base'>
          <Icon
            className={cn(
              'size-5 text-muted-foreground',
              completed && 'text-green-600'
            )}
          />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className='space-y-3'>
        <div className='flex min-h-32 items-center justify-center rounded-xl border border-dashed bg-muted/30'>
          {completed ? (
            <CheckCircle2 className='size-12 text-green-600' />
          ) : (
            <Icon className='size-12 text-muted-foreground' />
          )}
        </div>
        <Button type='button' variant='outline' onClick={onConfirm}>
          {buttonText}
        </Button>
        {completed && (
          <p className='flex items-center gap-2 text-sm font-medium text-green-700 dark:text-green-300'>
            <CheckCircle2 size={16} />
            {successText}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <tr>
      <td className='py-3 pr-4 font-medium text-muted-foreground'>{label}</td>
      <td className='py-3 text-right'>{value}</td>
    </tr>
  )
}

function formatDate(value: string) {
  if (!value) return '-'

  const [year, month, day] = value.split('-')
  if (!year || !month || !day) return value

  return `${day}/${month}/${year}`
}
