-- Table
CREATE TABLE tb_credit_cards (
  id uuid primary key default gen_random_uuid (),
  user_id uuid not null references auth.users (id) on delete cascade,
  name varchar(100) not null,
  closing_day integer not null check (
    closing_day between 1 and 31
  ),
  due_day integer not null check (
    due_day between 1 and 31
  ),
  credit_limit numeric(12, 2) not null default 0.0,
  color varchar(20) not null,
  created_at timestamptz default now (),
  updated_at timestamptz default now ()
);
-- Grant
GRANT SELECT,
  INSERT,
  UPDATE,
  DELETE ON public.tb_credit_cards TO authenticated;
-- RLS
ALTER TABLE public.tb_credit_cards ENABLE ROW LEVEL SECURITY;
-- Select policy: users can only read their own credit_cards
CREATE POLICY "tb_credit_cards: select own credit_cards" ON public.tb_credit_cards FOR
SELECT TO authenticated USING (auth.uid () = user_id);
-- Insert policy: users can only insert credit_cards for themselves
CREATE POLICY "tb_credit_cards: insert own credit_cards" ON public.tb_credit_cards FOR
INSERT TO authenticated WITH CHECK (auth.uid () = user_id);
-- Update policy: users can only update their own credit_cards
CREATE POLICY "tb_credit_cards: update own credit_cards" ON public.tb_credit_cards FOR
UPDATE TO authenticated USING (auth.uid () = user_id) WITH CHECK (auth.uid () = user_id);
-- Delete policy: users can only delete their own credit_cards
CREATE POLICY "tb_credit_cards: delete own credit_cards" ON public.tb_credit_cards FOR DELETE TO authenticated USING (auth.uid () = user_id);