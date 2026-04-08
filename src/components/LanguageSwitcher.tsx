import React from 'react';
import { Menu, Button, Space, Popover } from 'antd';
import { DownOutlined, GlobalOutlined } from '@ant-design/icons';
import './LanguageSwitcher.less';

interface LanguageSwitcherProps {
  currentLanguage: 'zh' | 'en';
  onLanguageChange: (lang: 'zh' | 'en') => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ currentLanguage, onLanguageChange }) => {
  const languages = [
    { code: 'zh', label: '中文', flag: '🇨🇳' },
    { code: 'en', label: 'English', flag: '🇺🇸' }
  ];

  const content = (
    <Menu
      selectedKeys={[currentLanguage]}
      onSelect={(e) => onLanguageChange(e.key as 'zh' | 'en')}
      style={{ minWidth: 150 }}
    >
      {languages.map(lang => (
        <Menu.Item
          key={lang.code}
          className={lang.code === currentLanguage ? 'ant-menu-item-selected' : ''}
        >
          <Space>
            {lang.flag}
            {lang.label}
          </Space>
        </Menu.Item>
      ))}
    </Menu>
  );

  return (
    <Popover
      content={content}
      placement="bottomRight"
      trigger="click"
      overlayClassName="language-popover"
    >
      <Button
        className="language-switcher-btn"
        size="small"
        icon={<GlobalOutlined />}
      >
        <Space>
          {languages.find(l => l.code === currentLanguage)?.flag}
          {languages.find(l => l.code === currentLanguage)?.label}
          <DownOutlined />
        </Space>
      </Button>
    </Popover>
  );
};

export default LanguageSwitcher;