import React from 'react';
import { Card, Button, Tag, Typography, Flex } from 'antd';
import { LinkOutlined, MailOutlined, PhoneOutlined, ScanOutlined } from '@ant-design/icons';
import { isUrl } from '../../utils/formatters';

const { Title, Text } = Typography;

interface ScanResultCardProps {
  scanResult: string;
  scanFormat: string;
}

export const ScanResultCard: React.FC<ScanResultCardProps> = ({
  scanResult,
  scanFormat,
}) => {

  return (
    <Card style={{ height: '100%' }}>
      <Title level={5} style={{ marginTop: 0, marginBottom: 12 }}>
        Kết quả quét mã
      </Title>
      
      {scanResult ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <Text type="secondary" style={{ fontSize: 11, display: 'block', marginBottom: 4 }}>Định dạng mã:</Text>
            <Tag color="purple">{scanFormat}</Tag>
          </div>
          <div>
            <Text type="secondary" style={{ fontSize: 11, display: 'block', marginBottom: 4 }}>Nội dung giải mã:</Text>
            <div style={{
              background: '#fafafa',
              padding: 10,
              borderRadius: 6,
              border: '1px solid #d9d9d9',
              fontFamily: 'monospace',
              fontSize: 13,
              wordBreak: 'break-all',
              maxHeight: 120,
              overflowY: 'auto'
            }}>
              {scanResult}
            </div>
          </div>

          {/* Quick Context Actions */}
          <Flex gap="small" wrap="wrap" style={{ paddingTop: 4 }}>
            {isUrl(scanResult) && (
              <Button 
                type="primary"
                icon={<LinkOutlined />} 
                href={scanResult} 
                target="_blank"
              >
                Mở liên kết
              </Button>
            )}

            {scanResult.startsWith('mailto:') && (
              <Button 
                type="primary"
                icon={<MailOutlined />} 
                href={scanResult}
              >
                Gửi Email
              </Button>
            )}

            {scanResult.startsWith('tel:') && (
              <Button 
                type="primary"
                icon={<PhoneOutlined />} 
                href={scanResult}
                style={{ background: '#52c41a' }}
              >
                Gọi Điện
              </Button>
            )}
          </Flex>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '24px 0', color: '#bfbfbf' }}>
          <ScanOutlined style={{ fontSize: 32, marginBottom: 8, opacity: 0.5 }} />
          <div style={{ fontSize: 13 }}>Chưa có kết quả quét mới.</div>
        </div>
      )}
    </Card>
  );
};
export default ScanResultCard;
