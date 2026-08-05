import { supabase } from '@/lib/supabase';

export interface TransactionsReturn {
  incomes: number;
  expenses: number;
}

export const getTransactionsByMonth = async (
  date: Date,
): Promise<TransactionsReturn> => {
  const { data, error } = await supabase.rpc('get_transactions_by_month', {
    p_month: date.getMonth() + 1,
    p_year: date.getFullYear(),
  });

  if (error) {
    throw new Error('Error a buscar transações');
  }

  return data[0];
};
