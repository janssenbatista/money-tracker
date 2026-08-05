-- Table
CREATE TABLE tb_cc_transactions (
  id uuid primary key default gen_random_uuid (),
  user_id uuid not null references auth.users (id) on delete cascade,
  credit_card_id uuid not null references tb_credit_cards (id) on delete cascade,
  category_id uuid not null references tb_categories (id) on delete restrict,
  purchase_group_id uuid not null,
  description varchar(255) not null,
  amount numeric(12, 2) not null,
  installment_number integer not null default 1,
  total_installments integer not null default 1,
  purchase_date date not null,
  invoice_date date not null,
  created_at timestamptz default now (),
  updated_at timestamptz default now ()
);
-- Grant
GRANT SELECT,
  INSERT,
  UPDATE,
  DELETE ON public.tb_cc_transactions TO authenticated;
-- RLS
ALTER TABLE tb_cc_transactions ENABLE ROW LEVEL SECURITY;
-- Select policy: users can only read their own transactions
CREATE POLICY "tb_cc_transactions: select own transactions" ON public.tb_cc_transactions FOR
SELECT TO authenticated USING (auth.uid () = user_id);
-- Insert policy: users can only insert transactions for themselves
CREATE POLICY "tb_cc_transactions: insert own transactions" ON public.tb_cc_transactions FOR
INSERT TO authenticated WITH CHECK (auth.uid () = user_id);
-- Update policy: users can only update their own transactions
CREATE POLICY "tb_cc_transactions: update own transactions" ON public.tb_cc_transactions FOR
UPDATE TO authenticated USING (auth.uid () = user_id) WITH CHECK (auth.uid () = user_id);
-- Delete policy: users can only delete their own transactions
CREATE POLICY "tb_cc_transactions: delete own transactions" ON public.tb_cc_transactions FOR DELETE TO authenticated USING (auth.uid () = user_id);