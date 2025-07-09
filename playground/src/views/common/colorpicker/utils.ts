/**
 * 将逗号分隔的RGB值字符串转换为标准RGB格式
 * 例如: "0,255,210" => "rgb(0,255,210)"
 *
 * @param {string} rgbString 逗号分隔的RGB值字符串
 * @returns {string} 标准RGB格式字符串
 */
export function formatRgbString(rgbString: string): string {
  return `rgb(${rgbString})`;
}

/**
 * 从RGB格式字符串中提取数字部分
 * 例如: "rgb(0,255,210)" => "0,255,210"
 *
 * @param {string} rgbString RGB格式字符串
 * @returns {string} 提取出的三个数字，格式无效时返回"0,0,0"
 */
export function extractRgbValues(rgbString: string): string {
  if (!rgbString) return '0,0,0';
  let values: string[] = [];
  const match = rgbString.match(/rgba?\(([^)]+)\)/);
  if (match && match[1]) {
    values = match[1].split(',').map((v) => v.trim());
  } else if (/^\d+,\d+,\d+/.test(rgbString)) {
    values = rgbString.split(',').map((v) => v.trim());
  }
  const rgbValues: number[] = [];
  for (let i = 0; i < 3; i++) {
    const value = values[i];
    if (value !== undefined && !Number.isNaN(Number(value))) {
      const numValue = Math.max(0, Math.min(255, Number.parseInt(value)));
      rgbValues.push(numValue);
    } else {
      rgbValues.push(0);
    }
  }

  return rgbValues.join(',');
}
