import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const mockStore = new Map<string, Record<string, unknown>[]>();

function createMockSupabaseClient(): SupabaseClient {
  console.warn(
    '[Margalla Dental Studio] Supabase env vars not configured — using in-memory fallback for form submissions.'
  );

  return {
    from(table: string) {
      return {
        insert: async (payload: Record<string, unknown> | Record<string, unknown>[]) => {
          const rows = mockStore.get(table) ?? [];
          const items = Array.isArray(payload) ? payload : [payload];
          for (const item of items) {
            rows.push({
              id: crypto.randomUUID(),
              ...item,
              created_at: new Date().toISOString(),
            });
          }
          mockStore.set(table, rows);
          return { data: items, error: null, count: items.length, status: 201, statusText: 'Created' };
        },
        select: async () => {
          const rows = mockStore.get(table) ?? [];
          return { data: rows, error: null, count: rows.length, status: 200, statusText: 'OK' };
        },
      };
    },
  } as unknown as SupabaseClient;
}

export const supabase: SupabaseClient =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : createMockSupabaseClient();
