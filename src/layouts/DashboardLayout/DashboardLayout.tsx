import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import styles from './DashboardLayout.module.css';
import { getLocationTitle } from '@/utils/location';
import { Box, Flex, Heading, IconButton } from '@radix-ui/themes';

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const title = getLocationTitle(location.pathname);

  return (
    <Flex className={styles.layout}>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <Flex direction="column" className={styles.content}>
        {/* Mobile top bar */}
        <Flex gap="2" align="center" px="4" py="3" className={styles.topbar}>
          <IconButton
            className={styles.menuBtn}
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu size={22} />
          </IconButton>
          <Heading as="h1">{title}</Heading>
        </Flex>

        {/* Page content via router outlet */}
        <Box asChild p={{ initial: '4', sm: '5' }} className={styles.main}>
          <main>
            <Outlet />
          </main>
        </Box>
      </Flex>
    </Flex>
  );
}
