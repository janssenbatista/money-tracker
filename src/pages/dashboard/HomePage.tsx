import {
  Heading,
  Text,
  Flex,
  Card,
  Grid,
  IconButton,
  Skeleton,
  Callout,
} from '@radix-ui/themes';
import {
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  TrendingDown,
  TrendingUp,
  Wallet,
  AlertCircle,
} from 'lucide-react';
import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getTotalBalance } from '@/api/account';
import { getTransactionsByMonth } from '@/api/transaction';

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export default function HomePage() {
  const [refDate, setRefDate] = useState(new Date());

  // const queryClient = useQueryClient();

  const {
    isLoading: loadingTotalBalance,
    error: accountsError,
    data: totalBalance,
  } = useQuery({
    queryKey: ['accounts'],
    queryFn: getTotalBalance,
  });

  const {
    isLoading: loadingTransactions,
    error: transactionsError,
    data: { incomes, expenses } = {},
  } = useQuery({
    queryKey: ['transactions', refDate],
    queryFn: () => getTransactionsByMonth(refDate),
  });

  const changeMonth = (delta: number) => {
    const d = new Date(refDate);
    d.setMonth(d.getMonth() + delta);
    setRefDate(d);
  };

  return (
    <Flex direction="column" gap="2">
      <Flex
        align="center"
        gap="2"
        mb="1"
        display={{ initial: 'none', sm: 'flex' }}
      >
        <LayoutDashboard size={22} />
        <Heading as="h1" size="6" weight="bold" data-testid="title">
          Início
        </Heading>
      </Flex>

      <Flex align="center" justify="between" mb="2">
        <Text color="gray" size="3">
          Visão geral das suas finanças.
        </Text>
        <Flex align="center" gap="4">
          <IconButton
            variant="soft"
            onClick={() => changeMonth(-1)}
            data-testid="month-decrease-button"
          >
            <ChevronLeft />
          </IconButton>
          <Text
            weight="medium"
            align="center"
            style={{ minWidth: '140px' }}
            data-testid="current-month"
          >
            {refDate.toLocaleDateString('pt-BR', {
              month: 'long',
              year: 'numeric',
            })}
          </Text>
          <IconButton
            variant="soft"
            onClick={() => changeMonth(1)}
            data-testid="month-increase-button"
          >
            <ChevronRight />
          </IconButton>
        </Flex>
      </Flex>

      {(accountsError || transactionsError) && (
        <Callout.Root color="red" mb="2" data-testid="error-message">
          <Callout.Icon>
            <AlertCircle size={16} />
          </Callout.Icon>
          <Callout.Text>{'Erro ao buscar os dados'}</Callout.Text>
        </Callout.Root>
      )}

      <Grid gap="4" columns={{ initial: '1', md: '2', lg: '3' }}>
        {/* Receitas */}
        <Skeleton loading={loadingTransactions}>
          <Card size="2" style={{ minWidth: '250px' }}>
            <Flex justify="between" mb="2">
              <Heading as="h2" size="4" weight="regular">
                Receitas
              </Heading>
              <TrendingUp color="green" size={18} />
            </Flex>
            <Text
              size="5"
              weight="bold"
              color="green"
              data-testid="incomes-value"
            >
              {incomes ? formatCurrency(incomes) : formatCurrency(0)}
            </Text>
          </Card>
        </Skeleton>

        {/* Despesas */}
        <Skeleton loading={loadingTransactions}>
          <Card size="2" style={{ minWidth: '250px' }}>
            <Flex justify="between" mb="2">
              <Heading as="h2" size="4" weight="regular">
                Despesas
              </Heading>
              <TrendingDown color="red" size={18} />
            </Flex>
            <Text
              size="5"
              weight="bold"
              color="red"
              data-testid="expenses-value"
            >
              {expenses ? formatCurrency(expenses) : formatCurrency(0)}
            </Text>
          </Card>
        </Skeleton>

        {/* Saldo Geral */}
        <Skeleton loading={loadingTotalBalance}>
          <Card size="2" style={{ minWidth: '250px' }}>
            <Flex justify="between" mb="2">
              <Heading as="h2" size="4" weight="regular">
                Saldo Geral
              </Heading>
              <Wallet size={18} />
            </Flex>
            <Text
              size="5"
              weight="bold"
              color={totalBalance! >= 0 ? 'green' : 'red'}
              data-testid="total-balance-value"
            >
              {totalBalance ? formatCurrency(totalBalance) : formatCurrency(0)}
            </Text>
          </Card>
        </Skeleton>
      </Grid>
    </Flex>
  );
}
