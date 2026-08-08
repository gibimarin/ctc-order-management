import type { ThemeConfig } from 'antd';

export const lightTheme: ThemeConfig = {
  token: {
    colorPrimary: '#2e5bff',
    colorInfo: '#2e5bff',
    colorLink: '#2e5bff',
    colorSuccess: '#1f9d55',
    colorWarning: '#eab308',
    colorError: '#e5484d',
    colorBgLayout: '#f3f5fa',
    colorText: '#16233f',
    colorTextSecondary: '#5f6b84',
    colorBorder: '#e3e8f2',
    borderRadius: 8,
    borderRadiusLG: 12,
    fontFamily:
      "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    controlHeight: 34,
    boxShadowSecondary: '0 8px 30px rgba(16, 32, 63, 0.16)',
  },
  components: {
    Button: {
      fontWeight: 500,
      controlHeight: 34,
      borderRadius: 8,
      contentFontSizeSM: 12,
      paddingInlineSM: 12,
    },
    Table: {
      headerBg: '#f7f8fc',
      headerColor: '#5f6b84',
      headerSplitColor: 'transparent',
      borderColor: '#eef1f7',
      cellPaddingBlock: 14,
      rowHoverBg: '#f7f9ff',
    },
    Modal: {
      borderRadiusLG: 14,
    },
    Drawer: {
      borderRadiusLG: 14,
    },
    Popover: {
      borderRadiusLG: 12,
    },
    Dropdown: {
      borderRadiusLG: 10,
    },
    Pagination: {
      itemBg: '#ffffff',
      itemActiveBg: '#2e5bff',
      itemActiveColor: '#ffffff',
    },
    Tabs: {
      itemSelectedColor: '#2e5bff',
      inkBarColor: '#2e5bff',
    },
    Form: {
      labelColor: '#5f6b84',
    },
  },
};

export const darkTheme: ThemeConfig = {
  token: {
    ...lightTheme.token,
    colorPrimary: '#6b8aff',
    colorInfo: '#6b8aff',
    colorLink: '#6b8aff',
    colorBgLayout: '#0d1526',
    colorBgContainer: '#16213b',
    colorBgElevated: '#1a2745',
    colorText: '#e7ecf7',
    colorTextSecondary: '#9aa7c1',
    colorBorder: '#263451',
    colorBorderSecondary: '#1d2a45',
  },
  components: {
    ...lightTheme.components,
    Table: {
      ...lightTheme.components?.Table,
      headerBg: '#1a2745',
      headerColor: '#9aa7c1',
      borderColor: '#1d2a45',
      rowHoverBg: '#1c2946',
    },
  },
};
