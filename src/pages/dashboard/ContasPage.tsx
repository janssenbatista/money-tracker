import { Heading, Text, Flex } from '@radix-ui/themes';
import { Landmark } from 'lucide-react';

export default function ContasPage() {
  return (
    <Flex direction="column" gap="2">
      <Flex
        align="center"
        gap="2"
        mb="1"
        display={{ initial: 'none', sm: 'flex' }}
      >
        <Landmark size={22} />
        <Heading as="h1" size="6" weight="bold">
          Contas
        </Heading>
      </Flex>
      <Text color="gray" size="3">
        Gerencie suas contas bancárias.
      </Text>
    </Flex>
  );
}
