import React from 'react';
import { Form, Input } from 'antd';
import type { GeneratorConfig } from '../../types';

const { TextArea } = Input;

interface QRFormProps {
  config: GeneratorConfig;
  updateConfig: (fields: Partial<GeneratorConfig>) => void;
}

export const QRForm: React.FC<QRFormProps> = ({
  config,
  updateConfig,
}) => {
  return (
    <Form layout="vertical">
      <Form.Item label="Nội dung mã QR (Văn bản / Link / Thông tin)">
        <TextArea 
          value={config.inputText} 
          onChange={e => updateConfig({ inputText: e.target.value })} 
          placeholder="Nhập thông tin hoặc địa chỉ trang web để tạo mã QR..." 
          rows={3} 
        />
      </Form.Item>
    </Form>
  );
};
export default QRForm;
