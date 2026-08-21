import { useState } from 'react';
import { ConfigProvider, Layout, Tabs, theme } from 'antd';
import { QrcodeOutlined, ScanOutlined } from '@ant-design/icons';
import GeneratorTab from './components/Generator/GeneratorTab';
import ScannerTab from './components/Scanner/ScannerTab';

const { Content } = Layout;

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('generate');

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 8,
          controlHeight: 38,
          fontSize: 14,
          fontFamily: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`,
        },
        components: {
          Input: {
            controlHeight: 40,
          },
          Select: {
            controlHeight: 40,
          },
          Button: {
            controlHeight: 40,
          },
        },
      }}
    >
      <Layout className="app-layout" style={{ minHeight: '100vh', width: '100vw', background: '#f5f5f5' }}>
        <Content style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', maxWidth: 1280, margin: '0 auto', width: '100%' }}>
          {/* Header Bar */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: 16, 
            background: '#ffffff', 
            padding: '8px 20px', 
            borderRadius: 8, 
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
            flexShrink: 0
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <QrcodeOutlined style={{ fontSize: 22, color: '#1677ff' }} />
              <span style={{ fontWeight: 600, fontSize: 16, color: '#1f1f1f' }}>
                Barcode & QR Studio
              </span>
            </div>

            <Tabs 
              activeKey={activeTab} 
              onChange={setActiveTab}
              tabBarStyle={{ marginBottom: 0 }}
              items={[
                {
                  key: 'generate',
                  label: (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <QrcodeOutlined /> Tạo Mã
                    </span>
                  ),
                },
                {
                  key: 'scan',
                  label: (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <ScanOutlined /> Quét Mã
                    </span>
                  ),
                },
              ]}
            />
          </div>

          {/* Main Tab Content */}
          <div style={{ flex: 1, minHeight: 0 }}>
            {activeTab === 'generate' ? <GeneratorTab /> : <ScannerTab />}
          </div>
        </Content>
      </Layout>
    </ConfigProvider>
  );
}
