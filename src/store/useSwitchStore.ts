import { create } from 'zustand';

interface SwitchState {
  isOn: boolean;
  count: number;
  onlineUsers: number;
  isOverloaded: boolean;
  
  // Actions
  toggle: () => void;
  setCount: (count: number) => void;
  // No longer needed: syncWithSupabase, subscribeToRealtime
}

export const useSwitchStore = create<SwitchState>((set) => ({
  isOn: false,
  count: 8492, // Initial mock value
  onlineUsers: 42, // Static mock for now, or randomize later
  isOverloaded: false,

  toggle: () => {
    set((state) => {
        const newState = !state.isOn;
        return {
            isOn: newState,
            count: state.count + 1,
            isOverloaded: newState,
            // Randomly fluctuate online users for "life"
            onlineUsers: state.onlineUsers + (Math.random() > 0.5 ? 1 : -1)
        };
    });
  },

  setCount: (count) => set({ count }),
}));
