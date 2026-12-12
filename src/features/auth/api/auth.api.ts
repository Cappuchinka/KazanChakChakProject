// @features/auth-page
import type { AuthCredentialsDto } from "@features/auth";

// @shared
import { getSupabase } from "@shared/api";
import type { UserRole } from "@shared/api/supabase/types";

export const getCurrentUser = async (): Promise<{
    isAuthenticated: boolean;
    role: UserRole | null;
}> => {
    const supabase = getSupabase();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        return { isAuthenticated: false, role: null };
    }

    const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

    return {
        isAuthenticated: true,
        role: profileError ? null : profile?.role ?? null,
    };
};

export const authWithEmail = async ({
    email,
    password,
}: AuthCredentialsDto) => {
    const supabase = getSupabase();

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        throw error;
    }

    return data;
};
