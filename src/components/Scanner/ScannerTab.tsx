import React, { useState } from 'react';
import { Row, Col } from 'antd';
import { useAudioBeep } from '../../hooks/useAudioBeep';
import { CameraScanner } from './CameraScanner';
import { ScanResultCard } from './ScanResultCard';

export const ScannerTab: React.FC = () => {
  const { playBeep } = useAudioBeep();

  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<string>('');
  const [scanFormat, setScanFormat] = useState<string>('');
  const [cameraError, setCameraError] = useState<string>('');

  const handleScanSuccess = (decodedText: string, decodedResult: any) => {
    playBeep();
    setScanResult(decodedText);
    const format = decodedResult?.result?.format?.formatName || 'Mã Vạch / QR';
    setScanFormat(format);
  };

  return (
    <Row gutter={[16, 16]} style={{ height: '100%', minHeight: 0 }}>
      {/* Camera Scanner area */}
      <Col xs={24} lg={14} style={{ height: '100%' }}>
        <CameraScanner 
          isScanning={isScanning} 
          setIsScanning={setIsScanning} 
          onScanSuccess={handleScanSuccess} 
          cameraError={cameraError}
          setCameraError={setCameraError}
        />
      </Col>

      {/* Results Column */}
      <Col xs={24} lg={10} style={{ height: '100%' }}>
        <ScanResultCard 
          scanResult={scanResult} 
          scanFormat={scanFormat} 
        />
      </Col>
    </Row>
  );
};
export default ScannerTab;
