import { Heading, Text, Flex } from '@radix-ui/themes';
import { CreditCard } from 'lucide-react';

export default function CartoesPage() {
  return (
    <Flex direction="column" gap="2">
      <Flex
        align="center"
        gap="2"
        mb="1"
        display={{ initial: 'none', sm: 'flex' }}
      >
        <CreditCard size={22} />
        <Heading as="h1" size="6" weight="bold">
          Cartões
        </Heading>
      </Flex>
      <Text color="gray" size="3">
        Seus cartões de crédito e débito.
      </Text>
    </Flex>
  );
}
