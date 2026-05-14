import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWalletStore = create(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      candidateName: '',
      candidateId: '',

      login: (name, id) => set({ isLoggedIn: true, candidateName: name, candidateId: id }),
      logout: () => set({
        isLoggedIn: false,
        candidateName: '',
        candidateId: '',
        credentials: [],
        failedClaims: [],
        disclosures: {},
        shareLinks: [],
      }),

      resumeUploaded: false,
      resumeFileName: '',
      setResumeUploaded: (fileName) => set({ resumeUploaded: true, resumeFileName: fileName }),

      credentials: [],
      addCredential: (cred) => set((state) => ({ credentials: [...state.credentials, cred] })),
      updateCredentialStatus: (id, status) => set((state) => ({
        credentials: state.credentials.map((c) => c.id === id ? { ...c, status } : c),
      })),
      clearCredentials: () => set({ credentials: [], failedClaims: [] }),

      failedClaims: [],
      addFailedClaim: (claim) => set((state) => ({ failedClaims: [...state.failedClaims, claim] })),

      disclosures: {},
      setDisclosure: (credentialId, fieldKey, visible) => set((state) => ({
        disclosures: { ...state.disclosures, [`${credentialId}.${fieldKey}`]: visible },
      })),
      isDisclosed: (credentialId, fieldKey) => {
        const key = `${credentialId}.${fieldKey}`;
        const value = get().disclosures[key];
        return value === undefined ? true : value;
      },

      shareLinks: [],
      addShareLink: (link) => set((state) => ({ shareLinks: [...state.shareLinks, link] })),
    }),
    { name: 'verifast-wallet' }
  )
);