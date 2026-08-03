import { useAuth } from '@/hooks/useAuth';
import { Flex, Heading, Button } from '@radix-ui/themes';

export default function DashboardPage() {
  const { signOut } = useAuth();

  return (
    <Flex
      direction="column"
      gap="2"
      justify="center"
      align="center"
      style={{ height: '100dvh' }}
    >
      <Heading as="h1" weight="bold">
        Dashboard
      </Heading>
      <Button onClick={signOut}>Sair</Button>
    </Flex>
  );
}
