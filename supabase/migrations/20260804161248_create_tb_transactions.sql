-- Table
CREATE TABLE tb_transactions (
  id uuid primary key default gen_random_uuid (),
  user_id uuid not null references auth.users (id) on delete cascade,
  account_id uuid not null references tb_accounts (id) on delete cascade,
  category_id uuid not null references tb_categories (id) on delete restrict,
  amount numeric(12, 2) not null,
  type varchar(20) not null check (type in ('income', 'expense')),
  description varchar(255) not null,
  date date not null default current_date,
  created_at timestamptz default now (),
  updated_at timestamptz default now ()
);
-- Grant
GRANT SELECT,
  INSERT,
  UPDATE,
  DELETE ON public.tb_transactions TO authenticated;
-- RLS
ALTER TABLE tb_transactions ENABLE ROW LEVEL SECURITY;
-- Select policy: users can only read their own transactions
CREATE POLICY "tb_transactions: select own transactions" ON public.tb_transactions FOR
SELECT TO authenticated USING (auth.uid () = user_id);
-- Insert policy: users can only insert transactions for themselves
CREATE POLICY "tb_transactions: insert own transactions" ON public.tb_transactions FOR
INSERT TO authenticated WITH CHECK (auth.uid () = user_id);
-- Update policy: users can only update their own transactions
CREATE POLICY "tb_transactions: update own transactions" ON public.tb_transactions FOR
UPDATE TO authenticated USING (auth.uid () = user_id) WITH CHECK (auth.uid () = user_id);
-- Delete policy: users can only delete their own transactions
CREATE POLICY "tb_transactions: delete own transactions" ON public.tb_transactions FOR DELETE TO authenticated USING (auth.uid () = user_id);