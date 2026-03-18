export const appIdentity = {
  name: 'Gestão de EPI',
  shortName: 'EPI',
  subtitle: 'Sistema FIEPE',
}

export const loggedTechnician = {
  name: 'Ana Paula Costa',
  email: 'ana.costa@sistemafiepe.org.br',
  avatar: '/avatars/01.png',
  role: 'Técnica de Segurança do Trabalho',
}

export const dashboardStatusData = [
  { label: 'Em dia', value: 487, percentage: 67, color: '#16a34a' },
  {
    label: 'Próximos ao vencimento',
    value: 142,
    percentage: 20,
    color: '#eab308',
  },
  {
    label: 'A substituir / Vencidos',
    value: 61,
    percentage: 8,
    color: '#dc2626',
  },
  { label: 'Não recebidos', value: 32, percentage: 5, color: '#6b7280' },
] as const

export const dashboardUnitData = [
  { unit: 'SENAI Caruaru', records: 126 },
  { unit: 'SESI Paulista', records: 112 },
  { unit: 'SENAI Areias', records: 94 },
  { unit: 'IEL Recife', records: 73 },
  { unit: 'Casa da Indústria', records: 58 },
] as const

export const upcomingExpirations = [
  {
    registration: '00472',
    name: 'Carlos Eduardo Mendes',
    epi: 'Protetor Auricular',
    expirationDate: '21/03/2026',
    status: 'Vence em 3 dias',
    urgency: 'high',
  },
  {
    registration: '00318',
    name: 'Mariana Souza',
    epi: 'Óculos de Proteção',
    expirationDate: '26/03/2026',
    status: 'Vence em 8 dias',
    urgency: 'medium',
  },
  {
    registration: '00591',
    name: 'João Pedro Lima',
    epi: 'Luva de Raspa',
    expirationDate: '02/04/2026',
    status: 'Vence em 15 dias',
    urgency: 'medium',
  },
  {
    registration: '00204',
    name: 'Fernanda Alves',
    epi: 'Capacete',
    expirationDate: '08/04/2026',
    status: 'Vence em 21 dias',
    urgency: 'low',
  },
  {
    registration: '00667',
    name: 'Rodrigo Matos',
    epi: 'Botina de Segurança',
    expirationDate: '11/04/2026',
    status: 'Vence em 24 dias',
    urgency: 'low',
  },
] as const

export const gesOptions = [
  'Administrativo',
  'Operacional',
  'Laboratório',
  'Campo',
] as const

export const collaboratorExample = {
  registration: '00472',
  name: 'Carlos Eduardo Mendes',
  role: 'Operador de Máquinas',
  entity: 'SENAI/PE',
  unit: '190204 - SENAI CARUARU',
  admissionDate: '15/03/2019',
  shirtSize: 'M',
  pantsSize: '42',
  shoesSize: '41',
  gloveSize: 'M',
  ges: 'Operacional',
} as const

export const collaboratorByRegistration = {
  [collaboratorExample.registration]: collaboratorExample,
} as const

export const episByGes = {
  Administrativo: [
    {
      id: 'epi-adm-1',
      description: 'Crachá com cordão',
      ca: 'N/A',
      quantity: 1,
      receivedAt: '18/03/2026',
      expiresAt: '18/03/2027',
    },
  ],
  Operacional: [
    {
      id: 'epi-op-1',
      description: 'Capacete de Segurança Aba Frontal',
      ca: '31469',
      quantity: 1,
      receivedAt: '18/03/2026',
      expiresAt: '10/12/2026',
    },
    {
      id: 'epi-op-2',
      description: 'Óculos de Proteção Ampla Visão',
      ca: '38718',
      quantity: 1,
      receivedAt: '18/03/2026',
      expiresAt: '10/06/2026',
    },
    {
      id: 'epi-op-3',
      description: 'Protetor Auricular Tipo Plug',
      ca: '10338',
      quantity: 2,
      receivedAt: '18/03/2026',
      expiresAt: '10/09/2026',
    },
    {
      id: 'epi-op-4',
      description: 'Luva de Raspa Cano Longo',
      ca: '44674',
      quantity: 1,
      receivedAt: '18/03/2026',
      expiresAt: '10/06/2026',
    },
    {
      id: 'epi-op-5',
      description: 'Botina de Segurança Bico de Aço',
      ca: '42823',
      quantity: 1,
      receivedAt: '18/03/2026',
      expiresAt: '10/12/2026',
    },
    {
      id: 'epi-op-6',
      description: 'Avental de Raspa',
      ca: '18205',
      quantity: 1,
      receivedAt: '18/03/2026',
      expiresAt: '10/12/2026',
    },
  ],
  Laboratório: [
    {
      id: 'epi-lab-1',
      description: 'Jaleco de proteção',
      ca: '22501',
      quantity: 1,
      receivedAt: '18/03/2026',
      expiresAt: '18/03/2027',
    },
  ],
  Campo: [
    {
      id: 'epi-campo-1',
      description: 'Bota impermeável',
      ca: '51002',
      quantity: 1,
      receivedAt: '18/03/2026',
      expiresAt: '18/03/2027',
    },
  ],
} as const
