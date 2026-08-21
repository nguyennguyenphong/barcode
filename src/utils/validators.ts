/**
 * Validate barcode formats with clear error messages
 */
export function validateBarcode(format: string, data: string): string | null {
  if (!data) {
    return 'Vui lòng nhập dữ liệu cho barcode';
  }

  switch (format) {
    case 'EAN13':
      if (!/^\d{12,13}$/.test(data)) {
        return 'EAN-13 phải bao gồm đúng 12 hoặc 13 chữ số.';
      }
      break;
    case 'EAN8':
      if (!/^\d{7,8}$/.test(data)) {
        return 'EAN-8 phải bao gồm đúng 7 hoặc 8 chữ số.';
      }
      break;
    case 'UPCA':
      if (!/^\d{11,12}$/.test(data)) {
        return 'UPC-A phải bao gồm đúng 11 hoặc 12 chữ số.';
      }
      break;
    case 'CODE39':
      if (!/^[0-9A-Z\-.$/+% ]+$/.test(data.toUpperCase())) {
        return 'CODE-39 chỉ chấp nhận chữ hoa, số và ký tự: - . $ / + % khoảng trắng.';
      }
      break;
    default:
      break;
  }
  return null;
}
