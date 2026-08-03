import { Heading, Text, Flex } from '@radix-ui/themes';
import { Settings } from 'lucide-react';

export default function ConfiguracoesPage() {
  return (
    <Flex direction="column" gap="2">
      <Flex
        align="center"
        gap="2"
        mb="1"
        display={{ initial: 'none', sm: 'flex' }}
      >
        <Settings size={22} />
        <Heading as="h1" size="6" weight="bold">
          Configurações
        </Heading>
      </Flex>
      <Text color="gray" size="3">
        Preferências e configurações da conta.
      </Text>
    </Flex>
  );
}
