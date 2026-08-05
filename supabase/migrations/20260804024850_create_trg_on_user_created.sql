-- Function
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path = '' AS $$ BEGIN
INSERT INTO public.tb_categories (user_id, name, type, color)
VALUES (NEW.id, 'Alimentação', 'expense', '#ef4444'),
  (NEW.id, 'Moradia', 'expense', '#f97316'),
  (NEW.id, 'Transporte', 'expense', '#eab308'),
  (NEW.id, 'Saúde', 'expense', '#ec4899'),
  (NEW.id, 'Educação', 'expense', '#8b5cf6'),
  (NEW.id, 'Lazer', 'expense', '#14b8a6'),
  (NEW.id, 'Salário', 'income', '#22c55e'),
  (NEW.id, 'Investimentos', 'income', '#3b82f6'),
  (NEW.id, 'Freelance', 'income', '#6366f1');
INSERT INTO public.tb_accounts (user_id, name, balance)
VALUES (NEW.id, 'Carteira', 0.00);
RETURN NEW;
END;
$$;
-- Revoke
REVOKE EXECUTE ON FUNCTION public.handle_new_user()
FROM PUBLIC;
-- Trigger
CREATE TRIGGER on_auth_user_created
AFTER
INSERT ON auth.users FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();