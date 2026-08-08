'use client';

import { App, Checkbox, Drawer, Select } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { PRODUCT_OPTIONS } from '@/constants';
import { useAppStore } from '@/store/useAppStore';
import { COURT_ESTABLISHMENTS, DISTRICTS } from '@/data/filters';
import styles from './FilterUsersDrawer.module.css';

interface FilterUsersDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function FilterUsersDrawer({ open, onClose }: FilterUsersDrawerProps) {
  const district = useAppStore((s) => s.district);
  const courtEstablishment = useAppStore((s) => s.courtEstablishment);
  const product = useAppStore((s) => s.product);
  const testUsers = useAppStore((s) => s.testUsers);
  const applyUserFilters = useAppStore((s) => s.applyUserFilters);
  const resetUserFilters = useAppStore((s) => s.resetUserFilters);
  const { message } = App.useApp();

  const [localDistrict, setLocalDistrict] = useState<string | undefined>(district);
  const [localCourt, setLocalCourt] = useState<string | undefined>(courtEstablishment);
  const [localProduct, setLocalProduct] = useState<string>(product);
  const [localTestUsers, setLocalTestUsers] = useState(testUsers);

  useEffect(() => {
    if (open) {
      setLocalDistrict(district);
      setLocalCourt(courtEstablishment);
      setLocalProduct(product);
      setLocalTestUsers(testUsers);
    }
  }, [open, district, courtEstablishment, product, testUsers]);

  const apply = () => {
    applyUserFilters({
      district: localDistrict,
      courtEstablishment: localCourt,
      product: localProduct,
      testUsers: localTestUsers,
    });
    onClose();
    message.success('Filters applied');
  };

  const reset = () => {
    setLocalDistrict(undefined);
    setLocalCourt(undefined);
    setLocalProduct('all');
    setLocalTestUsers(false);
    resetUserFilters();
    message.success('Filters reset');
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="right"
      width={420}
      title={null}
      closable={false}
      className={styles.drawer}
    >
      <div className={styles.body}>
        <div className={styles.head}>
          <p className={styles.title}>Filter Users</p>
          <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close filter panel">
            <CloseOutlined />
          </button>
        </div>

        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor="filter-district" className={styles.label}>
              District
            </label>
            <Select
              id="filter-district"
              allowClear
              showSearch
              placeholder="Select district"
              value={localDistrict}
              onChange={setLocalDistrict}
              options={DISTRICTS.map((d) => ({ label: d, value: d }))}
              className={styles.select}
              popupClassName={styles.selectPopup}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="filter-court" className={styles.label}>
              Court Establishment
            </label>
            <Select
              id="filter-court"
              allowClear
              showSearch
              placeholder="Select court establishment"
              value={localCourt}
              onChange={setLocalCourt}
              options={COURT_ESTABLISHMENTS.map((c) => ({ label: c, value: c }))}
              className={styles.select}
              popupClassName={styles.selectPopup}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="filter-product" className={styles.label}>
              Product
            </label>
            <Select
              id="filter-product"
              placeholder="Select product"
              value={localProduct}
              onChange={setLocalProduct}
              options={PRODUCT_OPTIONS.map((p) => ({ label: p.label, value: p.value }))}
              className={styles.select}
              popupClassName={styles.selectPopup}
            />
          </div>

          <label className={styles.testUsers}>
            <Checkbox
              checked={localTestUsers}
              onChange={(e) => setLocalTestUsers(e.target.checked)}
              className={styles.testCheckbox}
            >
              <span className={styles.testText}>Test Users</span>
            </Checkbox>
          </label>
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.resetButton} onClick={reset}>
            Reset Filter
          </button>
          <button type="button" className={styles.applyButton} onClick={apply}>
            Apply Filter
          </button>
        </div>
      </div>
    </Drawer>
  );
}
