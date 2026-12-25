import { initialFlowState, validateFlowStep } from '../src/context/DemoFlowContext';

describe('CEDA Mobile - Validação Real de Etapas (validateFlowStep)', () => {
  it('Etapa 1 (Início): sempre permite avançar para a demonstração', () => {
    expect(validateFlowStep(initialFlowState, 1).isValid).toBe(true);
  });

  it('Etapa 2 (Atendimento): bloqueia avanço se nenhum serviço for selecionado', () => {
    const res = validateFlowStep(initialFlowState, 2);
    expect(res.isValid).toBe(false);
    expect(res.missingFieldLabel).toBe('Atendimento');
    expect(res.instructionMessage).toContain('Selecione o atendimento');
  });

  it('Etapa 2 (Atendimento): permite avanço quando SAMU demonstração está selecionado', () => {
    const res = validateFlowStep({ ...initialFlowState, service: 'samu' }, 2);
    expect(res.isValid).toBe(true);
  });

  it('Etapa 3 (Detalhes): bloqueia avanço se situação e gravidade estiverem vazias', () => {
    const res = validateFlowStep(initialFlowState, 3);
    expect(res.isValid).toBe(false);
    expect(res.missingFieldLabel).toBe('Situação e Gravidade');
  });

  it('Etapa 3 (Detalhes): bloqueia avanço se faltar apenas situação', () => {
    const res = validateFlowStep({ ...initialFlowState, severity: 'moderada' }, 3);
    expect(res.isValid).toBe(false);
    expect(res.missingFieldLabel).toBe('Situação');
  });

  it('Etapa 3 (Detalhes): bloqueia avanço se faltar apenas gravidade', () => {
    const res = validateFlowStep({ ...initialFlowState, situation: 'mal_estar' }, 3);
    expect(res.isValid).toBe(false);
    expect(res.missingFieldLabel).toBe('Gravidade percebida');
  });

  it('Etapa 3 (Detalhes): permite avanço quando ambas as escolhas estão feitas', () => {
    const res = validateFlowStep(
      { ...initialFlowState, situation: 'mal_estar', severity: 'moderada' },
      3
    );
    expect(res.isValid).toBe(true);
  });

  it('Etapa 4 (Imagem): permite avançar com ou sem imagem (etapa opcional)', () => {
    expect(validateFlowStep({ ...initialFlowState, imageSelected: false }, 4).isValid).toBe(true);
    expect(validateFlowStep({ ...initialFlowState, imageSelected: true }, 4).isValid).toBe(true);
  });

  it('Etapas 5 e 6: permitem avançar sem impedimentos', () => {
    expect(validateFlowStep(initialFlowState, 5).isValid).toBe(true);
    expect(validateFlowStep(initialFlowState, 6).isValid).toBe(true);
  });
});
