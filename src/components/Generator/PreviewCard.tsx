import React, { useRef, useEffect } from 'react';
import { Card, Button, Typography, Flex, message } from 'antd';
import { DownloadOutlined, PrinterOutlined, ReloadOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { QRCodeCanvas } from 'qrcode.react';
import JsBarcode from 'jsbarcode';
import type { GeneratorConfig } from '../../types';
import { validateBarcode } from '../../utils/validators';

const { Title, Text } = Typography;

interface PreviewCardProps {
  config: GeneratorConfig;
  resetConfig: () => void;
}

export const PreviewCard: React.FC<PreviewCardProps> = ({ config, resetConfig }) => {
  const barcodeRef = useRef<HTMLCanvasElement>(null);
  const generatorError = config.codeType === 'barcode' 
    ? validateBarcode(config.barcodeFormat, config.inputText)
    : config.inputText ? null : 'Vui lòng nhập dữ liệu cho QR code';

  const rawData = config.inputText;

  // Handle barcode render with pure black & white
  useEffect(() => {
    if (config.codeType === 'barcode' && barcodeRef.current && !generatorError && config.inputText) {
      try {
        const isStandardProductBarcode = ['EAN13', 'EAN8', 'UPCA'].includes(config.barcodeFormat);

        const barcodeOptions: any = {
          format: config.barcodeFormat,
          lineColor: '#000000',
          background: '#ffffff',
          width: config.barcodeWidth,
          height: config.barcodeHeight,
          displayValue: config.displayValue,
          margin: config.barcodeMargin,
          fontSize: config.barcodeFontSize,
        };

        if (!isStandardProductBarcode) {
          barcodeOptions.textAlign = config.barcodeTextAlign;
          barcodeOptions.textPosition = config.barcodeTextPosition;
        }

        JsBarcode(barcodeRef.current, config.inputText, barcodeOptions);
      } catch (err: any) {
        console.error('Lỗi kết xuất mã vạch:', err);
      }
    }
  }, [config, generatorError]);

  const getExportCanvas = (): HTMLCanvasElement | null => {
    if (config.codeType === 'barcode') {
      return barcodeRef.current;
    }

    const qrCanvas = document.querySelector('.qr-container canvas') as HTMLCanvasElement;
    if (!qrCanvas) return null;

    if (!config.displayValue || !rawData) {
      return qrCanvas;
    }

    // Composite QR + Text underneath onto temporary export canvas
    const tempCanvas = document.createElement('canvas');
    const ctx = tempCanvas.getContext('2d');
    if (!ctx) return qrCanvas;

    const font = '13px monospace';
    ctx.font = font;
    const textHeight = 20;

    tempCanvas.width = qrCanvas.width;
    tempCanvas.height = qrCanvas.height + textHeight;

    // Fill white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

    // Draw QR canvas
    ctx.drawImage(qrCanvas, 0, 0);

    // Draw black Text underneath
    ctx.fillStyle = '#000000';
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.fillText(rawData, tempCanvas.width / 2, qrCanvas.height + 14);

    return tempCanvas;
  };

  const handleDownload = () => {
    const canvas = getExportCanvas();
    if (!canvas) return;

    const fileName = config.codeType === 'qr' ? `qrcode_${Date.now()}.png` : `barcode_${Date.now()}.png`;
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = fileName;
    link.href = url;
    link.click();
    message.success('Đã tải ảnh thành công');
  };

  const handlePrint = () => {
    const canvas = getExportCanvas();
    if (!canvas) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>In mã - Enterprise Code Generator</title>
          <style>
            body { display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
            img { max-width: 90%; height: auto; object-fit: contain; }
          </style>
        </head>
        <body onload="window.print(); window.close();">
          <img src="${canvas.toDataURL()}" />
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <Card 
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 24 }}
    >
      <div>
        <Title level={5} style={{ textAlign: 'center', marginTop: 0, marginBottom: 16 }}>
          Bản xem trước trực quan
        </Title>

        {/* Canvas Display Frame */}
        <div style={{
          minHeight: 240,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '2px dashed #d9d9d9',
          borderRadius: 8,
          background: '#ffffff',
          padding: 20,
          overflow: 'hidden'
        }}>
          {generatorError ? (
            <div style={{ textAlign: 'center', color: '#ff4d4f' }}>
              <ExclamationCircleOutlined style={{ fontSize: 36, marginBottom: 8 }} />
              <div style={{ fontWeight: 500, fontSize: 14 }}>{generatorError}</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '100%' }}>
              {config.codeType === 'qr' ? (
                <div className="qr-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 16, borderRadius: 6, backgroundColor: '#ffffff', border: '1px solid #f0f0f0' }}>
                  <QRCodeCanvas 
                    value={rawData || 'https://google.com'} 
                    size={config.qrSize} 
                    fgColor="#000000" 
                    bgColor="#ffffff" 
                    level={config.qrErrorLevel}
                    marginSize={2}
                  />
                  {config.displayValue && (
                    <div style={{
                      marginTop: 4,
                      textAlign: 'center',
                      fontWeight: 600,
                      fontSize: 13,
                      fontFamily: 'monospace',
                      color: '#000000',
                      wordBreak: 'break-all',
                      maxWidth: config.qrSize
                    }}>
                      {rawData}
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
                  <canvas ref={barcodeRef} style={{ display: 'block', maxWidth: '100%' }}></canvas>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Raw value text view */}
        {!generatorError && rawData && (
          <div style={{
            marginTop: 16,
            padding: '8px 12px',
            background: '#f5f5f5',
            borderRadius: 6,
            fontSize: 13,
            fontFamily: 'monospace',
            wordBreak: 'break-all',
            color: '#595959',
            maxHeight: 70,
            overflowY: 'auto'
          }}>
            <Text type="secondary" style={{ fontSize: 12, fontWeight: 600 }}>Dữ liệu: </Text>
            {rawData}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <Flex gap="middle" wrap="wrap" style={{ marginTop: 24 }}>
        <Button 
          type="primary" 
          size="large"
          icon={<DownloadOutlined />} 
          onClick={handleDownload}
          disabled={!!generatorError}
          style={{ flex: 1 }}
        >
          Tải ảnh
        </Button>
        <Button 
          size="large"
          icon={<PrinterOutlined />} 
          onClick={handlePrint}
          disabled={!!generatorError}
          style={{ flex: 1 }}
        >
          In Mã
        </Button>
        <Button 
          size="large"
          icon={<ReloadOutlined />} 
          onClick={resetConfig}
        >
          Đặt lại
        </Button>
      </Flex>
    </Card>
  );
};
export default PreviewCard;
