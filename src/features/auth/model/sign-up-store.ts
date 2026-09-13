import { create } from "zustand";

import { SignUpDraft } from "../types/auth";

const emptyDraft: SignUpDraft = {
  loginId: "",
  password: "",
  passwordConfirm: "",
  name: "",
  nickname: "",
  nationalityCode: "KR",
  phoneNumber: "",
  safetyAgreed: false,
};

interface SignUpState {
  draft: SignUpDraft;
  update: (values: Partial<SignUpDraft>) => void;
  reset: () => void;
}

export const useSignUpStore = create<SignUpState>((set) => ({
  draft: emptyDraft,
  update: (values) => set((state) => ({ draft: { ...state.draft, ...values } })),
  reset: () => set({ draft: emptyDraft }),
}));
