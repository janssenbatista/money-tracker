-- Table
CREATE OR REPLACE FUNCTION public.get_transactions_by_month(p_month integer, p_year integer) RETURNS TABLE (incomes numeric, expenses numeric) LANGUAGE plpgsql
SET search_path = '' AS $$ BEGIN RETURN QUERY
SELECT COALESCE(
    SUM(
      CASE
        WHEN type = 'income' THEN amount
        ELSE 0
      END
    ),
    0
  ) AS incomes,
  COALESCE(
    SUM(
      CASE
        WHEN type = 'expense' THEN amount
        ELSE 0
      END
    ),
    0
  ) AS expenses
FROM public.tb_transactions
WHERE EXTRACT(
    MONTH
    FROM date
  ) = p_month
  AND EXTRACT(
    YEAR
    FROM date
  ) = p_year;
END;
$$;
-- Grant
GRANT EXECUTE ON FUNCTION public.get_transactions_by_month(integer, integer) TO authenticated;