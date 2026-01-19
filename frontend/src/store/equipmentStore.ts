import { create } from "zustand";

const equipmentStore = create((set) => ({
  equipmentName: "",
  setEquipmentName: (name: string) => set({ equipmentName: name }),
}));
export default equipmentStore;
