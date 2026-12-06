import type { BaseComponentProps } from '../../../types';

export interface UploadFile {
  uid: string;
  name: string;
  status?: 'pending' | 'uploading' | 'done' | 'error' | 'paused';
  percent?: number;
  url?: string;
  thumbUrl?: string;
  size?: number;
  type?: string;
}

export interface UploadCropOptions {
  /** 裁剪比例，默认 1（正方形） */
  aspectRatio?: number;
  /** 输出图片质量，0 - 1，默认 0.9 */
  quality?: number;
}

export interface UploadChunkOptions {
  /** 分片大小，默认 2MB */
  chunkSize?: number;
  /** 分片合并接口，未配置时回退到普通上传 */
  mergeAction?: string;
  /** 续传检查接口，返回已上传的分片下标 */
  checkAction?: string;
  /** 单个分片失败重试次数，默认 2 */
  retries?: number;
}

export interface BaseUploadProps extends BaseComponentProps {
  action: string;
  method?: 'post' | 'get';
  headers?: Record<string, string>;
  data?: Record<string, unknown>;
  accept?: string;
  multiple?: boolean;
  maxFileSize?: number;
  maxCount?: number;
  disabled?: boolean;
  showUploadList?: boolean;
  /** 是否允许在上传区域聚焦后粘贴文件 */
  enablePaste?: boolean;
  /** 是否开启图片裁剪，可配置比例与输出质量 */
  crop?: boolean | UploadCropOptions;
  /** 是否开启文件预览，默认 true */
  preview?: boolean;
  /** 分片上传与断点续传配置 */
  chunked?: UploadChunkOptions;
  /** 初始文件列表 */
  defaultFileList?: UploadFile[];
  beforeUpload?: (file: File) => boolean | Promise<boolean>;
  onProgress?: (percent: number, file: UploadFile) => void;
  onSuccess?: (response: unknown, file: UploadFile) => void;
  onError?: (error: Error, file: UploadFile) => void;
  onChange?: (fileList: UploadFile[]) => void;
  onRemove?: (file: UploadFile) => void;
  /** 自定义预览，设置后不再打开内置预览弹窗 */
  onPreview?: (file: UploadFile) => void;
}
