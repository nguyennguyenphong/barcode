import React, { useState } from 'react';
import { Card, Segmented, Row, Col, Typography } from 'antd';
import { QrcodeOutlined, BarcodeOutlined } from '@ant-design/icons';
import type { GeneratorConfig } from '../../types';
import { QRForm } from './QRForm';
import { BarcodeForm } from './BarcodeForm';
import { CustomizeForm } from './CustomizeForm';
import { PreviewCard } from './PreviewCard';

const { Text } = Typography;

const INITIAL_STATE: GeneratorConfig = {
  codeType: 'qr',
  barcodeFormat: 'EAN13',
  inputText: 'https://google.com',
  fgColor: '#000000',
  bgColor: '#ffffff',
  qrSize: 190,
  qrErrorLevel: 'M',
  barcodeWidth: 2,
  barcodeHeight: 70,
  displayValue: true,
  barcodeMargin: 10,
  barcodeTextAlign: 'center',
  barcodeTextPosition: 'bottom',
  barcodeFontSize: 16,
};

export const GeneratorTab: React.FC = () => {
  const [config, setConfig] = useState<GeneratorConfig>(INITIAL_STATE);

  const updateConfig = (fields: Partial<GeneratorConfig>) => {
    setConfig(prev => ({ ...prev, ...fields }));
  };

  const setCodeType = (type: 'qr' | 'barcode') => {
    updateConfig({ 
      codeType: type,
      inputText: type === 'qr' ? 'https://google.com' : '893456501001'
    });
  };

  const setBarcodeFormat = (format: string) => {
    updateConfig({ barcodeFormat: format });
  };

  const resetConfig = () => {
    setConfig(INITIAL_STATE);
  };

  return (
    <Row gutter={[16, 16]} style={{ height: '100%', minHeight: 0 }}>
      {/* Left Column - Form Inputs */}
      <Col xs={24} lg={13} style={{ height: '100%', overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Step 1: Code Type & Input */}
          <Card>
            <Text strong style={{ fontSize: 15, color: '#1677ff', display: 'block', marginBottom: 12 }}>
              1. Loại mã & Dữ liệu
            </Text>

            <Segmented
              block
              value={config.codeType}
              onChange={(val) => setCodeType(val as 'qr' | 'barcode')}
              options={[
                { label: 'QR Code', value: 'qr', icon: <QrcodeOutlined /> },
                { label: 'Barcode (Mã Vạch)', value: 'barcode', icon: <BarcodeOutlined /> }
              ]}
              style={{ marginBottom: 12 }}
            />

            {config.codeType === 'qr' ? (
              <QRForm 
                config={config} 
                updateConfig={updateConfig} 
              />
            ) : (
              <BarcodeForm 
                barcodeFormat={config.barcodeFormat} 
                setBarcodeFormat={setBarcodeFormat} 
                config={config} 
                updateConfig={updateConfig} 
              />
            )}
          </Card>

          {/* Step 2: Customization */}
          <Card>
            <Text strong style={{ fontSize: 15, color: '#1677ff', display: 'block', marginBottom: 12 }}>
              2. Tùy chỉnh thiết kế
            </Text>
            <CustomizeForm config={config} updateConfig={updateConfig} />
          </Card>
        </div>
      </Col>

      {/* Right Column - Realtime Preview */}
      <Col xs={24} lg={11} style={{ height: '100%' }}>
        <PreviewCard config={config} resetConfig={resetConfig} />
      </Col>
    </Row>
  );
};
export default GeneratorTab;
