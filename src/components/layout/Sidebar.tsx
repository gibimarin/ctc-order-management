'use client';

import {
  AuditOutlined,
  BankOutlined,
  DashboardOutlined,
  EnvironmentOutlined,
  FileTextOutlined,
  LogoutOutlined,
  MoonOutlined,
  SettingOutlined,
  SunOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Button, Tooltip } from 'antd';
import { useAppStore, type TabKey } from '@/store/useAppStore';
import { useThemeStore } from '@/store/useThemeStore';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: <DashboardOutlined /> },
  { key: 'orders', label: 'Orders', icon: <FileTextOutlined />, badge: 121 },
  { key: 'clerks', label: 'Clerks', icon: <TeamOutlined /> },
  { key: 'courts', label: 'Courts', icon: <BankOutlined /> },
  { key: 'districts', label: 'Districts', icon: <EnvironmentOutlined /> },
  { key: 'eligible-users', label: 'Eligible Users', icon: <UserOutlined /> },
];

function brandMark() {
  return (
    <span className={styles.brandMark} aria-hidden="true">
      <AuditOutlined />
    </span>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const darkMode = useThemeStore((s) => s.darkMode);
  const toggleDarkMode = useThemeStore((s) => s.toggleDarkMode);
  const orders = useAppStore((s) => s.orders);

  const handleNav = (key: string) => {
    if (key === 'dashboard') {
      setActiveTab('orders');
    } else if ((['orders', 'clerks', 'courts', 'districts', 'eligible-users'] as string[]).includes(key)) {
      setActiveTab(key as TabKey);
    }
    onNavigate?.();
  };

  return (
    <div className={styles.sidebarInner}>
      <div className={styles.brand}>
        {brandMark()}
        <span className={styles.brandName}>CourtLine</span>
        <span className={styles.brandTag}>CTC</span>
      </div>

      <nav className={styles.nav} aria-label="Main navigation">
        <p className={styles.navLabel}>MENU</p>
        {NAV_ITEMS.map((item) => {
          const active =
            item.key === 'dashboard' ? activeTab === 'orders' : activeTab === item.key;
          return (
            <Tooltip key={item.key} title={item.label} placement="right">
              <button
                type="button"
                className={`${styles.navItem} ${active ? styles.navItemActive : ''}`}
                onClick={() => handleNav(item.key)}
                aria-current={active ? 'page' : undefined}
              >
                <span className={styles.navIcon} aria-hidden="true">
                  {item.icon}
                </span>
                <span className={styles.navLabelText}>{item.label}</span>
                {item.key === 'orders' ? (
                  <span className={styles.navBadge}>{orders.length}</span>
                ) : null}
              </button>
            </Tooltip>
          );
        })}
      </nav>

      <div className={styles.sidebarFooter}>
        <Tooltip title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'} placement="right">
          <Button
            type="text"
            className={styles.footerButton}
            icon={darkMode ? <SunOutlined /> : <MoonOutlined />}
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <span className={styles.footerButtonText}>
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </span>
          </Button>
        </Tooltip>
        <Button
          type="text"
          className={styles.footerButton}
          icon={<SettingOutlined />}
          onClick={() => {}}
          aria-label="Settings"
        >
          <span className={styles.footerButtonText}>Settings</span>
        </Button>
        <Button
          type="text"
          className={styles.footerButton}
          icon={<LogoutOutlined />}
          onClick={() => {}}
          aria-label="Logout"
        >
          <span className={styles.footerButtonText}>Logout</span>
        </Button>
      </div>
    </div>
  );
}

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

export function Sidebar({ collapsed, onCollapse }: SidebarProps) {
  const toggle = () => onCollapse(!collapsed);

  return (
    <aside
      className={`${styles.sidebar} ${collapsed ? styles.sidebarCollapsed : ''}`}
      aria-label="Sidebar"
    >
      <div className={styles.sidebarScroll}>
        <SidebarContent />
      </div>
      <Tooltip title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} placement="right">
        <button
          type="button"
          className={styles.collapseButton}
          onClick={toggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <span className={styles.collapseIcon}>{collapsed ? '»' : '«'}</span>
        </button>
      </Tooltip>
    </aside>
  );
}
