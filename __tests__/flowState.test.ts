import {
  initialFlowState,
  flowReducer,
} from '../src/context/DemoFlowContext';

describe('CEDA Mobile - Redutor Real do Fluxo (DemoFlowContext)', () => {
  it('deve inicializar com todos os campos nulos ou falsos (estado limpo)', () => {
    expect(initialFlowState).toEqual({
      service: null,
      situation: null,
      severity: null,
      imageSelected: false,
      locationSelected: false,
      completed: false,
    });
  });

  it('deve registrar a escolha do atendimento SAMU em memória', () => {
    const next = flowReducer(initialFlowState, { type: 'SELECT_SERVICE', service: 'samu' });
    expect(next.service).toBe('samu');
    expect(next.completed).toBe(false);
  });

  it('deve registrar situação e gravidade percebida preservando o serviço', () => {
    let state = flowReducer(initialFlowState, { type: 'SELECT_SERVICE', service: 'samu' });
    state = flowReducer(state, { type: 'SELECT_SITUATION', situation: 'mal_estar' });
    state = flowReducer(state, { type: 'SELECT_SEVERITY', severity: 'moderada' });

    expect(state.service).toBe('samu');
    expect(state.situation).toBe('mal_estar');
    expect(state.severity).toBe('moderada');
    expect(state.completed).toBe(false);
  });

  it('deve alternar e definir explicitamente a imagem simulada sem afetar outros campos', () => {
    let state = flowReducer(initialFlowState, { type: 'SELECT_SERVICE', service: 'samu' });
    state = flowReducer(state, { type: 'TOGGLE_IMAGE' });
    expect(state.imageSelected).toBe(true);

    state = flowReducer(state, { type: 'TOGGLE_IMAGE' });
    expect(state.imageSelected).toBe(false);

    state = flowReducer(state, { type: 'SET_IMAGE_SELECTED', selected: true });
    expect(state.imageSelected).toBe(true);
    expect(state.service).toBe('samu');
  });

  it('deve confirmar localização fictícia sem concluir o fluxo automaticamente', () => {
    const state = flowReducer(initialFlowState, { type: 'CONFIRM_LOCATION' });
    expect(state.locationSelected).toBe(true);
    expect(state.completed).toBe(false);
  });

  it('deve concluir somente com COMPLETE_FLOW e voltar ao resumo com REOPEN_REVIEW preservando escolhas', () => {
    let state = flowReducer(initialFlowState, { type: 'SELECT_SERVICE', service: 'samu' });
    state = flowReducer(state, { type: 'SELECT_SITUATION', situation: 'queda' });
    state = flowReducer(state, { type: 'SELECT_SEVERITY', severity: 'alta' });
    state = flowReducer(state, { type: 'CONFIRM_LOCATION' });
    expect(state.completed).toBe(false);

    state = flowReducer(state, { type: 'COMPLETE_FLOW' });
    expect(state.completed).toBe(true);

    state = flowReducer(state, { type: 'REOPEN_REVIEW' });
    expect(state.completed).toBe(false);
    expect(state.service).toBe('samu');
    expect(state.situation).toBe('queda');
    expect(state.severity).toBe('alta');
    expect(state.locationSelected).toBe(true);
  });

  it('deve invalidar completed ao editar qualquer resposta após concluir (RF-06)', () => {
    const concluded = {
      service: 'samu' as const,
      situation: 'mal_estar' as const,
      severity: 'moderada' as const,
      imageSelected: false,
      locationSelected: true,
      completed: true,
    };

    expect(flowReducer(concluded, { type: 'SELECT_SERVICE', service: 'samu' }).completed).toBe(false);
    expect(flowReducer(concluded, { type: 'SELECT_SITUATION', situation: 'acidente' }).completed).toBe(false);
    expect(flowReducer(concluded, { type: 'SELECT_SEVERITY', severity: 'alta' }).completed).toBe(false);
    expect(flowReducer(concluded, { type: 'TOGGLE_IMAGE' }).completed).toBe(false);
    expect(flowReducer(concluded, { type: 'SET_IMAGE_SELECTED', selected: true }).completed).toBe(false);
    expect(flowReducer(concluded, { type: 'CONFIRM_LOCATION' }).completed).toBe(false);
  });

  it('deve reiniciar completamente o estado ao acionar RESET_FLOW', () => {
    const filled = {
      service: 'samu' as const,
      situation: 'queda' as const,
      severity: 'alta' as const,
      imageSelected: true,
      locationSelected: true,
      completed: true,
    };

    expect(flowReducer(filled, { type: 'RESET_FLOW' })).toEqual(initialFlowState);
  });
});
