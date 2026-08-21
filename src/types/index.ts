export interface GeneratorConfig {
  codeType: 'qr' | 'barcode';
  barcodeFormat: string;
  inputText: string;
  fgColor: string;
  bgColor: string;
  qrSize: number;
  qrErrorLevel: 'L' | 'M' | 'Q' | 'H';
  barcodeWidth: number;
  barcodeHeight: number;
  displayValue: boolean;
  barcodeMargin: number;
  barcodeTextAlign: 'left' | 'center' | 'right';
  barcodeTextPosition: 'bottom' | 'top';
  barcodeFontSize: number;
}
