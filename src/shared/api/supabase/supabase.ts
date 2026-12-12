import { createBrowserClient } from '@supabase/ssr';
import { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from './types';

// Внутренняя переменная для кэширования созданного клиента
let cachedClient: SupabaseClient<Database> | null = null;

/**
 * Очищает URL от возможных дублирующихся суффиксов Rest API
 */
function getCleanUrl(): string {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
        return url.replace(/\/rest\/v1\/?$/, '');
}

/**
 * Ленивый синглтон Supabase для использования в Client Components, хуках и Zustand.
 * Инициализируется строго в момент первого вызова, когда process.env уже доступен.
 */
export function getSupabase(): SupabaseClient<Database> {
    if (!cachedClient) {
        const supabaseUrl = getCleanUrl();
        const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

        // Генерируем ошибку только если функция вызвана, а переменных всё ещё нет
        if (!supabaseUrl || !supabaseAnonKey) {
            throw new Error(
                '@supabase/ssr: URL проекта или API ключ отсутствуют в переменной окружения.'
            );
        }

        cachedClient = createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);
    }

    return cachedClient;
}
