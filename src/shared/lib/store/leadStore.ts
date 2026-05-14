import { create } from 'zustand';

export type LeadSource = 'hero' | 'floating' | 'contact' | 'apartment' | 'project';

export interface LeadPayload {
  source: LeadSource;
  context?: string;
}

interface LeadState {
  open: boolean;
  payload: LeadPayload | null;
  submitting: boolean;
  submitted: boolean;
  openModal: (p?: LeadPayload) => void;
  closeModal: () => void;
  setSubmitting: (v: boolean) => void;
  setSubmitted: (v: boolean) => void;
  reset: () => void;
}

export const useLeadStore = create<LeadState>((set) => ({
  open: false,
  payload: null,
  submitting: false,
  submitted: false,
  openModal: (p) => set({ open: true, payload: p ?? null, submitted: false }),
  closeModal: () => set({ open: false }),
  setSubmitting: (submitting) => set({ submitting }),
  setSubmitted: (submitted) => set({ submitted }),
  reset: () => set({ open: false, payload: null, submitting: false, submitted: false }),
}));
