import React from 'react';
import { Form, Slider, Select, Switch, Row, Col, Segmented } from 'antd';
import type { GeneratorConfig } from '../../types';

interface CustomizeFormProps {
  config: GeneratorConfig;
  updateConfig: (fields: Partial<GeneratorConfig>) => void;
}

export const CustomizeForm: React.FC<CustomizeFormProps> = ({
  config,
  updateConfig,
}) => {
  return (
    <Form layout="vertical">
      <Row gutter={[16, 8]}>
        {/* Show/Hide text under Code (Both QR & Barcode) */}
        <Col span={8}>
          <Form.Item label="Hiện chữ bên dưới" style={{ marginBottom: 8 }}>
            <Switch 
              checked={config.displayValue} 
              onChange={val => updateConfig({ displayValue: val })} 
            />
          </Form.Item>
        </Col>

        {/* QR Specific options */}
        {config.codeType === 'qr' && (
          <>
            <Col span={8}>
              <Form.Item label={`Kích thước (${config.qrSize}px)`} style={{ marginBottom: 8 }}>
                <Slider 
                  min={128} 
                  max={512} 
                  step={16} 
                  value={config.qrSize} 
                  onChange={val => updateConfig({ qrSize: val })} 
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Mức sửa lỗi" style={{ marginBottom: 8 }}>
                <Select 
                  value={config.qrErrorLevel} 
                  onChange={val => updateConfig({ qrErrorLevel: val })}
                  options={[
                    { value: 'L', label: 'Thấp (L) ~7%' },
                    { value: 'M', label: 'Trung bình (M) ~15%' },
                    { value: 'Q', label: 'Khá tốt (Q) ~25%' },
                    { value: 'H', label: 'Tối đa (H) ~30%' },
                  ]}
                />
              </Form.Item>
            </Col>
          </>
        )}

        {/* Barcode Specific options - Compact 3-Column Grid */}
        {config.codeType === 'barcode' && (
          <>
            <Col span={8}>
              <Form.Item label={`Độ rộng (${config.barcodeWidth})`} style={{ marginBottom: 8 }}>
                <Slider 
                  min={1} 
                  max={4} 
                  step={1} 
                  value={config.barcodeWidth} 
                  onChange={val => updateConfig({ barcodeWidth: val })} 
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label={`Chiều cao (${config.barcodeHeight}px)`} style={{ marginBottom: 8 }}>
                <Slider 
                  min={40} 
                  max={140} 
                  step={10} 
                  value={config.barcodeHeight} 
                  onChange={val => updateConfig({ barcodeHeight: val })} 
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label={`Lề biên (${config.barcodeMargin}px)`} style={{ marginBottom: 8 }}>
                <Slider 
                  min={0} 
                  max={40} 
                  step={5} 
                  value={config.barcodeMargin} 
                  onChange={val => updateConfig({ barcodeMargin: val })} 
                />
              </Form.Item>
            </Col>

            {config.displayValue && (
              <>
                <Col span={16}>
                  {['EAN13', 'EAN8', 'UPCA'].includes(config.barcodeFormat) ? (
                    <div style={{ background: '#e6f4ff', padding: '6px 12px', borderRadius: 4, border: '1px solid #91caff', fontSize: 12, color: '#0958d9', marginTop: 4 }}>
                      <strong>{config.barcodeFormat}</strong>: Chuẩn GS1 chia nhóm số & vạch nhô.
                    </div>
                  ) : (
                    <Row gutter={8}>
                      <Col span={12}>
                        <Form.Item label="Căn lề" style={{ marginBottom: 4 }}>
                          <Segmented 
                            block
                            value={config.barcodeTextAlign}
                            onChange={val => updateConfig({ barcodeTextAlign: val as 'left' | 'center' | 'right' })}
                            options={[
                              { label: 'Trái', value: 'left' },
                              { label: 'Giữa', value: 'center' },
                              { label: 'Phải', value: 'right' },
                            ]}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item label="Vị trí" style={{ marginBottom: 4 }}>
                          <Segmented 
                            block
                            value={config.barcodeTextPosition}
                            onChange={val => updateConfig({ barcodeTextPosition: val as 'bottom' | 'top' })}
                            options={[
                              { label: 'Dưới', value: 'bottom' },
                              { label: 'Trên', value: 'top' },
                            ]}
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  )}
                </Col>

                <Col span={8}>
                  <Form.Item label={`Cỡ chữ (${config.barcodeFontSize}px)`} style={{ marginBottom: 4 }}>
                    <Slider 
                      min={10} 
                      max={28} 
                      step={1} 
                      value={config.barcodeFontSize} 
                      onChange={val => updateConfig({ barcodeFontSize: val })} 
                    />
                  </Form.Item>
                </Col>
              </>
            )}
          </>
        )}
      </Row>
    </Form>
  );
};
export default CustomizeForm;
