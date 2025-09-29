import { UserPropTypes } from "@/constants/type";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserStoreState {
  user: UserPropTypes | null;
  setUser: (user: UserPropTypes | null) => void;
  clearUser: () => void;
}

export const userStore = create<UserStoreState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user: UserPropTypes | null) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: "user",
    }
  )
);
