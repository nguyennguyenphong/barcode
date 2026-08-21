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
      {/* Realtime Preview (First on Mobile, Second on Desktop) */}
      <Col xs={{ span: 24, order: 1 }} lg={{ span: 11, order: 2 }} style={{ height: '100%' }}>
        <PreviewCard config={config} resetConfig={resetConfig} />
      </Col>

      {/* Form Inputs (Second on Mobile, First on Desktop) */}
      <Col xs={{ span: 24, order: 2 }} lg={{ span: 13, order: 1 }} style={{ height: '100%', overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Step 1: Code Type & Input */}
          <Card bodyStyle={{ padding: '12px 16px' }}>
            <Text strong style={{ fontSize: 14, color: '#1677ff', display: 'block', marginBottom: 8 }}>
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
          <Card bodyStyle={{ padding: '12px 16px' }}>
            <Text strong style={{ fontSize: 14, color: '#1677ff', display: 'block', marginBottom: 8 }}>
              2. Tùy chỉnh thiết kế
            </Text>
            <CustomizeForm config={config} updateConfig={updateConfig} />
          </Card>
        </div>
      </Col>
    </Row>
  );
};
export default GeneratorTab;
