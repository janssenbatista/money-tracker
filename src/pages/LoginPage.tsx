import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import {
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Separator,
  Text,
  TextField,
  Callout,
} from '@radix-ui/themes';
import { useAuth } from '@/hooks/useAuth';

export function LoginPage() {
  const navigate = useNavigate();
  const { signIn, signInWithGoogle } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogleSignIn() {
    setGoogleLoading(true);
    await signInWithGoogle();
  }

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      setError('E-mail ou senha incorretos. Verifique suas credenciais.');
      setLoading(false);
      return;
    }

    navigate('/dashboard');
  }

  return (
    <Flex
      align="center"
      justify="center"
      style={{ minHeight: '100vh', backgroundColor: 'var(--accent-2)' }}
    >
      <Card
        size="4"
        mx="4"
        variant="surface"
        style={{ width: '100%', maxWidth: 600 }}
      >
        <Flex direction="column" align="center" gap="2" mb="3">
          <Flex
            align="center"
            justify="center"
            style={{
              width: 48,
              height: 48,
              borderRadius: 'var(--radius-3)',
              background: 'var(--accent-9)',
              color: 'var(--accent-contrast)',
            }}
          >
            <DollarSign size={32} strokeWidth={2.5} />
          </Flex>
          <Heading size="7" weight="bold">
            MoneyTracker
          </Heading>
          <Text size="3" color="gray" align="center">
            Suas finanças sob controle
          </Text>
        </Flex>

        {error && (
          <Callout.Root color="red" mb="4" size="2">
            <Callout.Text>{error}</Callout.Text>
          </Callout.Root>
        )}

        <form onSubmit={handleSubmit}>
          <Flex direction="column" gap="4">
            <Box>
              <Text
                as="label"
                htmlFor="email"
                size="3"
                weight="medium"
                mb="1"
                style={{ display: 'block' }}
              >
                E-mail
              </Text>
              <TextField.Root
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => {
                  setError('');
                  setEmail(e.target.value);
                }}
                required
                size="3"
              >
                <TextField.Slot>
                  <Mail size={16} />
                </TextField.Slot>
              </TextField.Root>
            </Box>

            <Box>
              <Flex justify="between" align="center" mb="1">
                <Text as="label" htmlFor="password" size="3" weight="medium">
                  Senha
                </Text>
                <Text
                  size="2"
                  weight="medium"
                  style={{ color: 'var(--accent-11)', cursor: 'pointer' }}
                >
                  Esqueceu a senha?
                </Text>
              </Flex>
              <TextField.Root
                data-testid="senha"
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setError('');
                  setPassword(e.target.value);
                }}
                required
                size="3"
              >
                <TextField.Slot>
                  <Lock size={16} />
                </TextField.Slot>
                <TextField.Slot
                  side="right"
                  onClick={() => setShowPassword((v) => !v)}
                  style={{ cursor: 'pointer' }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </TextField.Slot>
              </TextField.Root>
            </Box>

            <Button
              data-testid="botao-entrar"
              type="submit"
              size="3"
              loading={loading}
              style={{ width: '100%', marginTop: 4 }}
            >
              Entrar
            </Button>
          </Flex>
        </form>

        <Flex align="center" gap="3" my="3">
          <Separator style={{ flex: 1 }} />
          <Text size="2" color="gray" weight="medium">
            ou
          </Text>
          <Separator style={{ flex: 1 }} />
        </Flex>

        <Button
          variant="outline"
          size="3"
          style={{ width: '100%' }}
          loading={googleLoading}
          onClick={handleGoogleSignIn}
          type="button"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Entrar com Google
        </Button>

        <Flex justify="center" gap="1" mt="4">
          <Text size="3" color="gray" weight="medium">
            Não tem uma conta?
          </Text>
          <Text
            size="3"
            weight="medium"
            style={{
              color: 'var(--accent-11)',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
            onClick={() => navigate('/register')}
          >
            Cadastre-se
          </Text>
        </Flex>
      </Card>
    </Flex>
  );
}
