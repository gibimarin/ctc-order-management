'use client';

import { useState } from 'react';
import { Drawer } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import { Sidebar, SidebarContent } from './Sidebar';
import styles from './AppLayout.module.css';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className={styles.shell}>
      <div className={styles.desktopSidebar}>
        <Sidebar collapsed={collapsed} onCollapse={setCollapsed} />
      </div>

      <Drawer
        className={styles.mobileDrawer}
        placement="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        width={252}
        closable={false}
        styles={{ body: { padding: 0 } }}
        title={null}
      >
        <SidebarContent onNavigate={() => setMobileOpen(false)} />
      </Drawer>

      <div className={styles.main}>
        <div className={styles.mobileTopbar}>
          <button
            type="button"
            className={styles.mobileMenuButton}
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuOutlined />
          </button>
          <span className={styles.mobileBrand}>CourtLine · CTC</span>
        </div>
        {children}
      </div>
    </div>
  );
}
