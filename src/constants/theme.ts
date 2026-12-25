/**
 * Constantes visuais e tema do CEDA
 * Alinhado aos wireframes de alta fidelidade (Figuras A7–A12).
 * Verificado com os critérios de contraste WCAG 2.1 AA nos testes automatizados.
 */

export const colors = {
  // Fundos
  background: '#F5F8FC',
  card: '#FFFFFF',
  cardLight: '#EBF3FC',
  cardMuted: '#F8FAFC',

  // Primárias e Ação
  primary: '#1768D2',
  primaryDark: '#1256B0',
  primaryLight: '#EBF3FC',
  primaryBorder: '#1768D2',
  primarySoftBorder: '#C7DCF5',

  // Tipografia
  textPrimary: '#142640',
  textSecondary: '#4B5B73',
  textMuted: '#6E7E94',
  textWhite: '#FFFFFF',

  // Bordas e divisores
  border: '#DCE4EE',
  borderLight: '#EBF0F7',
  borderActive: '#1768D2',

  // Avisos de Simulação Acadêmica (Amarelo / Âmbar claro)
  warningBackground: '#FFF6E5',
  warningBorder: '#F6DC9F',
  warningText: '#7A4B04',
  warningIconBg: '#F6DC9F',

  // Selo DEMO
  demoBadgeBackground: '#FEF3D6',
  demoBadgeText: '#7A4B04',

  // Sucesso e Conclusão (Verde suave)
  successBackground: '#E6F7EC',
  successBorder: '#A3E6BA',
  successText: '#146333',
  successIcon: '#16A34A',

  // Erro de validação
  errorBackground: '#FEE2E2',
  errorBorder: '#F87171',
  errorText: '#991B1B',

  // Badge Selecionado (Azul claro)
  selectedBadgeBg: '#E0F2FE',
  selectedBadgeText: '#035A8C',

  // Ilustração do Mapa (Estática)
  mapBackground: '#E6ECE5',
  mapRoad: '#FDFCFA',
  mapPin: '#DC2626',
  mapPinDark: '#991B1B',

  // Estados desativados
  disabledBackground: '#F1F5F9',
  disabledBorder: '#E2E8F0',
  disabledText: '#64748B',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  minTouchTarget: 48, // Mínimo de 48 dp (Android) e acima de 44 pt (iOS)
};

export const borderRadius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  pill: 999,
};

export const typography = {
  title: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
    color: colors.textPrimary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    lineHeight: 24,
    color: colors.textPrimary,
  },
  labelUppercase: {
    fontSize: 12,
    fontWeight: '700' as const,
    letterSpacing: 0.8,
    color: colors.textSecondary,
    textTransform: 'uppercase' as const,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  bodyBold: {
    fontSize: 15,
    fontWeight: '600' as const,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  button: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: colors.textWhite,
  },
};
