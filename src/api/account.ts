import { supabase } from '@/lib/supabase';

export const getTotalBalance = async (): Promise<number> => {
  const { data, error } = await supabase.from('tb_accounts').select('*');

  if (error) {
    throw new Error('Erro ao buscar contas');
  }

  const totalBalance: number = data.reduce(
    (acc, account) => acc + account.balance,
    0,
  );

  return totalBalance;
};
