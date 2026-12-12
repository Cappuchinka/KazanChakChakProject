"use client";

import { useEffect, useState } from "react";
import { getCurrentUser } from "@features/auth/api";
import type { UserRole } from "@shared/api/supabase/types";

interface CurrentUserState {
    isAuthenticated: boolean;
    role: UserRole | null;
}

const initialState: CurrentUserState = {
    isAuthenticated: false,
    role: null,
};

export const useCurrentUser = (): CurrentUserState => {
    const [currentUser, setCurrentUser] = useState(initialState);

    useEffect(() => {
        let isActive = true;
        const loadCurrentUser = async () => {
            try {
                const user = await getCurrentUser();
                if (isActive) setCurrentUser(user);
            } catch {
                if (isActive) setCurrentUser(initialState);
            }
        };

        void loadCurrentUser();
        return () => {
            isActive = false;
        };
    }, []);

    return currentUser;
};
