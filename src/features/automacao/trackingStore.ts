import { create } from 'zustand';

export type ProductStatus = 'Identificado' | 'Aguardando leitura';

export interface TrackingEvent {
  id: string;
  productId: string;
  payload: string;
  status: ProductStatus;
  timestamp: string;
}

interface TrackingState {
  events: TrackingEvent[];
  conveyorRunning: boolean;
  recordRead: (productId: string) => void;
  setConveyorRunning: (running: boolean) => void;
  clearEvents: () => void;
}

export const useTrackingStore = create<TrackingState>((set) => ({
  events: [],
  conveyorRunning: false,
  recordRead: (productId) =>
    set((state) => ({
      events: [
        {
          id: `${productId}-${Date.now()}`,
          productId,
          payload: productId,
          status: 'Identificado',
          timestamp: new Intl.DateTimeFormat('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }).format(new Date()),
        },
        ...state.events,
      ],
    })),
  setConveyorRunning: (conveyorRunning) => set({ conveyorRunning }),
  clearEvents: () => set({ events: [] }),
}));
