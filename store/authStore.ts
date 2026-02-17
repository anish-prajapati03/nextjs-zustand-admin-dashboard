import { create } from "zustand";
import api from "@/lib/axios";

interface AuthState {
    token: string | null;
    login: (username: string, password: string) => Promise<boolean>;
    logout: () => void;
    loadUserFromStorage: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    token: null,

    // ✅ LOGIN
    login: async (username, password) => {
        try {
            const res = await api.post("/auth/login", {
                username,
                password,
            });

            const token = res.data.token;

            set({ token });
            localStorage.setItem("token", token);

            return true;
        } catch (error) {
            console.error("Login failed:", error);
            return false;
        }
    },

    // ✅ LOGOUT
    logout: () => {
        localStorage.removeItem("token");
        set({ token: null });
    },

    // ✅ AUTO LOGIN AFTER REFRESH
    loadUserFromStorage: () => {
        if (typeof window === "undefined") return;

        const token = localStorage.getItem("token");

        if (token) {
            set({ token });
        }
    },
}));
