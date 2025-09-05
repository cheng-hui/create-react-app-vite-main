import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Layout, Menu, Button, Typography, Space, Card } from 'antd';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;
import MainLayout from './components/Layout/MainLayout'
// 定义页面组件
const HomePage = () => (
  <Card title="首页概览" style={{ margin: 16 }}>
    <p>欢迎使用系统管理平台</p>
    <p>这里是系统的首页内容区域</p>
  </Card>
);

const UserManagementPage = () => (
  <Card title="用户管理" style={{ margin: 16 }}>
    <p>用户列表和管理功能将在这里展示</p>
    <p>可以查看、添加、编辑和删除用户信息</p>
  </Card>
);

const ContentManagementPage = () => (
  <Card title="内容管理" style={{ margin: 16 }}>
    <p>内容发布和管理功能将在这里展示</p>
    <p>可以管理文章、图片、视频等多媒体内容</p>
  </Card>
);

// 应用主组件
const App: React.FC = () => {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users" element={<UserManagementPage />} />
          <Route path="/content" element={<ContentManagementPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
};

export default App;
