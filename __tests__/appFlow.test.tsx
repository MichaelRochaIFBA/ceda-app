import React, { useState } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { render, screen, fireEvent, within } from '@testing-library/react-native';
import { DemoFlowProvider } from '../src/context/DemoFlowContext';
import { FlowState } from '../src/types/flow';
import Screen1Intro from '../app/index';
import Screen2Service from '../app/step2';
import Screen3Details from '../app/step3';
import Screen4Image from '../app/step4';
import Screen5Location from '../app/step5';
import Screen6Review from '../app/step6';

// Fronteira mínima de navegação: apenas substitui o roteador do expo-router,
// permitindo exercitar as telas reais conectadas ao DemoFlowProvider real.
type RoutePath = '/' | '/step2' | '/step3' | '/step4' | '/step5' | '/step6';

const mockPush = jest.fn();
const mockReplace = jest.fn();
const mockBack = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    back: mockBack,
  }),
}));

const routeComponents: Record<RoutePath, React.ComponentType> = {
  '/': Screen1Intro,
  '/step2': Screen2Service,
  '/step3': Screen3Details,
  '/step4': Screen4Image,
  '/step5': Screen5Location,
  '/step6': Screen6Review,
};

async function renderWithFlow(
  initialRoute: RoutePath,
  initialState?: FlowState
) {
  function TestAppHost() {
    const [history, setHistory] = useState<RoutePath[]>([initialRoute]);
    const currentRoute = history[history.length - 1];

    mockPush.mockImplementation((path: RoutePath) => {
      setHistory((prev) => [...prev, path]);
    });
    mockReplace.mockImplementation((path: RoutePath) => {
      setHistory([path]);
    });
    mockBack.mockImplementation(() => {
      setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    });

    const CurrentScreen = routeComponents[currentRoute];
    return (
      <View style={{ flex: 1 }}>
        <CurrentScreen />
      </View>
    );
  }

  return await render(
    <DemoFlowProvider initialState={initialState}>
      <TestAppHost />
    </DemoFlowProvider>
  );
}

describe('CEDA Mobile - Fluxo Real e Interações das Telas (RNTL)', () => {
  beforeEach(() => {
    mockPush.mockReset();
    mockReplace.mockReset();
    mockBack.mockReset();
  });

  it('percorre as 6 etapas completas e exige confirmação explícita na revisão (RF-06)', async () => {
    await renderWithFlow('/');

    // Etapa 1 — Início
    expect(screen.getByRole('header', { name: 'Apoio com informação visual' })).toBeTruthy();
    expect(screen.getByText('SIMULAÇÃO ACADÊMICA · NENHUM ENVIO REAL')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Começar demonstração' }));

    // Etapa 2 — Atendimento (bloqueia avanço sem seleção)
    expect(screen.getByRole('header', { name: 'Escolha o atendimento' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar para a etapa 3' }));
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByText('Selecione o atendimento de saúde disponível para continuar.')).toBeTruthy();

    await fireEvent.press(screen.getByRole('radio', { name: /Atendimento de saúde/i }));
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar para a etapa 3' }));

    // Etapa 3 — Detalhes (bloqueia sem situação e gravidade)
    expect(screen.getByRole('header', { name: 'O que aconteceu?' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar para a etapa 4' }));
    expect(screen.getByText('Selecione o que aconteceu e a gravidade percebida para continuar.')).toBeTruthy();

    await fireEvent.press(screen.getByRole('radio', { name: /Mal-estar/i }));
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar para a etapa 4' }));
    expect(screen.getByText('Selecione a indicação de gravidade no cenário para continuar.')).toBeTruthy();

    await fireEvent.press(screen.getByRole('radio', { name: /Moderada/i }));
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar para a etapa 4' }));

    // Etapa 4 — Imagem simulada (selecionar e continuar)
    expect(screen.getByRole('header', { name: 'Imagem de apoio' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Selecionar imagem de demonstração' }));
    expect(screen.getByText('Imagem fictícia selecionada')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar para a etapa 5' }));

    // Etapa 5 — Localização fictícia sem GPS
    expect(screen.getByRole('header', { name: 'Localização' })).toBeTruthy();
    expect(screen.getByText('Localização de exemplo, sem GPS.')).toBeTruthy();
    expect(screen.getByText('Eunápolis · BA (local fictício)')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Usar localização de exemplo' }));

    // Etapa 6 — Revisão: dados corretos, SEM mensagem de conclusão ainda
    expect(screen.getByRole('header', { name: 'Revise e conclua' })).toBeTruthy();
    expect(screen.getByText('SAMU · demonstração')).toBeTruthy();
    expect(screen.getByText('Mal-estar · exemplo')).toBeTruthy();
    expect(screen.getByText('Moderada · ilustrativa')).toBeTruthy();
    expect(screen.getByText('Imagem fictícia selecionada')).toBeTruthy();
    expect(screen.getByText('Eunápolis · BA (local fictício)')).toBeTruthy();
    expect(screen.queryByText('Demonstração concluída')).toBeNull();
    expect(screen.queryByText('Nenhum chamado ou informação foi enviado.')).toBeNull();

    // Confirmação explícita exibe mensagem de conclusão e não envio
    await fireEvent.press(screen.getByRole('button', { name: 'Concluir demonstração' }));
    expect(screen.getByRole('header', { name: 'Confirmação da demonstração' })).toBeTruthy();
    expect(screen.getByText('Demonstração concluída')).toBeTruthy();
    expect(screen.getByText('Nenhum chamado ou informação foi enviado.')).toBeTruthy();
    expect(screen.getByText(/não presta socorro, não faz triagem e não substitui canais oficiais/i)).toBeTruthy();
  });

  it('permite voltar do estado de conclusão ao resumo sem perder as escolhas', async () => {
    const filledState: FlowState = {
      service: 'samu',
      situation: 'queda',
      severity: 'alta',
      imageSelected: false,
      locationSelected: true,
      completed: false,
    };

    await renderWithFlow('/step6', filledState);

    await fireEvent.press(screen.getByRole('button', { name: 'Concluir demonstração' }));
    expect(screen.getByText('Demonstração concluída')).toBeTruthy();

    // Botão "Voltar ao resumo" no corpo da tela
    await fireEvent.press(screen.getAllByRole('button', { name: 'Voltar ao resumo' })[1]);
    expect(screen.queryByText('Demonstração concluída')).toBeNull();
    expect(screen.getByRole('button', { name: 'Concluir demonstração' })).toBeTruthy();
    expect(screen.getByText('Queda · exemplo')).toBeTruthy();
    expect(screen.getByText('Alta · ilustrativa')).toBeTruthy();
  });

  it('tocar em "Alterar" leva à etapa correta, preserva demais respostas e exige nova confirmação após concluir', async () => {
    const filledState: FlowState = {
      service: 'samu',
      situation: 'mal_estar',
      severity: 'baixa',
      imageSelected: true,
      locationSelected: true,
      completed: false,
    };

    await renderWithFlow('/step6', filledState);

    // Conclui primeiro
    await fireEvent.press(screen.getByRole('button', { name: 'Concluir demonstração' }));
    expect(screen.getByText('Demonstração concluída')).toBeTruthy();

    // Altera situação (etapa 3)
    await fireEvent.press(screen.getByRole('button', { name: 'Alterar situação' }));
    expect(screen.getByRole('header', { name: 'O que aconteceu?' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('radio', { name: /Acidente/i }));

    // Volta direto para a tela de revisão (etapa 6)
    await fireEvent.press(screen.getByRole('button', { name: 'Voltar para a etapa anterior' }));

    // Deve estar em estado de revisão (NÃO concluído automaticamente) e preservar as demais respostas
    expect(screen.getByRole('header', { name: 'Revise e conclua' })).toBeTruthy();
    expect(screen.queryByText('Demonstração concluída')).toBeNull();
    expect(screen.getByRole('button', { name: 'Concluir demonstração' })).toBeTruthy();
    expect(screen.getByText('Acidente · exemplo')).toBeTruthy();
    expect(screen.getByText('Baixa · ilustrativa')).toBeTruthy();
    expect(screen.getByText('SAMU · demonstração')).toBeTruthy();
    expect(screen.getByText('Imagem fictícia selecionada')).toBeTruthy();
    expect(screen.getByText('Eunápolis · BA (local fictício)')).toBeTruthy();
  });

  it('permite selecionar, remover ou pular a imagem simulada na etapa 4', async () => {
    await renderWithFlow('/step4');

    // Selecionar
    await fireEvent.press(screen.getByRole('button', { name: 'Selecionar imagem de demonstração' }));
    expect(screen.getByText('Imagem fictícia selecionada')).toBeTruthy();

    // Remover
    await fireEvent.press(screen.getByRole('button', { name: 'Remover imagem simulada' }));
    expect(screen.getByText('Imagem ilustrativa')).toBeTruthy();
    expect(screen.getByText('Nenhum arquivo será carregado.')).toBeTruthy();

    // Pular etapa
    await fireEvent.press(screen.getByRole('button', { name: 'Pular esta etapa' }));
    expect(screen.getByRole('header', { name: 'Localização' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Usar localização de exemplo' }));
    expect(screen.getByText('Não anexada')).toBeTruthy();
  });

  it('mantém estado coerente ao voltar e avançar entre etapas', async () => {
    await renderWithFlow('/step2');

    await fireEvent.press(screen.getByRole('radio', { name: /Atendimento de saúde/i }));
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar para a etapa 3' }));

    await fireEvent.press(screen.getByRole('radio', { name: /Queda/i }));
    await fireEvent.press(screen.getByRole('radio', { name: /Alta/i }));
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar para a etapa 4' }));

    // Volta para etapa 3 e confere se as seleções foram mantidas
    await fireEvent.press(screen.getByRole('button', { name: 'Voltar para a etapa anterior' }));
    expect(screen.getByRole('radio', { name: /Queda, selecionado/i })).toBeTruthy();
    expect(screen.getByRole('radio', { name: /Alta, selecionado/i })).toBeTruthy();

    // Volta para etapa 2 e confere se o serviço foi mantido
    await fireEvent.press(screen.getByRole('button', { name: 'Voltar para a etapa anterior' }));
    const samuRadio = screen.getByRole('radio', { name: /Atendimento de saúde.*selecionado/i });
    expect(samuRadio).toBeTruthy();
    expect(samuRadio.props.accessibilityState).toMatchObject({ selected: true, disabled: false });
  });

  it('voltar pelo cabeçalho no estado concluído retorna ao resumo sem sair da etapa 6', async () => {
    const filledState: FlowState = {
      service: 'samu',
      situation: 'mal_estar',
      severity: 'moderada',
      imageSelected: false,
      locationSelected: true,
      completed: false,
    };

    await renderWithFlow('/step6', filledState);
    await fireEvent.press(screen.getByRole('button', { name: 'Concluir demonstração' }));
    expect(screen.getByText('Demonstração concluída')).toBeTruthy();

    // Primeiro botão "Voltar ao resumo" é o do cabeçalho
    await fireEvent.press(screen.getAllByRole('button', { name: 'Voltar ao resumo' })[0]);
    expect(screen.getByRole('header', { name: 'Revise e conclua' })).toBeTruthy();
    expect(screen.queryByText('Demonstração concluída')).toBeNull();
  });

  it('cada controle "Alterar" navega para a etapa correta (serviço, situação, gravidade, imagem e local)', async () => {
    const filledState: FlowState = {
      service: 'samu',
      situation: 'mal_estar',
      severity: 'moderada',
      imageSelected: false,
      locationSelected: true,
      completed: false,
    };

    const cases = [
      { button: 'Alterar serviço', expectedHeader: 'Escolha o atendimento' },
      { button: 'Alterar situação', expectedHeader: 'O que aconteceu?' },
      { button: 'Alterar gravidade', expectedHeader: 'O que aconteceu?' },
      { button: 'Alterar imagem', expectedHeader: 'Imagem de apoio' },
      { button: 'Alterar local', expectedHeader: 'Localização' },
    ];

    for (const item of cases) {
      const { unmount } = await renderWithFlow('/step6', filledState);
      await fireEvent.press(screen.getByRole('button', { name: item.button }));
      expect(screen.getByRole('header', { name: item.expectedHeader })).toBeTruthy();
      await unmount();
    }
  });

  it('exibe controles e indicadores acessíveis corretos, incluindo serviço desativado e ausência de GPS', async () => {
    await renderWithFlow('/step2');
    const disabledOther = screen.getByRole('radio', { name: /Outros serviços/i });
    expect(disabledOther.props.accessibilityState).toMatchObject({ disabled: true, selected: false });
    expect(screen.getByRole('progressbar', { name: 'Etapa 2 de 6' })).toBeTruthy();

    const { unmount } = await renderWithFlow('/step5');
    expect(screen.getByRole('image', { name: /Sem GPS/i })).toBeTruthy();
    expect(screen.getByText('Localização de exemplo, sem GPS.')).toBeTruthy();
    expect(screen.getByText('O mapa e o endereço são apenas ilustrativos.')).toBeTruthy();
    await unmount();
  });

  it('reiniciar limpa todas as escolhas e retorna à tela inicial', async () => {
    const filledState: FlowState = {
      service: 'samu',
      situation: 'outro',
      severity: 'moderada',
      imageSelected: true,
      locationSelected: true,
      completed: true,
    };

    await renderWithFlow('/step6', filledState);
    await fireEvent.press(screen.getByRole('button', { name: 'Voltar ao início' }));

    expect(screen.getByRole('header', { name: 'Apoio com informação visual' })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Começar demonstração' }));
    // Se o estado foi limpo, tentar avançar sem selecionar o atendimento deve exibir alerta
    await fireEvent.press(screen.getByRole('button', { name: 'Continuar para a etapa 3' }));
    expect(screen.getByText('Selecione o atendimento de saúde disponível para continuar.')).toBeTruthy();
  });

  it('todos os controles "Alterar" têm papel de botão, rótulo claro e área mínima >= 48 × 48 sem hitSlop', async () => {
    const filledState: FlowState = {
      service: 'samu',
      situation: 'mal_estar',
      severity: 'moderada',
      imageSelected: false,
      locationSelected: true,
      completed: false,
    };

    await renderWithFlow('/step6', filledState);

    const expectedLabels = [
      'Alterar serviço',
      'Alterar situação',
      'Alterar gravidade',
      'Alterar imagem',
      'Alterar local',
    ];

    for (const label of expectedLabels) {
      const btn = screen.getByRole('button', { name: label });
      expect(btn).toBeTruthy();
      expect(btn.props.hitSlop).toBeUndefined();

      const flattenedStyle = StyleSheet.flatten(
        typeof btn.props.style === 'function'
          ? btn.props.style({ pressed: false })
          : btn.props.style
      );
      expect(flattenedStyle.minWidth).toBeGreaterThanOrEqual(48);
      expect(flattenedStyle.minHeight).toBeGreaterThanOrEqual(48);
    }
  });

  it('usa ícone de saúde neutro na etapa 2 e ícones coerentes nas situações da etapa 3, ocultos para leitores de tela', async () => {
    // Etapa 2: medkit-outline substitui o ícone genérico add (oculto da árvore acessível)
    const step2 = await renderWithFlow('/step2');
    expect(screen.queryByTestId('icon-medkit-outline')).toBeNull();
    const medkitIcon = screen.getByTestId('icon-medkit-outline', { includeHiddenElements: true });
    expect(medkitIcon).toBeTruthy();
    expect(medkitIcon.props.accessibilityElementsHidden).toBe(true);
    expect(medkitIcon.props.importantForAccessibility).toBe('no');
    expect(screen.queryByTestId('icon-add', { includeHiddenElements: true })).toBeNull();
    expect(screen.getByText('Atendimento de saúde')).toBeTruthy();
    expect(screen.getByText('SAMU · demonstração')).toBeTruthy();
    await step2.unmount();

    // Etapa 3: todas as 4 situações usam FontAwesome6 (incluindo Queda -> person-falling)
    // e gravidade permanece sem ícones fixos
    await renderWithFlow('/step3');
    const situationIconCases = [
      { label: 'Mal-estar', iconId: 'fa6-face-frown' },
      { label: 'Queda', iconId: 'fa6-person-falling' },
      { label: 'Acidente', iconId: 'fa6-triangle-exclamation' },
      { label: 'Outro', iconId: 'fa6-ellipsis' },
    ];
    for (const item of situationIconCases) {
      const radio = screen.getByRole('radio', { name: item.label });
      expect(radio).toBeTruthy();
      expect(radio.props.accessibilityState).toMatchObject({ selected: false });
      // Não deve aparecer na árvore acessível do leitor de tela (sem foco separado/duplicado)
      expect(screen.queryByTestId(item.iconId)).toBeNull();
      const icon = within(radio).getByTestId(item.iconId, { includeHiddenElements: true });
      expect(icon).toBeTruthy();
      expect(icon.props.accessibilityElementsHidden).toBe(true);
      expect(icon.props.importantForAccessibility).toBe('no');
    }
    // Sem ícone de seleção antes de escolher qualquer opção
    expect(screen.queryByTestId('icon-checkmark-circle', { includeHiddenElements: true })).toBeNull();

    // Gravidade percebida mantém rótulos sem ícones fixos
    for (const label of ['Baixa', 'Moderada', 'Alta']) {
      const option = screen.getByRole('radio', { name: label });
      expect(option).toBeTruthy();
      expect(option.props.accessibilityState).toMatchObject({ selected: false });
      expect(within(option).queryByTestId(/^fa6-/, { includeHiddenElements: true })).toBeNull();
    }

    // Selecionar Queda e Alta exibe indicadores além da cor e mantém ícones ocultos
    await fireEvent.press(screen.getByRole('radio', { name: 'Queda' }));
    await fireEvent.press(screen.getByRole('radio', { name: 'Alta' }));
    expect(screen.getByRole('radio', { name: 'Queda, selecionado' }).props.accessibilityState).toMatchObject({
      selected: true,
    });
    expect(screen.getByRole('radio', { name: 'Alta, selecionado' }).props.accessibilityState).toMatchObject({
      selected: true,
    });
    expect(screen.queryAllByTestId('icon-checkmark-circle')).toHaveLength(0);
    const checkmarks = screen.getAllByTestId('icon-checkmark-circle', { includeHiddenElements: true });
    expect(checkmarks).toHaveLength(2);
    for (const mark of checkmarks) {
      expect(mark.props.accessibilityElementsHidden).toBe(true);
      expect(mark.props.importantForAccessibility).toBe('no');
    }
  });

  it('verifica dimensões mínimas declaradas (>= 48) sem hitSlop para os demais controles acionáveis nas 6 etapas (RNF-06)', async () => {
    const assertTouchTarget = (
      control: { props: { style?: StyleProp<ViewStyle> | ((state: { pressed: boolean }) => StyleProp<ViewStyle>); hitSlop?: unknown } },
      options?: { allowFullWidth?: boolean }
    ) => {
      expect(control.props.hitSlop).toBeUndefined();
      const rawStyle =
        typeof control.props.style === 'function'
          ? control.props.style({ pressed: false })
          : control.props.style;
      const style = StyleSheet.flatten(rawStyle) as ViewStyle;
      expect(style.minHeight).toBeGreaterThanOrEqual(48);
      if (options?.allowFullWidth && style.width === '100%') {
        expect(style.width).toBe('100%');
      } else {
        expect(style.minWidth).toBeGreaterThanOrEqual(48);
      }
    };

    // Etapa 1
    const s1 = await renderWithFlow('/');
    assertTouchTarget(screen.getByRole('button', { name: 'Começar demonstração' }));
    await s1.unmount();

    // Etapa 2
    const s2 = await renderWithFlow('/step2');
    assertTouchTarget(screen.getByRole('button', { name: 'Voltar para a etapa anterior' }));
    assertTouchTarget(screen.getByRole('radio', { name: /Atendimento de saúde/i }), {
      allowFullWidth: true,
    });
    assertTouchTarget(screen.getByRole('radio', { name: /Outros serviços/i }), {
      allowFullWidth: true,
    });
    assertTouchTarget(screen.getByRole('button', { name: 'Continuar para a etapa 3' }));
    await s2.unmount();

    // Etapa 3
    const s3 = await renderWithFlow('/step3');
    assertTouchTarget(screen.getByRole('button', { name: 'Voltar para a etapa anterior' }));
    for (const label of ['Mal-estar', 'Queda', 'Acidente', 'Outro', 'Baixa', 'Moderada', 'Alta']) {
      assertTouchTarget(screen.getByRole('radio', { name: label }));
    }
    assertTouchTarget(screen.getByRole('button', { name: 'Continuar para a etapa 4' }));
    await s3.unmount();

    // Etapa 4 (sem imagem e com imagem)
    const s4 = await renderWithFlow('/step4');
    assertTouchTarget(screen.getByRole('button', { name: 'Voltar para a etapa anterior' }));
    assertTouchTarget(screen.getByRole('button', { name: 'Selecionar imagem de demonstração' }));
    assertTouchTarget(screen.getByRole('button', { name: 'Pular esta etapa' }));
    assertTouchTarget(screen.getByRole('button', { name: 'Continuar para a etapa 5' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Selecionar imagem de demonstração' }));
    assertTouchTarget(screen.getByRole('button', { name: 'Remover imagem simulada' }));
    await s4.unmount();

    // Etapa 5
    const s5 = await renderWithFlow('/step5');
    assertTouchTarget(screen.getByRole('button', { name: 'Voltar para a etapa anterior' }));
    assertTouchTarget(screen.getByRole('button', { name: 'Usar localização de exemplo' }));
    await s5.unmount();

    // Etapa 6 (revisão e conclusão)
    const filledState: FlowState = {
      service: 'samu',
      situation: 'mal_estar',
      severity: 'moderada',
      imageSelected: false,
      locationSelected: true,
      completed: false,
    };
    const s6 = await renderWithFlow('/step6', filledState);
    assertTouchTarget(screen.getByRole('button', { name: 'Voltar para a etapa anterior' }));
    assertTouchTarget(screen.getByRole('button', { name: 'Concluir demonstração' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Concluir demonstração' }));
    const returnButtons = screen.getAllByRole('button', { name: 'Voltar ao resumo' });
    expect(returnButtons).toHaveLength(2);
    for (const btn of returnButtons) {
      assertTouchTarget(btn);
    }
    assertTouchTarget(screen.getByRole('button', { name: 'Voltar ao início' }));
    await s6.unmount();
  });
});
