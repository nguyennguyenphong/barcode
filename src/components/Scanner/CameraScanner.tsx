import React, { useRef, useState, useEffect } from 'react';
import { Card, Button, Select, Alert, Typography, Flex } from 'antd';
import { CameraOutlined, ReloadOutlined } from '@ant-design/icons';
import { Html5Qrcode } from 'html5-qrcode';

const { Text, Title } = Typography;

interface CameraScannerProps {
  isScanning: boolean;
  setIsScanning: (scanning: boolean) => void;
  onScanSuccess: (decodedText: string, decodedResult: any) => void;
  onScanError?: (error: string) => void;
  cameraError: string;
  setCameraError: (err: string) => void;
}

export const CameraScanner: React.FC<CameraScannerProps> = ({
  isScanning,
  setIsScanning,
  onScanSuccess,
  cameraError,
  setCameraError,
}) => {
  const [cameras, setCameras] = useState<any[]>([]);
  const [selectedCameraId, setSelectedCameraId] = useState<string>('');
  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);

  const startCamera = async () => {
    setCameraError('');
    setIsScanning(true);
    
    try {
      const devices = await Html5Qrcode.getCameras();
      if (devices && devices.length > 0) {
        setCameras(devices);
        const backCamera = devices.find(device => 
          device.label.toLowerCase().includes('back') || 
          device.label.toLowerCase().includes('rear') ||
          device.label.toLowerCase().includes('sau')
        );
        const defaultCamId = backCamera ? backCamera.id : devices[0].id;
        setSelectedCameraId(defaultCamId);
        
        initHtml5QrCode(defaultCamId);
      } else {
        setCameraError('Không tìm thấy thiết bị camera nào.');
        setIsScanning(false);
      }
    } catch (err: any) {
      setCameraError(`Không thể truy cập camera: ${err.message || err}`);
      setIsScanning(false);
    }
  };

  const initHtml5QrCode = (cameraId: string) => {
    if (html5QrCodeRef.current) {
      html5QrCodeRef.current.stop().then(() => {
        launchScanner(cameraId);
      }).catch(() => {
        launchScanner(cameraId);
      });
    } else {
      launchScanner(cameraId);
    }
  };

  const launchScanner = (cameraId: string) => {
    const scanner = new Html5Qrcode("reader");
    html5QrCodeRef.current = scanner;
    
    scanner.start(
      cameraId,
      {
        fps: 10,
        qrbox: (width, height) => {
          const minEdge = Math.min(width, height);
          const size = Math.floor(minEdge * 0.7);
          return { width: size, height: size * 0.6 };
        },
        aspectRatio: 1.0
      },
      (decodedText, decodedResult) => {
        onScanSuccess(decodedText, decodedResult);
        stopCamera();
      },
      () => {}
    ).catch(err => {
      setCameraError(`Lỗi máy quét: ${err}`);
      setIsScanning(false);
    });
  };

  const stopCamera = async () => {
    if (html5QrCodeRef.current) {
      try {
        await html5QrCodeRef.current.stop();
      } catch (err) {
        console.error('Lỗi khi dừng camera:', err);
      }
      html5QrCodeRef.current = null;
    }
    setIsScanning(false);
  };

  const handleCameraChange = (cameraId: string) => {
    setSelectedCameraId(cameraId);
    initHtml5QrCode(cameraId);
  };

  useEffect(() => {
    return () => {
      if (html5QrCodeRef.current) {
        html5QrCodeRef.current.stop().catch(err => console.log('Dọn dẹp camera:', err));
      }
    };
  }, []);

  return (
    <Card style={{ height: '100%', display: 'flex', flexDirection: 'column' }} bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <Flex justify="space-between" align="center" style={{ marginBottom: 12 }}>
        <div>
          <Title level={5} style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            <CameraOutlined style={{ color: '#722ed1' }} /> Quét mã qua Camera
          </Title>
          <Text type="secondary" style={{ fontSize: 12 }}>
            Đặt mã trước camera để tự động giải mã.
          </Text>
        </div>

        {!isScanning ? (
          <Button 
            type="primary" 
            onClick={startCamera} 
            icon={<CameraOutlined />}
            style={{ background: '#52c41a' }}
          >
            Bật Camera
          </Button>
        ) : (
          <Button 
            danger 
            onClick={stopCamera} 
            icon={<ReloadOutlined spin />}
          >
            Tắt Camera
          </Button>
        )}
      </Flex>

      {cameraError && (
        <Alert 
          message="Lỗi khởi động Camera" 
          description={cameraError}
          type="error" 
          showIcon 
          style={{ marginBottom: 12 }}
        />
      )}

      {/* Camera View Area */}
      <div style={{
        position: 'relative',
        height: 240,
        borderRadius: 8,
        overflow: 'hidden',
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div id="reader" style={{ width: '100%', height: '100%' }}></div>
        
        {isScanning && (
          <div style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              border: '2px dashed #52c41a',
              borderRadius: 8,
              width: '70%',
              height: '55%',
              position: 'relative'
            }}>
              <div className="scanner-laser-line"></div>
            </div>
          </div>
        )}

        {!isScanning && (
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#8c8c8c',
            background: 'rgba(0,0,0,0.85)',
            padding: 16
          }}>
            <CameraOutlined style={{ fontSize: 40, marginBottom: 8, color: '#595959' }} />
            <Text type="secondary" style={{ color: '#bfbfbf', fontSize: 13 }}>
              Nhấp "Bật Camera" để khởi động ống kính.
            </Text>
          </div>
        )}
      </div>

      {isScanning && cameras.length > 1 && (
        <div style={{ marginTop: 12 }}>
          <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 4 }}>Chọn luồng Camera:</Text>
          <Select 
            value={selectedCameraId} 
            onChange={handleCameraChange}
            style={{ width: '100%' }}
            options={cameras.map(c => ({ value: c.id, label: c.label || `Camera ${c.id.substring(0, 5)}` }))}
          />
        </div>
      )}
    </Card>
  );
};
export default CameraScanner;
