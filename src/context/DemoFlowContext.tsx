import React, { createContext, useContext, useReducer, useMemo, useCallback, ReactNode } from 'react';
import {
  FlowState,
  ServiceId,
  SituationId,
  SeverityId,
  StepValidationResult,
} from '../types/flow';

export const initialFlowState: FlowState = {
  service: null,
  situation: null,
  severity: null,
  imageSelected: false,
  locationSelected: false,
  completed: false,
};

export type FlowAction =
  | { type: 'SELECT_SERVICE'; service: ServiceId }
  | { type: 'SELECT_SITUATION'; situation: SituationId }
  | { type: 'SELECT_SEVERITY'; severity: SeverityId }
  | { type: 'TOGGLE_IMAGE' }
  | { type: 'SET_IMAGE_SELECTED'; selected: boolean }
  | { type: 'CONFIRM_LOCATION' }
  | { type: 'COMPLETE_FLOW' }
  | { type: 'REOPEN_REVIEW' }
  | { type: 'RESET_FLOW' };

/**
 * Redutor puro do fluxo demonstrativo.
 * Qualquer alteração em uma escolha invalida automaticamente o estado de conclusão,
 * exigindo nova confirmação explícita na etapa de revisão (RF-06).
 */
export function flowReducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case 'SELECT_SERVICE':
      return { ...state, service: action.service, completed: false };
    case 'SELECT_SITUATION':
      return { ...state, situation: action.situation, completed: false };
    case 'SELECT_SEVERITY':
      return { ...state, severity: action.severity, completed: false };
    case 'TOGGLE_IMAGE':
      return { ...state, imageSelected: !state.imageSelected, completed: false };
    case 'SET_IMAGE_SELECTED':
      return { ...state, imageSelected: action.selected, completed: false };
    case 'CONFIRM_LOCATION':
      return { ...state, locationSelected: true, completed: false };
    case 'COMPLETE_FLOW':
      return { ...state, completed: true };
    case 'REOPEN_REVIEW':
      return { ...state, completed: false };
    case 'RESET_FLOW':
      return initialFlowState;
    default:
      return state;
  }
}

export function validateFlowStep(state: FlowState, step: number): StepValidationResult {
  switch (step) {
    case 1:
      return { isValid: true };
    case 2:
      if (!state.service) {
        return {
          isValid: false,
          missingFieldLabel: 'Atendimento',
          instructionMessage: 'Selecione o atendimento de saúde disponível para continuar.',
        };
      }
      return { isValid: true };
    case 3:
      if (!state.situation && !state.severity) {
        return {
          isValid: false,
          missingFieldLabel: 'Situação e Gravidade',
          instructionMessage: 'Selecione o que aconteceu e a gravidade percebida para continuar.',
        };
      }
      if (!state.situation) {
        return {
          isValid: false,
          missingFieldLabel: 'Situação',
          instructionMessage: 'Selecione uma opção em "Situação" para continuar.',
        };
      }
      if (!state.severity) {
        return {
          isValid: false,
          missingFieldLabel: 'Gravidade percebida',
          instructionMessage: 'Selecione a indicação de gravidade no cenário para continuar.',
        };
      }
      return { isValid: true };
    case 4:
      // Imagem é opcional nesta demonstração
      return { isValid: true };
    case 5:
      // Localização fictícia
      return { isValid: true };
    case 6:
      return { isValid: true };
    default:
      return { isValid: true };
  }
}

interface DemoFlowContextData {
  state: FlowState;
  selectService: (service: ServiceId) => void;
  selectSituation: (situation: SituationId) => void;
  selectSeverity: (severity: SeverityId) => void;
  toggleImage: () => void;
  setImageSelected: (selected: boolean) => void;
  confirmLocation: () => void;
  completeFlow: () => void;
  reopenReview: () => void;
  resetFlow: () => void;
  canAdvanceFromStep: (step: number) => StepValidationResult;
}

const DemoFlowContext = createContext<DemoFlowContextData | undefined>(undefined);

export const DemoFlowProvider: React.FC<{
  children: ReactNode;
  initialState?: FlowState;
}> = ({ children, initialState = initialFlowState }) => {
  const [state, dispatch] = useReducer(flowReducer, initialState);

  const selectService = useCallback((service: ServiceId) => {
    dispatch({ type: 'SELECT_SERVICE', service });
  }, []);

  const selectSituation = useCallback((situation: SituationId) => {
    dispatch({ type: 'SELECT_SITUATION', situation });
  }, []);

  const selectSeverity = useCallback((severity: SeverityId) => {
    dispatch({ type: 'SELECT_SEVERITY', severity });
  }, []);

  const toggleImage = useCallback(() => {
    dispatch({ type: 'TOGGLE_IMAGE' });
  }, []);

  const setImageSelected = useCallback((selected: boolean) => {
    dispatch({ type: 'SET_IMAGE_SELECTED', selected });
  }, []);

  const confirmLocation = useCallback(() => {
    dispatch({ type: 'CONFIRM_LOCATION' });
  }, []);

  const completeFlow = useCallback(() => {
    dispatch({ type: 'COMPLETE_FLOW' });
  }, []);

  const reopenReview = useCallback(() => {
    dispatch({ type: 'REOPEN_REVIEW' });
  }, []);

  const resetFlow = useCallback(() => {
    dispatch({ type: 'RESET_FLOW' });
  }, []);

  const canAdvanceFromStep = useCallback(
    (step: number): StepValidationResult => validateFlowStep(state, step),
    [state]
  );

  const contextValue = useMemo(
    () => ({
      state,
      selectService,
      selectSituation,
      selectSeverity,
      toggleImage,
      setImageSelected,
      confirmLocation,
      completeFlow,
      reopenReview,
      resetFlow,
      canAdvanceFromStep,
    }),
    [
      state,
      selectService,
      selectSituation,
      selectSeverity,
      toggleImage,
      setImageSelected,
      confirmLocation,
      completeFlow,
      reopenReview,
      resetFlow,
      canAdvanceFromStep,
    ]
  );

  return (
    <DemoFlowContext.Provider value={contextValue}>
      {children}
    </DemoFlowContext.Provider>
  );
};

export const useDemoFlow = (): DemoFlowContextData => {
  const context = useContext(DemoFlowContext);
  if (!context) {
    throw new Error('useDemoFlow deve ser usado dentro de um DemoFlowProvider');
  }
  return context;
};
