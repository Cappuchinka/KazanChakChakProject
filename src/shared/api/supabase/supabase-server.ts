import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from './types';

const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/rest\/v1\/?$/, '');
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

/**
 * Создает экземпляр Supabase клиента для серверных компонентов (Server Components,
 * Server Actions и Route Handlers).
 * В Next.js 15+ cookies() является асинхронной функцией.
 */
export async function createServerClientInstance() {
  const cookieStore = await cookies();

  return createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Вызов setAll из чистого Server Component можно игнорировать,
          // если сессия обновляется через Middleware
        }
      },
    },
  });
}
