import React from 'react';
import { Screen } from '@/components/Screen';
import { Card, EmptyState } from '@/components/ui';

export default function Pedalar() {
  return (
    <Screen title="Pedalar" subtitle="Registro de pedalada por GPS">
      <Card>
        <EmptyState
          icon="locate-outline"
          title="Gravação por GPS chega na Etapa 2"
          message="O registro em segundo plano (tela bloqueada) exige permissão de localização e um development build. Esta tela ainda não grava nada, e por isso não há botão de iniciar aqui."
        />
      </Card>
    </Screen>
  );
}
