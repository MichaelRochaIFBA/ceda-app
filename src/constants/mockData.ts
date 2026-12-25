import { SituationOptionItem, SeverityOptionItem, ServiceOptionItem } from '../types/flow';

export const SIMULATION_BANNER_TEXT = 'SIMULAÇÃO ACADÊMICA · NENHUM ENVIO REAL';

export const SERVICES: ServiceOptionItem[] = [
  {
    id: 'samu',
    title: 'Atendimento de saúde',
    subtitle: 'SAMU · demonstração',
    badge: 'Selecionado',
  },
];

export const SITUATION_OPTIONS: SituationOptionItem[] = [
  { id: 'mal_estar', label: 'Mal-estar', iconName: 'face-frown' },
  { id: 'queda', label: 'Queda', iconName: 'person-falling' },
  { id: 'acidente', label: 'Acidente', iconName: 'triangle-exclamation' },
  { id: 'outro', label: 'Outro', iconName: 'ellipsis' },
];

export const SEVERITY_OPTIONS: SeverityOptionItem[] = [
  { id: 'baixa', label: 'Baixa' },
  { id: 'moderada', label: 'Moderada' },
  { id: 'alta', label: 'Alta' },
];

export const MOCK_LOCATION = {
  title: 'Região central',
  address: 'Eunápolis · BA (local fictício)',
  disclaimer: 'O mapa e o endereço são apenas ilustrativos.',
};

export const SITUATION_LABELS: Record<string, string> = {
  mal_estar: 'Mal-estar · exemplo',
  queda: 'Queda · exemplo',
  acidente: 'Acidente · exemplo',
  outro: 'Outro · exemplo',
};

export const SEVERITY_LABELS: Record<string, string> = {
  baixa: 'Baixa · ilustrativa',
  moderada: 'Moderada · ilustrativa',
  alta: 'Alta · ilustrativa',
};
