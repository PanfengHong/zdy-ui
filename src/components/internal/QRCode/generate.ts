import qrcode from 'qrcode-generator';
import type { QRCodeLevel, QRCodeMatrix } from './types';

// 使用 UTF-8 编码，保证中文、emoji 等内容也能正确写入二维码
qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];

/**
 * 生成二维码模块矩阵。
 * 内容为空或超出容量时返回 null，由组件展示对应的空状态。
 */
export const generateQRCodeMatrix = (
  value: string,
  level: QRCodeLevel = 'M'
): QRCodeMatrix | null => {
  if (!value) return null;

  try {
    const qr = qrcode(0, level);
    qr.addData(value, 'Byte');
    qr.make();

    const count = qr.getModuleCount();
    const modules: boolean[][] = [];
    for (let row = 0; row < count; row += 1) {
      const line: boolean[] = [];
      for (let col = 0; col < count; col += 1) {
        line.push(qr.isDark(row, col));
      }
      modules.push(line);
    }

    return { count, modules };
  } catch {
    return null;
  }
};

/**
 * 将矩阵转换为单条 SVG path，按行合并连续深色模块以减小体积。
 */
export const buildQRCodePath = (matrix: QRCodeMatrix, margin: number) => {
  const commands: string[] = [];

  matrix.modules.forEach((row, rowIndex) => {
    let start = -1;

    for (let col = 0; col <= row.length; col += 1) {
      const dark = col < row.length && row[col];

      if (dark && start === -1) {
        start = col;
      } else if (!dark && start !== -1) {
        const run = col - start;
        commands.push(`M${start + margin} ${rowIndex + margin}h${run}v1h-${run}z`);
        start = -1;
      }
    }
  });

  return commands.join('');
};
