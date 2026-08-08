'use client';

import { Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { ELIGIBLE_USERS } from '@/data/filters';
import { EmptyState } from '@/components/common/EmptyState';
import styles from './panels.module.css';

export function EligibleUsersPanel() {
  return (
    <div className={styles.panel}>
      <div className={styles.panelHead}>
        <p className={styles.panelTitle}>Eligible Users ({ELIGIBLE_USERS.length})</p>
        <p className={styles.panelSubtitle}>Users eligible to order certified true copies</p>
      </div>

      {ELIGIBLE_USERS.length === 0 ? (
        <EmptyState title="No eligible users" description="Eligible users will appear here once verified." />
      ) : (
        <div className={styles.userList}>
          {ELIGIBLE_USERS.map((user) => (
            <div key={user.id} className={styles.userItem}>
              <div className={styles.userMetaBlock}>
                <Avatar icon={<UserOutlined />} className={styles.userAvatar} />
                <div className={styles.userText}>
                  <span className={styles.userName}>{user.name}</span>
                  <span className={styles.userMeta}>{user.phone}</span>
                </div>
              </div>
              <span className={styles.userRole}>{user.role}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
