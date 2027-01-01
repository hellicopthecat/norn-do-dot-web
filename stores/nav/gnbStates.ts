import {create} from "zustand";

interface IGnbStatesTypes {
  isOpen: boolean;
  toggleOpen: (bool: boolean) => void;
}

export const useGnbStates = create<IGnbStatesTypes>((set) => ({
  isOpen: false,
  toggleOpen: (bool) => set(({}) => ({isOpen: bool})),
}));
