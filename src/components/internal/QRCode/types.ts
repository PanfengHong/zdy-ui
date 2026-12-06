// QRCode / 未来移动端二维码组件共用的类型
export type QRCodeLevel = 'L' | 'M' | 'Q' | 'H';

export type QRCodeStatus = 'active' | 'loading' | 'expired';

export interface QRCodeMatrix {
  /** 每行/列的模块数量 */
  count: number;
  /** 行优先的模块矩阵，true 表示深色模块 */
  modules: boolean[][];
}
