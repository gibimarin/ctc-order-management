'use client';

import { useLayoutEffect } from 'react';
import { App as AntdApp, ConfigProvider, theme as antdTheme } from 'antd';
import { darkTheme, lightTheme } from '@/app/theme';
import { useThemeStore } from '@/store/useThemeStore';

export function AppProviders({ children }: { children: React.ReactNode }) {
  const darkMode = useThemeStore((s) => s.darkMode);
  const initTheme = useThemeStore((s) => s.initTheme);

  useLayoutEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <ConfigProvider
      theme={{
        ...(darkMode ? darkTheme : lightTheme),
        algorithm: darkMode ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      }}
    >
      <AntdApp>{children}</AntdApp>
    </ConfigProvider>
  );
}
