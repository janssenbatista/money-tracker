import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Landmark,
  CreditCard,
  Tag,
  Settings,
  LogOut,
  DollarSign,
  X,
  CircleUser,
} from 'lucide-react';
import { Box, Flex, Text, Separator } from '@radix-ui/themes';
import { useAuth } from '@/hooks/useAuth';
import styles from './Sidebar.module.css';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Início', end: true },
  { to: '/dashboard/transacoes', icon: ArrowLeftRight, label: 'Transações' },
  { to: '/dashboard/contas', icon: Landmark, label: 'Contas' },
  { to: '/dashboard/cartoes', icon: CreditCard, label: 'Cartões' },
  { to: '/dashboard/categorias', icon: Tag, label: 'Categorias' },
  { to: '/dashboard/configuracoes', icon: Settings, label: 'Configurações' },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const { user, signOut } = useAuth();

  return (
    <>
      {/* Backdrop mobile */}
      <div
        className={`${styles.backdrop} ${open ? styles.backdropVisible : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sidebar panel */}
      <aside className={`${styles.sidebar} ${open ? styles.sidebarOpen : ''}`}>
        {/* Header */}
        <Flex
          align="center"
          justify="between"
          gap="2"
          style={{ padding: '20px 16px' }}
        >
          <Flex align="center" gap="2">
            <div className={styles.logo}>
              <DollarSign size={20} strokeWidth={2.5} />
            </div>
            <Text size="4" weight="bold" className={styles.appName}>
              MoneyTracker
            </Text>
          </Flex>

          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Fechar menu"
          >
            <X size={18} />
          </button>
        </Flex>

        <Separator size="4" my="0" />

        {/* Navigation */}
        <nav className={styles.nav} aria-label="Menu principal">
          <ul className={styles.navList}>
            {navItems.map(({ to, icon: Icon, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                  }
                  onClick={() => {
                    if (window.innerWidth < 768) onClose();
                  }}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Flex align="start" gap="2" ml="4" mb="2">
          <CircleUser size={22} strokeWidth={1.8} />
          <Text size="3" weight="medium">
            {user?.email}
          </Text>
        </Flex>

        {/* Footer */}
        <Box pb="2">
          <Separator size="4" my="0" />
          <button className={styles.signOutBtn} onClick={signOut}>
            <LogOut size={18} strokeWidth={1.8} />
            <span>Sair</span>
          </button>
        </Box>
      </aside>
    </>
  );
}
