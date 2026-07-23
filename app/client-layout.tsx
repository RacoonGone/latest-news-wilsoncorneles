"use client";
import React from 'react';
import { Layout } from 'antd';
const { Footer, Content } = Layout;
import Navbar from './pages/Navbar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout>
      <Navbar />
      <Content className="content">{children}</Content>
      <Footer className="footer">SMK TRI RATNA © 2026</Footer>
    </Layout>
  );
}
