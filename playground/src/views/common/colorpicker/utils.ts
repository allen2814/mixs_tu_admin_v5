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
 * @returns {string} 提取出的数字部分，格式无效时返回空字符串
 */
export function extractRgbValues(rgbString: string): string {
  if (!rgbString) return '';
  // 匹配rgb(x,y,z)或rgba(x,y,z,a)格式
  const match = rgbString.match(/rgba?\(([^)]+)\)/);
  // 如果匹配成功，返回括号内的内容
  if (match && match[1]) {
    return match[1];
  }
  // 如果输入已经是逗号分隔的数字，直接返回
  if (/^\d+,\d+,\d+$/.test(rgbString)) {
    return rgbString;
  }
  return '';
}
