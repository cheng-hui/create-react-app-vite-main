// 主布局组件
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, Typography, Space, Card, Flex } from 'antd';
import { 
  MenuUnfoldOutlined, 
  MenuFoldOutlined,
  UserOutlined,
  VideoCameraOutlined,
  UploadOutlined,
  BarChartOutlined,
  SettingOutlined,
  FileTextOutlined,
  MessageOutlined,
  HomeOutlined
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;
const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  // 切换侧边栏折叠状态
  const toggle = () => {
    setCollapsed(!collapsed);
  };

  // 获取当前页面标题
  const getPageTitle = () => {
    const pathToTitle: Record<string, string> = {
      '/': '首页',
      '/users': '用户管理',
      '/content': '内容管理',
      '/analysis': '数据分析',
      '/messages': '消息中心',
      '/settings': '系统设置'
    };
    return pathToTitle[location.pathname] || '管理系统';
  };
const menuItem=[
            {
              key: '/',
              icon: <HomeOutlined />,
              label: <Link to="/">首页</Link>,
            },
            {
              key: '/users',
              icon: <UserOutlined />,
              label: <Link to="/users">用户管理</Link>,
            },
            {
              key: '/content',
              icon: <VideoCameraOutlined />,
              label: <Link to="/content">内容管理</Link>,
            },
            {
              key: '/analysis',
              icon: <BarChartOutlined />,
              label: <Link to="/analysis">数据分析</Link>,
            },
            {
              key: '/messages',
              icon: <MessageOutlined />,
              label: <Link to="/messages">消息中心</Link>,
            },
            {
              key: '/settings',
              icon: <SettingOutlined />,
              label: <Link to="/settings">系统设置</Link>,
            },
          ]
  return (
    // <Layout style={{ minHeight: '100vh' }}>
    //   {/* 左侧菜单 */}
    //   <Sider 
    //     trigger={null} 
    //     collapsible 
    //     collapsed={collapsed}
    //     theme="light"
    //   >
    //      <div style={{ 
    //       height: '32px', 
    //       margin: '16px', 
    //       background: 'rgba(255, 255, 255, 0.2)',
    //       textAlign: 'center',
    //       lineHeight: '32px',
    //       borderRadius: 4
    //     }}>
    //       {}
    //     </div>
    //     <Menu
    //       mode="inline"
    //       selectedKeys={[location.pathname]}
    //       items={menuItem}
    //     />
    //   </Sider>
    //  {/* 主内容区域 - 路由出口 */}
    //     <Content style={{ margin: '16px', padding: 24, background: '#fff', minHeight: 280 }}>
    //       {children}
    //     </Content>
    // </Layout>
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ backgroundImage: 'linear-gradient(110deg,#AAFC89,#00F9E5 44%,#2D60FF)',display: 'flex', alignItems: 'center' }}>
        <div className="demo-logo" />
        {/* <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['2']}
          items={menuItem}
          style={{ flex: 1, minWidth: 0 }}
        /> */}
        <div>智慧校园分享论坛云管理系统</div>
      </Header>
      {/* <div style={{ padding: '0 48px' }}> */}
        <Layout
        //   style={{ padding: '24px 0'}}
        >
          <Sider width={200}  theme="light">
            <Menu
              mode="inline"
              defaultSelectedKeys={['1']}
              defaultOpenKeys={['sub1']}
              style={{ height: '100%' }}
              items={menuItem}
            />
          </Sider>
        <Content style={{ background: '#fff', minHeight: 280 }}>
          {children}
        </Content>
            </Layout>
      {/* </div> */}
      {/* <Footer style={{ textAlign: 'center' }}>
        Ant Design ©{new Date().getFullYear()} Created by Ant UED */}
      {/* </Footer> */}
    </Layout>
  );
};
export  default MainLayout