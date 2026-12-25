import type { Ionicons } from '@expo/vector-icons';
import type fontAwesome6FreeGlyphMap from '@expo/vector-icons/build/vendor/react-native-vector-icons/glyphmaps/FontAwesome6Free.json';

export type IoniconName = keyof typeof Ionicons.glyphMap;
export type FontAwesome6IconName = keyof typeof fontAwesome6FreeGlyphMap;

export type ServiceId = 'samu';

export type SituationId = 'mal_estar' | 'queda' | 'acidente' | 'outro';

export type SeverityId = 'baixa' | 'moderada' | 'alta';

export interface FlowState {
  service: ServiceId | null;
  situation: SituationId | null;
  severity: SeverityId | null;
  imageSelected: boolean;
  locationSelected: boolean;
  completed: boolean;
}

export interface ServiceOptionItem {
  id: ServiceId;
  title: string;
  subtitle: string;
  badge: string;
}

export interface SituationOptionItem {
  id: SituationId;
  label: string;
  iconName: FontAwesome6IconName;
}

export interface SeverityOptionItem {
  id: SeverityId;
  label: string;
}

export interface StepValidationResult {
  isValid: boolean;
  missingFieldLabel?: string;
  instructionMessage?: string;
}
