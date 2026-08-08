'use client';

import { AppLayout } from '@/components/layout/AppLayout';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DashboardTabs } from '@/components/dashboard/DashboardTabs';
import { OrdersTable } from '@/components/orders/OrdersTable';
import { ClerksPanel } from '@/components/dashboard/ClerksPanel';
import { CourtsPanel } from '@/components/dashboard/CourtsPanel';
import { DistrictsPanel } from '@/components/dashboard/DistrictsPanel';
import { EligibleUsersPanel } from '@/components/dashboard/EligibleUsersPanel';
import { useAppStore } from '@/store/useAppStore';

function TabContent() {
  const activeTab = useAppStore((s) => s.activeTab);

  switch (activeTab) {
    case 'clerks':
      return <ClerksPanel />;
    case 'courts':
      return <CourtsPanel />;
    case 'districts':
      return <DistrictsPanel />;
    case 'eligible-users':
      return <EligibleUsersPanel />;
    case 'orders':
    default:
      return <OrdersTable />;
  }
}

export default function Home() {
  return (
    <AppLayout>
      <main>
        <DashboardHeader />
        <DashboardTabs />
        <TabContent />
      </main>
    </AppLayout>
  );
}
