import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, Mail, Lock, Eye, EyeOff, User } from 'lucide-react';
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
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';

const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, 'O nome deve ter pelo menos 2 caracteres')
      .max(100, 'O nome deve ter no máximo 100 caracteres'),
    email: z.email('Informe um e-mail válido'),
    password: z
      .string()
      .min(8, 'A senha deve ter pelo menos 8 caracteres')
      .regex(/[A-Z]/, 'A senha deve conter pelo menos uma letra maiúscula')
      .regex(/[a-z]/, 'A senha deve conter pelo menos uma letra minúscula')
      .regex(/[0-9]/, 'A senha deve conter pelo menos um dígito')
      .regex(
        /[^A-Za-z0-9]/,
        'A senha deve conter pelo menos um caractere especial',
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'As senhas não coincidem',
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const { signUp, signInWithGoogle } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function handleGoogleSignIn() {
    setGoogleLoading(true);
    await signInWithGoogle();
  }

  async function onSubmit(data: RegisterFormData) {
    setServerError(null);
    setSuccessMessage(null);

    const { error } = await signUp(data.email, data.password, data.name);

    if (error) {
      setServerError('Não foi possível criar a conta. Tente novamente.');
      reset();
      return;
    }

    setSuccessMessage(
      'Conta criada com sucesso! Verifique seu e-mail para confirmar o cadastro.',
    );
    reset();
  }

  return (
    <Flex
      align="center"
      justify="center"
      style={{ minHeight: '100vh', backgroundColor: 'var(--accent-2)' }}
    >
      <Card
        size="4"
        m="4"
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
            Crie sua conta e comece agora
          </Text>
        </Flex>

        {serverError && (
          <Callout.Root color="red" mb="4" size="2">
            <Callout.Text>{serverError}</Callout.Text>
          </Callout.Root>
        )}

        {successMessage && (
          <Callout.Root color="green" mb="4" size="2">
            <Callout.Text>{successMessage}</Callout.Text>
          </Callout.Root>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <Flex direction="column" gap="4">
            {/* Nome */}
            <Box>
              <Text
                as="label"
                htmlFor="name"
                size="3"
                weight="medium"
                mb="1"
                style={{ display: 'block' }}
              >
                Nome
              </Text>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <TextField.Root
                    id="name"
                    type="text"
                    placeholder="Seu nome completo"
                    size="3"
                    color={errors.name ? 'red' : undefined}
                    {...field}
                  >
                    <TextField.Slot>
                      <User size={16} />
                    </TextField.Slot>
                  </TextField.Root>
                )}
              />
              {errors.name && (
                <Text size="1" color="red" mt="1" style={{ display: 'block' }}>
                  {errors.name.message}
                </Text>
              )}
            </Box>

            {/* E-mail */}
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
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField.Root
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    size="3"
                    color={errors.email ? 'red' : undefined}
                    {...field}
                  >
                    <TextField.Slot>
                      <Mail size={16} />
                    </TextField.Slot>
                  </TextField.Root>
                )}
              />
              {errors.email && (
                <Text size="1" color="red" mt="1" style={{ display: 'block' }}>
                  {errors.email.message}
                </Text>
              )}
            </Box>

            {/* Senha */}
            <Box>
              <Text
                as="label"
                htmlFor="password"
                size="3"
                weight="medium"
                mb="1"
                style={{ display: 'block' }}
              >
                Senha
              </Text>
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <TextField.Root
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    size="3"
                    color={errors.password ? 'red' : undefined}
                    {...field}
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
                )}
              />
              {errors.password && (
                <Text size="1" color="red" mt="1" style={{ display: 'block' }}>
                  {errors.password.message}
                </Text>
              )}
            </Box>

            {/* Confirmar Senha */}
            <Box>
              <Text
                as="label"
                htmlFor="confirmPassword"
                size="3"
                weight="medium"
                mb="1"
                style={{ display: 'block' }}
              >
                Confirmar Senha
              </Text>
              <Controller
                name="confirmPassword"
                control={control}
                render={({ field }) => (
                  <TextField.Root
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    size="3"
                    color={errors.confirmPassword ? 'red' : undefined}
                    {...field}
                  >
                    <TextField.Slot>
                      <Lock size={16} />
                    </TextField.Slot>
                    <TextField.Slot
                      side="right"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      style={{ cursor: 'pointer' }}
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </TextField.Slot>
                  </TextField.Root>
                )}
              />
              {errors.confirmPassword && (
                <Text size="1" color="red" mt="1" style={{ display: 'block' }}>
                  {errors.confirmPassword.message}
                </Text>
              )}
            </Box>

            <Button
              data-testid="botao-cadastrar"
              type="submit"
              size="3"
              loading={isSubmitting}
              style={{ width: '100%', marginTop: 4 }}
            >
              Criar conta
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
          Cadastrar com Google
        </Button>

        <Flex justify="center" gap="1" mt="4">
          <Text size="3" color="gray" weight="medium">
            Já tem uma conta?
          </Text>
          <Text
            size="3"
            weight="medium"
            style={{
              color: 'var(--accent-11)',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
            onClick={() => navigate('/login')}
          >
            Entrar
          </Text>
        </Flex>
      </Card>
    </Flex>
  );
}
