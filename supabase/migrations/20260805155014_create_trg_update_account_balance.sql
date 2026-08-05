CREATE OR REPLACE FUNCTION public.update_account_balance() RETURNS TRIGGER LANGUAGE plpgsql
SET search_path = '' AS $$ BEGIN -- Se for INSERT, adiciona ou subtrai do saldo dependendo do tipo
  IF (TG_OP = 'INSERT') THEN
UPDATE public.tb_accounts
SET balance = CASE
    WHEN NEW.type = 'income' THEN balance + NEW.amount
    WHEN NEW.type = 'expense' THEN balance - NEW.amount
    ELSE balance
  END
WHERE id = NEW.account_id;
-- Reverte a operação
ELSIF (TG_OP = 'DELETE') THEN
UPDATE public.tb_accounts
SET balance = CASE
    WHEN OLD.type = 'income' THEN balance - OLD.amount
    WHEN OLD.type = 'expense' THEN balance + OLD.amount
    ELSE balance
  END
WHERE id = OLD.account_id;
-- Se for UPDATE (ex: alterou o valor, tipo ou a conta)
ELSIF (TG_OP = 'UPDATE') THEN -- 1. Estorna o valor antigo da conta antiga
UPDATE public.tb_accounts
SET balance = CASE
    WHEN OLD.type = 'income' THEN balance - OLD.amount
    WHEN OLD.type = 'expense' THEN balance + OLD.amount
    ELSE balance
  END
WHERE id = OLD.account_id;
-- 2. Aplica o valor novo na conta nova
UPDATE public.tb_accounts
SET balance = CASE
    WHEN NEW.type = 'income' THEN balance + NEW.amount
    WHEN NEW.type = 'expense' THEN balance - NEW.amount
    ELSE balance
  END
WHERE id = NEW.account_id;
END IF;
RETURN NULL;
END;
$$;
-- Trigger
CREATE TRIGGER trg_update_account_balance
AFTER
INSERT
  OR
UPDATE
  OR DELETE ON public.tb_transactions FOR EACH ROW EXECUTE FUNCTION public.update_account_balance();