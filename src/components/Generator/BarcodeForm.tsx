import React from 'react';
import { Form, Input, Select, Alert } from 'antd';
import type { GeneratorConfig } from '../../types';

const { TextArea } = Input;

interface BarcodeFormProps {
  barcodeFormat: string;
  setBarcodeFormat: (format: string) => void;
  config: GeneratorConfig;
  updateConfig: (fields: Partial<GeneratorConfig>) => void;
}

export const BarcodeForm: React.FC<BarcodeFormProps> = ({
  barcodeFormat,
  setBarcodeFormat,
  config,
  updateConfig,
}) => {
  const getPlaceholderAndHelpText = () => {
    switch (barcodeFormat) {
      case 'EAN13':
        return {
          placeholder: 'Nhập 12 chữ số hàng hóa (ví dụ: 893456501001)',
          help: 'Chuẩn EAN-13: 12 số (chữ số thứ 13 kiểm tra sẽ được tự động tính toán) hoặc đủ 13 số.'
        };
      case 'EAN8':
        return {
          placeholder: 'Nhập 7 chữ số hàng hóa (ví dụ: 8934565)',
          help: 'Chuẩn EAN-8: 7 số (chữ số thứ 8 tự động tính) hoặc đủ 8 số.'
        };
      case 'UPCA':
        return {
          placeholder: 'Nhập 11 chữ số (ví dụ: 01234567890)',
          help: 'Chuẩn UPC-A: 11 số (chữ số thứ 12 tự tính) hoặc đủ 12 số.'
        };
      case 'CODE39':
        return {
          placeholder: 'Nhập chữ in hoa và chữ số (ví dụ: CODE39)',
          help: 'Chuẩn Code 39 hỗ trợ chữ in hoa (A-Z), số (0-9), khoảng trắng và ký tự: - . $ / + %'
        };
      case 'CODE128':
      default:
        return {
          placeholder: 'Nhập mã vạch cần tạo (ví dụ: ENTERPRISE-128)',
          help: 'Chuẩn Code 128 đa năng, hỗ trợ tất cả các ký tự bảng chữ cái ASCII.'
        };
    }
  };

  const info = getPlaceholderAndHelpText();

  return (
    <Form layout="vertical">
      <div style={{ marginBottom: 12 }}>
        <Alert 
          title={info.help} 
          type="info" 
          showIcon
        />
      </div>
      <Form.Item label="Chuẩn mã vạch">
        <Select 
          value={barcodeFormat} 
          onChange={(val) => {
            setBarcodeFormat(val);
            if (val === 'EAN13') updateConfig({ inputText: '123456789012' });
            else if (val === 'EAN8') updateConfig({ inputText: '1234567' });
            else if (val === 'UPCA') updateConfig({ inputText: '12345678901' });
            else updateConfig({ inputText: '1234567890' });
          }}
          options={[
            { value: 'CODE128', label: 'Code 128 (Đa dụng nhất, ký tự ASCII)' },
            { value: 'CODE39', label: 'Code 39 (Chữ in hoa, số và ký tự đặc biệt)' },
            { value: 'EAN13', label: 'EAN-13 (Tiêu chuẩn hàng hóa quốc tế - 12/13 số)' },
            { value: 'EAN8', label: 'EAN-8 (Tiêu chuẩn hàng hóa nhỏ - 7/8 số)' },
            { value: 'UPCA', label: 'UPC-A (Thị trường Mỹ - 11/12 số)' },
          ]}
        />
      </Form.Item>

      <Form.Item label="Dữ liệu mã vạch">
        <TextArea 
          value={config.inputText} 
          onChange={e => updateConfig({ inputText: e.target.value })} 
          placeholder={info.placeholder}
          rows={1} 
        />
      </Form.Item>
    </Form>
  );
};
