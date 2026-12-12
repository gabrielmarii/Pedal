import React from 'react';
import { Screen } from '@/components/Screen';
import { Card, EmptyState } from '@/components/ui';

export default function Mapa() {
  return (
    <Screen title="Mapa" subtitle="Rotas, exploração e navegação">
      <Card>
        <EmptyState
          icon="map-outline"
          title="Mapas chegam na Etapa 2"
          message="O mapa depende de um token do Mapbox (EXPO_PUBLIC_MAPBOX_TOKEN no .env) e de um development build. Até lá, esta aba não mostra nenhum dado geográfico inventado."
        />
      </Card>
    </Screen>
  );
}
