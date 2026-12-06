import React, { useCallback, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import type { BaseUploadProps, UploadFile } from './types';
import Icon from '../Icon/Icon';
import FileViewer from '../../internal/FileViewer';

import './Upload.less';

const DEFAULT_CHUNK_SIZE = 2 * 1024 * 1024;

interface UploadContext {
  file: File;
  paused: boolean;
  uploadedChunks: Set<number>;
  xhr?: XMLHttpRequest;
}

interface CropSession {
  file: File;
  url: string;
  resolve: (file: File | null) => void;
}

const getFileSize = (size: number): string => {
  if (size < 1024) {
    return size + ' B';
  } else if (size < 1024 * 1024) {
    return (size / 1024).toFixed(1) + ' KB';
  } else {
    return (size / (1024 * 1024)).toFixed(2) + ' MB';
  }
};

const isImageFile = (file: { type?: string }) => Boolean(file.type && file.type.startsWith('image/'));
const isUrlLike = (value: string) => /^(https?:|blob:|data:|\/)/.test(value);

const getExtension = (name: string) => {
  const index = name.lastIndexOf('.');
  return index >= 0 ? name.slice(index + 1).toLowerCase() : '';
};

const FILE_TONES: Record<string, string> = {
  pdf: 'pdf',
  doc: 'word',
  docx: 'word',
  rtf: 'word',
  odt: 'word',
  xls: 'excel',
  xlsx: 'excel',
  csv: 'excel',
  ods: 'excel',
  ppt: 'ppt',
  pptx: 'ppt',
  odp: 'ppt',
  zip: 'archive',
  rar: 'archive',
  '7z': 'archive',
  tar: 'archive',
  gz: 'archive',
  mp3: 'audio',
  wav: 'audio',
  aac: 'audio',
  flac: 'audio',
  m4a: 'audio',
  ogg: 'audio',
  mp4: 'video',
  mov: 'video',
  avi: 'video',
  mkv: 'video',
  webm: 'video',
  html: 'code',
  htm: 'code',
  js: 'code',
  jsx: 'code',
  ts: 'code',
  tsx: 'code',
  css: 'code',
  less: 'code',
  scss: 'code',
  json: 'code',
  xml: 'code',
  yml: 'code',
  yaml: 'code',
  py: 'code',
  java: 'code',
  go: 'code',
  sql: 'code',
  sh: 'code',
  md: 'text',
  txt: 'text',
  log: 'text',
};

const getFileBadge = (file: UploadFile) => {
  const ext = getExtension(file.name);
  if (ext) {
    return { label: ext.slice(0, 4).toUpperCase(), tone: FILE_TONES[ext] || 'default' };
  }

  const type = file.type || '';
  if (!type) return null;

  if (type.includes('pdf')) return { label: 'PDF', tone: 'pdf' };
  if (type.includes('word')) return { label: 'DOC', tone: 'word' };
  if (type.includes('sheet') || type.includes('excel')) return { label: 'XLS', tone: 'excel' };
  if (type.includes('presentation') || type.includes('powerpoint')) return { label: 'PPT', tone: 'ppt' };
  if (type.includes('zip') || type.includes('compressed')) return { label: 'ZIP', tone: 'archive' };
  if (type.startsWith('audio/')) return { label: 'AUD', tone: 'audio' };
  if (type.startsWith('video/')) return { label: 'VID', tone: 'video' };
  if (type.startsWith('text/')) return { label: 'TXT', tone: 'text' };

  return null;
};

const createUid = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

const getIdentifier = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

const parseJsonSafely = (text: string) => {
  try {
    return JSON.parse(text || '{}');
  } catch {
    return text;
  }
};

const UploadList = ({
  fileList,
  preview,
  pausable,
  onRemove,
  onRetry,
  onPreview,
  onPause,
  onResume,
}: {
  fileList: UploadFile[];
  preview: boolean;
  pausable: boolean;
  onRemove: (file: UploadFile) => void;
  onRetry: (file: UploadFile) => void;
  onPreview: (file: UploadFile) => void;
  onPause: (file: UploadFile) => void;
  onResume: (file: UploadFile) => void;
}) => {
  return (
    <div className="zdy-upload-list">
      {fileList.map((file) => {
        const thumb = file.thumbUrl || (isImageFile(file) ? file.url : undefined);
        const badge = !thumb && !isImageFile(file) ? getFileBadge(file) : null;

        return (
          <div
            key={file.uid}
            className={classNames('zdy-upload-list-item', {
              'zdy-upload-list-item--done': file.status === 'done',
              'zdy-upload-list-item--error': file.status === 'error',
              'zdy-upload-list-item--uploading': file.status === 'uploading',
              'zdy-upload-list-item--paused': file.status === 'paused',
            })}
          >
            {thumb ? (
              <img className="zdy-upload-list-item-thumb" src={thumb} alt={file.name} />
            ) : isImageFile(file) ? (
              <span className="zdy-upload-list-item-file zdy-upload-list-item-file--image">
                <Icon type="image" size={18} color="currentColor" />
              </span>
            ) : (
              <span
                className={classNames(
                  'zdy-upload-list-item-file',
                  badge ? `zdy-upload-list-item-file--${badge.tone}` : 'zdy-upload-list-item-file--default'
                )}
              >
                {badge ? badge.label : <Icon type="file" size={18} color="currentColor" />}
              </span>
            )}

            <div className="zdy-upload-list-item-main">
              <div className="zdy-upload-list-item-head">
                <span className="zdy-upload-list-item-name">{file.name}</span>
                <span className="zdy-upload-list-item-size">{getFileSize(file.size || 0)}</span>
              </div>

              {(file.status === 'uploading' || file.status === 'paused') && (
                <div className="zdy-upload-list-item-progress">
                  <div
                    className="zdy-upload-list-item-progress-bar"
                    style={{ width: `${file.percent || 0}%` }}
                  />
                </div>
              )}

              <div className="zdy-upload-list-item-status">
                {file.status === 'uploading' && (
                  <span className="zdy-upload-list-item-status-text">{file.percent || 0}%</span>
                )}
                {file.status === 'paused' && (
                  <span className="zdy-upload-list-item-status-text zdy-upload-list-item-status-text--paused">
                    已暂停
                  </span>
                )}
                {file.status === 'done' && (
                  <span className="zdy-upload-list-item-status-text zdy-upload-list-item-status-text--done">
                    上传成功
                  </span>
                )}
                {file.status === 'error' && (
                  <span className="zdy-upload-list-item-status-text zdy-upload-list-item-status-text--error">
                    上传失败
                  </span>
                )}
              </div>
            </div>

            <div className="zdy-upload-list-item-actions">
              {preview && (file.url || thumb) && (
                <button
                  type="button"
                  className="zdy-upload-list-item-action-btn"
                  onClick={() => onPreview(file)}
                  aria-label="预览"
                  title="预览"
                >
                  <Icon type="eye" size={14} color="currentColor" />
                </button>
              )}

              {pausable && file.status === 'uploading' && (
                <button
                  type="button"
                  className="zdy-upload-list-item-action-btn"
                  onClick={() => onPause(file)}
                  aria-label="暂停上传"
                  title="暂停上传"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                </button>
              )}

              {pausable && file.status === 'paused' && (
                <button
                  type="button"
                  className="zdy-upload-list-item-action-btn"
                  onClick={() => onResume(file)}
                  aria-label="继续上传"
                  title="继续上传"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              )}

              {file.status === 'error' && (
                <button
                  type="button"
                  className="zdy-upload-list-item-action-btn"
                  onClick={() => onRetry(file)}
                  aria-label="重试上传"
                  title="重试上传"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 4 23 10 17 10" />
                    <path d="M20.49 15a9 9 0 0 0-2.12-9.36L23 4" />
                  </svg>
                </button>
              )}

              <button
                type="button"
                className="zdy-upload-list-item-action-btn zdy-upload-list-item-action-btn--remove"
                onClick={() => onRemove(file)}
                aria-label="移除文件"
                title="移除文件"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Upload = ({
  action,
  method = 'post',
  headers = {},
  data = {},
  accept,
  multiple = false,
  maxFileSize,
  maxCount,
  disabled = false,
  showUploadList = true,
  enablePaste = false,
  crop = false,
  preview = true,
  chunked,
  defaultFileList = [],
  beforeUpload,
  onProgress,
  onSuccess,
  onError,
  onChange,
  onRemove,
  onPreview,
}: BaseUploadProps) => {
  const [fileList, setFileList] = useState<UploadFile[]>(defaultFileList);
  const [dragActive, setDragActive] = useState(false);
  const [cropSession, setCropSession] = useState<CropSession | null>(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropOffset, setCropOffset] = useState({ x: 0, y: 0 });
  const [cropNatural, setCropNatural] = useState<{ width: number; height: number } | null>(null);
  const [previewFile, setPreviewFile] = useState<UploadFile | null>(null);

  const fileListRef = useRef<UploadFile[]>(defaultFileList);
  const inputRef = useRef<HTMLInputElement>(null);
  const contextsRef = useRef<Map<string, UploadContext>>(new Map());
  const thumbsRef = useRef<Set<string>>(new Set());
  const cropSessionRef = useRef<CropSession | null>(null);
  const cropImageRef = useRef<HTMLImageElement>(null);
  const cropDragRef = useRef<{ pointerId: number; startX: number; startY: number; originX: number; originY: number } | null>(null);

  const propsRef = useRef({
    action,
    method,
    headers,
    data,
    maxFileSize,
    maxCount,
    multiple,
    beforeUpload,
    crop,
    chunked,
    onProgress,
    onSuccess,
    onError,
    onChange,
    onPreview,
  });

  propsRef.current = {
    action,
    method,
    headers,
    data,
    maxFileSize,
    maxCount,
    multiple,
    beforeUpload,
    crop,
    chunked,
    onProgress,
    onSuccess,
    onError,
    onChange,
    onPreview,
  };

  const commit = useCallback((next: UploadFile[]) => {
    fileListRef.current = next;
    setFileList(next);
    propsRef.current.onChange?.(next);
  }, []);

  const updateFile = useCallback(
    (uid: string, patch: Partial<UploadFile>) => {
      commit(fileListRef.current.map((item) => (item.uid === uid ? { ...item, ...patch } : item)));
    },
    [commit]
  );

  const emitProgress = useCallback(
    (uid: string, percent: number) => {
      updateFile(uid, { percent });
      const current = fileListRef.current.find((item) => item.uid === uid);
      if (current) {
        propsRef.current.onProgress?.(percent, current);
      }
    },
    [updateFile]
  );

  const finishSuccess = useCallback(
    (uid: string, response: unknown) => {
      const url =
        typeof response === 'string'
          ? isUrlLike(response)
            ? response
            : ''
          : (response as { url?: string })?.url ||
            (response as { data?: { url?: string } })?.data?.url ||
            '';
      updateFile(uid, { status: 'done', percent: 100, url });
      const current = fileListRef.current.find((item) => item.uid === uid);
      if (current) {
        propsRef.current.onSuccess?.(response, current);
      }
    },
    [updateFile]
  );

  const sendSingle = (file: File, uid: string) =>
    new Promise<unknown>((resolve, reject) => {
      const { action: uploadAction, method: uploadMethod, headers: uploadHeaders, data: uploadData } =
        propsRef.current;
      const context = contextsRef.current.get(uid);
      const xhr = new XMLHttpRequest();
      if (context) context.xhr = xhr;

      const formData = new FormData();
      formData.append('file', file);
      Object.keys(uploadData).forEach((key) => {
        formData.append(key, uploadData[key] as string | Blob);
      });

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          emitProgress(uid, Math.round((event.loaded / event.total) * 100));
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(parseJsonSafely(xhr.responseText));
        } else {
          reject(new Error(`上传失败（${xhr.status}）`));
        }
      };

      xhr.onerror = () => reject(new Error('网络错误'));
      xhr.onabort = () => reject(new Error('已暂停'));

      xhr.open(uploadMethod.toUpperCase(), uploadAction, true);
      Object.keys(uploadHeaders).forEach((key) => {
        xhr.setRequestHeader(key, uploadHeaders[key]);
      });
      xhr.send(formData);
    });

  const sendChunk = (
    context: UploadContext,
    blob: Blob,
    index: number,
    totalChunks: number,
    identifier: string,
    file: File,
    uid: string,
    onChunkProgress: (loaded: number, total: number) => void
  ) =>
    new Promise<void>((resolve, reject) => {
      const { action: uploadAction, headers: uploadHeaders, data: uploadData } = propsRef.current;
      const xhr = new XMLHttpRequest();
      context.xhr = xhr;

      const formData = new FormData();
      formData.append('file', blob);
      formData.append('chunkIndex', String(index));
      formData.append('totalChunks', String(totalChunks));
      formData.append('identifier', identifier);
      formData.append('fileName', file.name);
      Object.keys(uploadData).forEach((key) => {
        formData.append(key, uploadData[key] as string | Blob);
      });

      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          onChunkProgress(event.loaded, event.total);
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve();
        } else {
          reject(new Error(`分片上传失败（${xhr.status}）`));
        }
      };

      xhr.onerror = () => reject(new Error('网络错误'));
      xhr.onabort = () => reject(new Error('已暂停'));

      xhr.open('POST', uploadAction, true);
      Object.keys(uploadHeaders).forEach((key) => {
        xhr.setRequestHeader(key, uploadHeaders[key]);
      });
      xhr.send(formData);
    });

  const requestChunkCheck = async (file: File, identifier: string, totalChunks: number) => {
    const { chunked: chunkOptions, headers: uploadHeaders } = propsRef.current;
    if (!chunkOptions?.checkAction) return [] as number[];

    try {
      const response = await fetch(chunkOptions.checkAction, {
        method: 'POST',
        headers: { ...uploadHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, fileName: file.name, totalChunks }),
      });
      if (!response.ok) return [];
      const result = await response.json();
      return Array.isArray(result?.uploaded) ? (result.uploaded as number[]) : [];
    } catch {
      return [];
    }
  };

  const requestMerge = async (file: File, identifier: string, totalChunks: number) => {
    const { chunked: chunkOptions, headers: uploadHeaders, data: uploadData } = propsRef.current;
    if (!chunkOptions?.mergeAction) {
      throw new Error('未配置分片合并接口');
    }

    const response = await fetch(chunkOptions.mergeAction, {
      method: 'POST',
      headers: { ...uploadHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...uploadData, identifier, fileName: file.name, totalChunks }),
    });

    if (!response.ok) {
      throw new Error(`合并失败（${response.status}）`);
    }

    return parseJsonSafely(await response.text());
  };

  const uploadChunked = async (file: File, uid: string, context: UploadContext, fresh: boolean) => {
    const { chunked: chunkOptions } = propsRef.current;
    const chunkSize = chunkOptions?.chunkSize || DEFAULT_CHUNK_SIZE;
    const retries = chunkOptions?.retries ?? 2;
    const totalChunks = Math.max(1, Math.ceil(file.size / chunkSize));
    const identifier = getIdentifier(file);

    if (fresh) {
      const uploaded = await requestChunkCheck(file, identifier, totalChunks);
      uploaded.forEach((index) => context.uploadedChunks.add(index));
    }

    for (let index = 0; index < totalChunks; index += 1) {
      if (context.paused) return;
      if (context.uploadedChunks.has(index)) continue;

      const start = index * chunkSize;
      const blob = file.slice(start, Math.min(start + chunkSize, file.size));
      let attempt = 0;

      for (;;) {
        try {
          await sendChunk(context, blob, index, totalChunks, identifier, file, uid, (loaded, total) => {
            const doneChunks = context.uploadedChunks.size;
            const percent = ((doneChunks + loaded / total) / totalChunks) * 100;
            emitProgress(uid, Math.min(99, Math.round(percent)));
          });
          context.uploadedChunks.add(index);
          emitProgress(uid, Math.min(99, Math.round((context.uploadedChunks.size / totalChunks) * 100)));
          break;
        } catch (error) {
          if (context.paused) return;
          attempt += 1;
          if (attempt > retries) {
            throw error;
          }
        }
      }
    }

    if (context.paused) return;

    const response = await requestMerge(file, identifier, totalChunks);
    finishSuccess(uid, response);
  };

  const runUpload = useCallback(
    async (file: File, uid: string, resume = false) => {
      const uploadItem: UploadFile = {
        uid,
        name: file.name,
        status: 'uploading',
        percent: 0,
        size: file.size,
        type: file.type,
        thumbUrl: isImageFile(file) ? URL.createObjectURL(file) : undefined,
      };

      if (uploadItem.thumbUrl) {
        thumbsRef.current.add(uploadItem.thumbUrl);
      }

      let context = contextsRef.current.get(uid);

      if (!resume) {
        commit([...fileListRef.current, uploadItem]);
        context = { file, paused: false, uploadedChunks: new Set<number>() };
        contextsRef.current.set(uid, context);
      } else {
        context = context || { file, paused: false, uploadedChunks: new Set<number>() };
        contextsRef.current.set(uid, context);
        context.paused = false;
        updateFile(uid, { status: 'uploading' });
      }

      try {
        if (propsRef.current.chunked?.mergeAction) {
          await uploadChunked(file, uid, context, !resume);
        } else {
          const response = await sendSingle(file, uid);
          finishSuccess(uid, response);
        }
      } catch (error) {
        if (context.paused) {
          updateFile(uid, { status: 'paused' });
          return;
        }
        updateFile(uid, { status: 'error' });
        const current = fileListRef.current.find((item) => item.uid === uid);
        if (current) {
          propsRef.current.onError?.(error as Error, current);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [commit, emitProgress, finishSuccess, updateFile]
  );

  const closeCrop = useCallback((result: File | null) => {
    const session = cropSessionRef.current;
    if (!session) return;
    URL.revokeObjectURL(session.url);
    cropSessionRef.current = null;
    setCropSession(null);
    setCropNatural(null);
    setCropZoom(1);
    setCropOffset({ x: 0, y: 0 });
    session.resolve(result);
  }, []);

  const openCrop = useCallback(
    (file: File) =>
      new Promise<File | null>((resolve) => {
        const session: CropSession = { file, url: URL.createObjectURL(file), resolve };
        cropSessionRef.current = session;
        setCropSession(session);
        setCropNatural(null);
        setCropZoom(1);
        setCropOffset({ x: 0, y: 0 });
      }),
    []
  );

  const handleFiles = useCallback(
    async (incoming: File[]) => {
      if (disabled || incoming.length === 0) return;

      const {
        maxCount: limitCount,
        maxFileSize: sizeLimit,
        multiple: allowMultiple,
        beforeUpload: before,
        crop: cropConfig,
      } = propsRef.current;

      let candidates = incoming;
      if (limitCount) {
        const remaining = Math.max(0, limitCount - fileListRef.current.length);
        candidates = candidates.slice(0, remaining);
      }
      if (!allowMultiple) {
        candidates = candidates.slice(0, 1);
      }

      for (const candidate of candidates) {
        if (sizeLimit && candidate.size > sizeLimit) {
          continue;
        }

        const needCrop = Boolean(cropConfig) && isImageFile(candidate);
        const prepared = needCrop ? await openCrop(candidate) : candidate;
        if (!prepared) {
          continue;
        }

        if (before) {
          const allowed = await before(prepared);
          if (!allowed) {
            continue;
          }
        }

        await runUpload(prepared, createUid());
      }
    },
    [disabled, openCrop, runUpload]
  );

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    void handleFiles(files);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    if (!disabled) {
      setDragActive(true);
    }
  };

  const handleDragLeave = (event: React.DragEvent) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
      setDragActive(false);
    }
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setDragActive(false);
    if (disabled) return;
    const files = Array.from(event.dataTransfer.files);
    void handleFiles(files);
  };

  const handlePaste = (event: React.ClipboardEvent) => {
    if (!enablePaste || disabled) return;
    const files = Array.from(event.clipboardData.files);
    if (files.length > 0) {
      event.preventDefault();
      void handleFiles(files);
    }
  };

  const handleRemove = (file: UploadFile) => {
    const context = contextsRef.current.get(file.uid);
    context?.xhr?.abort();
    contextsRef.current.delete(file.uid);

    if (file.thumbUrl && thumbsRef.current.has(file.thumbUrl)) {
      URL.revokeObjectURL(file.thumbUrl);
      thumbsRef.current.delete(file.thumbUrl);
    }

    commit(fileListRef.current.filter((item) => item.uid !== file.uid));
    onRemove?.(file);
  };

  const handleRetry = (file: UploadFile) => {
    const context = contextsRef.current.get(file.uid);
    if (!context) return;
    contextsRef.current.set(file.uid, context);
    updateFile(file.uid, { percent: 0 });
    void runUpload(context.file, file.uid, true);
  };

  const handlePause = (file: UploadFile) => {
    const context = contextsRef.current.get(file.uid);
    if (!context) return;
    context.paused = true;
    context.xhr?.abort();
    updateFile(file.uid, { status: 'paused' });
  };

  const handleResume = (file: UploadFile) => {
    const context = contextsRef.current.get(file.uid);
    if (!context) return;
    context.paused = false;
    updateFile(file.uid, { status: 'uploading' });
    void runUpload(context.file, file.uid, true);
  };

  const handlePreview = (file: UploadFile) => {
    const url = file.url || file.thumbUrl;
    if (!url) return;

    if (propsRef.current.onPreview) {
      propsRef.current.onPreview(file);
      return;
    }

    setPreviewFile(file);
  };

  const cropOptions = typeof crop === 'object' ? crop : {};
  const cropAspect = cropOptions.aspectRatio && cropOptions.aspectRatio > 0 ? cropOptions.aspectRatio : 1;
  const frameWidth = cropAspect >= 1 ? 320 : Math.round(320 * cropAspect);
  const frameHeight = cropAspect >= 1 ? Math.round(320 / cropAspect) : 320;
  const cropBaseScale = cropNatural
    ? Math.max(frameWidth / cropNatural.width, frameHeight / cropNatural.height)
    : 1;
  const cropDisplayWidth = cropNatural ? cropNatural.width * cropBaseScale * cropZoom : 0;
  const cropDisplayHeight = cropNatural ? cropNatural.height * cropBaseScale * cropZoom : 0;

  const clampCropOffset = (offset: { x: number; y: number }, zoom: number) => {
    if (!cropNatural) return { x: 0, y: 0 };
    const scale = cropBaseScale * zoom;
    const maxX = Math.max(0, (cropNatural.width * scale - frameWidth) / 2);
    const maxY = Math.max(0, (cropNatural.height * scale - frameHeight) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, offset.x)),
      y: Math.min(maxY, Math.max(-maxY, offset.y)),
    };
  };

  const handleCropPointerDown = (event: React.PointerEvent<HTMLImageElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    cropDragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: cropOffset.x,
      originY: cropOffset.y,
    };
  };

  const handleCropPointerMove = (event: React.PointerEvent<HTMLImageElement>) => {
    const drag = cropDragRef.current;
    if (!drag) return;
    setCropOffset(
      clampCropOffset(
        {
          x: drag.originX + event.clientX - drag.startX,
          y: drag.originY + event.clientY - drag.startY,
        },
        cropZoom
      )
    );
  };

  const handleCropPointerUp = (event: React.PointerEvent<HTMLImageElement>) => {
    cropDragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleCropZoom = (zoom: number) => {
    setCropZoom(zoom);
    setCropOffset((prev) => clampCropOffset(prev, zoom));
  };

  const handleCropConfirm = () => {
    const session = cropSessionRef.current;
    const image = cropImageRef.current;
    if (!session || !image || !cropNatural) return;

    const scale = cropBaseScale * cropZoom;
    const displayWidth = cropNatural.width * scale;
    const displayHeight = cropNatural.height * scale;
    const left = (frameWidth - displayWidth) / 2 + cropOffset.x;
    const top = (frameHeight - displayHeight) / 2 + cropOffset.y;

    const canvas = document.createElement('canvas');
    const outputScale = 2;
    canvas.width = frameWidth * outputScale;
    canvas.height = frameHeight * outputScale;

    const context = canvas.getContext('2d');
    if (!context) {
      closeCrop(null);
      return;
    }

    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      image,
      -left / scale,
      -top / scale,
      frameWidth / scale,
      frameHeight / scale,
      0,
      0,
      canvas.width,
      canvas.height
    );

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          closeCrop(null);
          return;
        }
        const name = session.file.name.replace(/\.[^.]+$/, '') + '.jpg';
        closeCrop(new File([blob], name, { type: 'image/jpeg' }));
      },
      'image/jpeg',
      cropOptions.quality ?? 0.9
    );
  };

  useEffect(() => {
    const thumbs = thumbsRef.current;
    const contexts = contextsRef.current;
    return () => {
      thumbs.forEach((url) => URL.revokeObjectURL(url));
      thumbs.clear();
      contexts.forEach((context) => context.xhr?.abort());
      contexts.clear();
      const session = cropSessionRef.current;
      if (session) {
        URL.revokeObjectURL(session.url);
      }
    };
  }, []);

  const hintText = [enablePaste ? '支持拖拽与粘贴' : '支持拖拽', accept ? `支持 ${accept} 格式` : '']
    .filter(Boolean)
    .join(' · ');

  return (
    <div className={classNames('zdy-upload', { 'zdy-upload--disabled': disabled, 'zdy-upload--drag': dragActive })}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />

      <div
        className="zdy-upload-trigger"
        onClick={() => {
          if (!disabled) inputRef.current?.click();
        }}
        onDragEnter={handleDragOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onPaste={handlePaste}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (!disabled) inputRef.current?.click();
          }
        }}
        tabIndex={enablePaste && !disabled ? 0 : undefined}
        role="button"
        aria-disabled={disabled}
      >
        <Icon type="upload" size="md" />
        <span className="zdy-upload-text">{dragActive ? '松开即可上传' : '点击或拖拽上传文件'}</span>
        {hintText && <span className="zdy-upload-hint">{hintText}</span>}
      </div>

      {showUploadList && fileList.length > 0 && (
        <UploadList
          fileList={fileList}
          preview={preview}
          pausable={Boolean(chunked?.mergeAction)}
          onRemove={handleRemove}
          onRetry={handleRetry}
          onPreview={handlePreview}
          onPause={handlePause}
          onResume={handleResume}
        />
      )}

      {cropSession && (
        <div className="zdy-upload-mask">
          <div className="zdy-upload-crop">
            <div className="zdy-upload-crop-header">
              <span>裁剪图片</span>
              <button type="button" className="zdy-upload-crop-close" onClick={() => closeCrop(null)} aria-label="关闭">
                <Icon type="x" size={16} color="currentColor" />
              </button>
            </div>

            <div className="zdy-upload-crop-body">
              <div className="zdy-upload-crop-frame" style={{ width: frameWidth, height: frameHeight }}>
                <img
                  ref={cropImageRef}
                  src={cropSession.url}
                  alt="裁剪预览"
                  draggable={false}
                  onLoad={(event) => {
                    const target = event.currentTarget;
                    setCropNatural({ width: target.naturalWidth, height: target.naturalHeight });
                  }}
                  onPointerDown={handleCropPointerDown}
                  onPointerMove={handleCropPointerMove}
                  onPointerUp={handleCropPointerUp}
                  onPointerCancel={handleCropPointerUp}
                  style={{
                    width: cropDisplayWidth || undefined,
                    height: cropDisplayHeight || undefined,
                    transform: `translate(calc(-50% + ${cropOffset.x}px), calc(-50% + ${cropOffset.y}px))`,
                  }}
                />
                <div className="zdy-upload-crop-grid" />
              </div>

              <div className="zdy-upload-crop-zoom">
                <span>缩放</span>
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="0.01"
                  value={cropZoom}
                  onChange={(event) => handleCropZoom(Number(event.target.value))}
                  aria-label="缩放图片"
                />
              </div>
            </div>

            <div className="zdy-upload-crop-footer">
              <button type="button" className="zdy-upload-btn" onClick={() => closeCrop(null)}>
                取消
              </button>
              <button type="button" className="zdy-upload-btn zdy-upload-btn--primary" onClick={handleCropConfirm}>
                确定
              </button>
            </div>
          </div>
        </div>
      )}

      <FileViewer
        open={Boolean(previewFile)}
        file={
          previewFile
            ? {
                name: previewFile.name,
                url: previewFile.url || previewFile.thumbUrl || '',
                type: previewFile.type,
              }
            : null
        }
        onClose={() => setPreviewFile(null)}
      />
    </div>
  );
};

export default Upload;
