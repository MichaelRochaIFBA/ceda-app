import { colors, spacing } from '../src/constants/theme';
import { SIMULATION_BANNER_TEXT, MOCK_LOCATION } from '../src/constants/mockData';

/**
 * Converte cor hexadecimal para luminância relativa WCAG 2.1.
 * https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
 */
function getLuminance(hex: string): number {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('CEDA Mobile - Contraste WCAG 2.1 AA, Alvos de Toque e Mensagens', () => {
  it('constante mínima de alvo de toque deve ser >= 48 unidades lógicas', () => {
    expect(spacing.minTouchTarget).toBeGreaterThanOrEqual(48);
  });

  describe('Razões de contraste calculadas sobre as cores reais do tema', () => {
    it('texto primário sobre fundo deve atingir >= 4.5:1', () => {
      expect(getContrastRatio(colors.textPrimary, colors.background)).toBeGreaterThanOrEqual(4.5);
    });

    it('texto secundário sobre fundo deve atingir >= 4.5:1', () => {
      expect(getContrastRatio(colors.textSecondary, colors.background)).toBeGreaterThanOrEqual(4.5);
    });

    it('texto de aviso acadêmico sobre cartão amarelo-claro deve atingir >= 4.5:1', () => {
      expect(getContrastRatio(colors.warningText, colors.warningBackground)).toBeGreaterThanOrEqual(4.5);
    });

    it('texto do selo DEMO sobre fundo âmbar deve atingir >= 4.5:1', () => {
      expect(getContrastRatio(colors.demoBadgeText, colors.demoBadgeBackground)).toBeGreaterThanOrEqual(4.5);
    });

    it('texto de conclusão sobre cartão verde deve atingir >= 4.5:1', () => {
      expect(getContrastRatio(colors.successText, colors.successBackground)).toBeGreaterThanOrEqual(4.5);
    });

    it('texto de erro sobre banner de validação deve atingir >= 4.5:1', () => {
      expect(getContrastRatio(colors.errorText, colors.errorBackground)).toBeGreaterThanOrEqual(4.5);
    });

    it('texto branco sobre botão primário deve atingir >= 4.5:1', () => {
      expect(getContrastRatio(colors.textWhite, colors.primary)).toBeGreaterThanOrEqual(4.5);
    });

    it('texto azul dos botões Alterar sobre fundo azul-claro deve atingir >= 4.5:1', () => {
      expect(getContrastRatio(colors.primary, colors.primaryLight)).toBeGreaterThanOrEqual(4.5);
    });

    it('texto do badge Selecionado deve atingir >= 4.5:1', () => {
      expect(getContrastRatio(colors.selectedBadgeText, colors.selectedBadgeBg)).toBeGreaterThanOrEqual(4.5);
    });
  });

  describe('Conformidade de mensagens de simulação acadêmica', () => {
    it('banner inferior explicita simulação acadêmica e nenhum envio real', () => {
      expect(SIMULATION_BANNER_TEXT).toContain('SIMULAÇÃO ACADÊMICA');
      expect(SIMULATION_BANNER_TEXT).toContain('NENHUM ENVIO REAL');
    });

    it('localização de exemplo explicita caráter fictício e ilustrativo', () => {
      expect(MOCK_LOCATION.address).toContain('local fictício');
      expect(MOCK_LOCATION.disclaimer).toContain('apenas ilustrativos');
    });
  });
});
