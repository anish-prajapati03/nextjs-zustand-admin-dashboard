import { create } from "zustand";
import api from "@/lib/axios";

export const useUserStore = create((set, get) => ({
    users: [],
    total: 0,

    fetchUsers: async (limit = 10, skip = 0) => {

        // ✅ CACHE CHECK
        const existingUsers = (get() as any).users;

        if (existingUsers.length > 0 && skip === 0) {
            console.log("Using cached users");
            return;
        }

        const res = await api.get(`/users?limit=${limit}&skip=${skip}`);

        set({
            users: res.data.users,
            total: res.data.total,
        });
    },
}));
