-- Table
CREATE TABLE tb_accounts (
  id uuid primary key default gen_random_uuid (),
  user_id uuid not null references auth.users (id) on delete cascade,
  name varchar(100) not null default 'Carteira',
  balance numeric(12, 2) not null default 0.0,
  created_at timestamptz default now (),
  updated_at timestamptz default now ()
);
-- Grant
GRANT SELECT,
  INSERT,
  UPDATE,
  DELETE ON public.tb_accounts TO authenticated;
-- RLS
ALTER TABLE public.tb_accounts ENABLE ROW LEVEL SECURITY;
-- Select policy: users can only read their own accounts
CREATE POLICY "tb_accounts: pq select own accounts" ON public.tb_accounts AS PERMISSIVE FOR
SELECT TO authenticated USING (auth.uid () = user_id);
-- Update policy: users can only update their own accounts
CREATE POLICY "tb_accounts: update own accounts" ON public.tb_accounts FOR
UPDATE TO authenticated USING (auth.uid () = user_id) WITH CHECK (auth.uid () = user_id);
-- Delete policy: users can only delete their own accounts
CREATE POLICY "tb_accounts: delete own accounts" ON public.tb_accounts FOR DELETE TO authenticated USING (auth.uid () = user_id);