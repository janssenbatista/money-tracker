import { Heading, Text, Flex } from '@radix-ui/themes';
import { Tag } from 'lucide-react';

export default function CategoriasPage() {
  return (
    <Flex direction="column" gap="2">
      <Flex
        align="center"
        gap="2"
        mb="1"
        display={{ initial: 'none', sm: 'flex' }}
      >
        <Tag size={22} />
        <Heading as="h1" size="6" weight="bold">
          Categorias
        </Heading>
      </Flex>
      <Text color="gray" size="3">
        Organize suas categorias de gastos.
      </Text>
    </Flex>
  );
}
