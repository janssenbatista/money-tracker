-- Table
CREATE TABLE tb_categories (
  id uuid primary key default gen_random_uuid (),
  user_id uuid not null references auth.users (id) on delete cascade,
  name varchar(100) not null,
  type varchar(20) not null check (type in ('income', 'expense')),
  color varchar(20) not null,
  created_at timestamptz default now (),
  updated_at timestamptz default now ()
);
-- Grant
GRANT SELECT,
  INSERT,
  UPDATE,
  DELETE ON public.tb_categories TO authenticated;
-- RLS
ALTER TABLE public.tb_categories ENABLE ROW LEVEL SECURITY;
-- Select policy: users can only read their own categories
CREATE POLICY "tb_categories: select own categories" ON public.tb_categories FOR
SELECT TO authenticated USING (auth.uid () = user_id);
-- Insert policy: users can only insert categories for themselves
CREATE POLICY "tb_categories: insert own categories" ON public.tb_categories FOR
INSERT TO authenticated WITH CHECK (auth.uid () = user_id);
-- Update policy: users can only update their own categories
CREATE POLICY "tb_categories: update own categories" ON public.tb_categories FOR
UPDATE TO authenticated USING (auth.uid () = user_id) WITH CHECK (auth.uid () = user_id);
-- Delete policy: users can only delete their own categories
CREATE POLICY "tb_categories: delete own categories" ON public.tb_categories FOR DELETE TO authenticated USING (auth.uid () = user_id);