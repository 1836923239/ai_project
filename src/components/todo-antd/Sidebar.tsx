import { Menu, Layout, Typography, Button, Badge } from 'antd';
import {
  InboxOutlined,
  CalendarOutlined,
  StarOutlined,
  DeleteOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import classNames from 'classnames';
import './Sidebar.less';

const { Sider } = Layout;
const { Title } = Typography;

interface SidebarProps {
  selectedList: string;
  onSelectList: (list: string) => void;
  customLists: string[];
  onAddList: () => void;
}

export function Sidebar({ selectedList, onSelectList, customLists, onAddList }: SidebarProps) {
  const smartLists = [
    { key: 'inbox', label: '收件箱', icon: <InboxOutlined />, count: 8 },
    { key: 'today', label: '今天', icon: <CalendarOutlined />, count: 3 },
    { key: 'important', label: '重要', icon: <StarOutlined />, count: 2 },
    { key: 'trash', label: '回收站', icon: <DeleteOutlined />, count: 0 },
  ];

  const menuItems = [
    {
      key: 'smart-lists-group',
      type: 'group' as const,
      label: '智能列表',
      children: smartLists.map((list) => ({
        key: list.key,
        label: (
          <div className={classNames('todo-sidebar-list-item')}>
            <span>{list.label}</span>
            {list.count > 0 && (
              <Badge count={list.count} size="small" />
            )}
          </div>
        ),
        icon: list.icon,
      })),
    },
    {
      key: 'custom-lists-group',
      type: 'group' as const,
      label: (
        <div className={classNames('todo-sidebar-group-label')}>
          <span>我的列表</span>
          <Button
            type="text"
            icon={<PlusOutlined />}
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              onAddList();
            }}
          />
        </div>
      ),
      children: customLists.map((list) => ({
        key: list,
        label: list,
        icon: (
          <div className={classNames('todo-sidebar-custom-icon')} />
        ),
      })),
    },
  ];

  return (
    <Sider
      width={256}
      theme="light"
      className={classNames('todo-sidebar')}
    >
      <div className={classNames('todo-sidebar-header')}>
        <Title level={4} style={{ margin: 0 }}>
          待办清单
        </Title>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[selectedList]}
        onClick={({ key }) => onSelectList(key)}
        items={menuItems}
      />
    </Sider>
  );
}
