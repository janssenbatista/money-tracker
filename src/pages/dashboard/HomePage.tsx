import { Heading, Text, Flex } from '@radix-ui/themes';
import { LayoutDashboard } from 'lucide-react';

export default function HomePage() {
  return (
    <Flex direction="column" gap="2">
      <Flex
        align="center"
        gap="2"
        mb="1"
        display={{ initial: 'none', sm: 'flex' }}
      >
        <LayoutDashboard size={22} />
        <Heading as="h1" size="6" weight="bold">
          Início
        </Heading>
      </Flex>
      <Text color="gray" size="3">
        Visão geral das suas finanças.
      </Text>
    </Flex>
  );
}
