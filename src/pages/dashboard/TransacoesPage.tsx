import { Heading, Text, Flex } from '@radix-ui/themes';
import { ArrowLeftRight } from 'lucide-react';

export default function TransacoesPage() {
  return (
    <Flex direction="column" gap="2">
      <Flex
        align="center"
        gap="2"
        mb="1"
        display={{ initial: 'none', sm: 'flex' }}
      >
        <ArrowLeftRight size={22} />
        <Heading as="h1" size="6" weight="bold">
          Transações
        </Heading>
      </Flex>
      <Text color="gray" size="3">
        Histórico de entradas e saídas.
      </Text>
    </Flex>
  );
}
