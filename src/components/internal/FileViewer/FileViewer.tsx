import React, { useEffect, useMemo, useState } from 'react';
import classNames from 'classnames';
import Icon from '../../shared/Icon/Icon';
import ImageViewer from './viewers/ImageViewer';

import './FileViewer.less';

export interface FileViewerFile {
  name: string;
  url: string;
  type?: string;
}

export interface FileViewerProps {
  open: boolean;
  file: FileViewerFile | null;
  onClose: () => void;
}

type FileKind = 'image' | 'pdf' | 'html' | 'text' | 'video' | 'audio' | 'other';

const IMAGE_EXTS = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'ico', 'avif'];
const TEXT_EXTS = ['txt', 'md', 'markdown', 'json', 'xml', 'csv', 'log', 'yaml', 'yml', 'js', 'jsx', 'ts', 'tsx', 'css', 'less', 'scss', 'html', 'htm'];
const VIDEO_EXTS = ['mp4', 'webm', 'ogg', 'mov'];
const AUDIO_EXTS = ['mp3', 'wav', 'ogg', 'aac', 'flac', 'm4a'];

const getExtension = (name: string) => {
  const index = name.lastIndexOf('.');
  return index >= 0 ? name.slice(index + 1).toLowerCase() : '';
};

const getFileKind = (file: FileViewerFile): FileKind => {
  const type = file.type || '';
  const ext = getExtension(file.name);

  if (type.startsWith('image/') || IMAGE_EXTS.includes(ext)) return 'image';
  if (type === 'application/pdf' || ext === 'pdf') return 'pdf';
  if (type === 'text/html' || ext === 'html' || ext === 'htm') return 'html';
  if (type.startsWith('video/') || VIDEO_EXTS.includes(ext)) return 'video';
  if (type.startsWith('audio/') || AUDIO_EXTS.includes(ext)) return 'audio';
  if (type.startsWith('text/') || TEXT_EXTS.includes(ext)) return 'text';
  return 'other';
};

const FileViewer = ({ open, file, onClose }: FileViewerProps) => {
  const kind = useMemo(() => (file ? getFileKind(file) : 'other'), [file]);
  const [textState, setTextState] = useState({ url: '', content: '', error: false });

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const fileUrl = file?.url;

  useEffect(() => {
    if (!open || !fileUrl || kind !== 'text') return undefined;

    const controller = new AbortController();
    let cancelled = false;

    fetch(fileUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('读取失败');
        return response.text();
      })
      .then((text) => {
        if (!cancelled) setTextState({ url: fileUrl, content: text, error: false });
      })
      .catch(() => {
        if (!cancelled) setTextState({ url: fileUrl, content: '', error: true });
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [open, fileUrl, kind]);

  if (!open || !file) return null;

  if (kind === 'image') {
    return <ImageViewer sources={[file.url]} alt={file.name} onClose={onClose} />;
  }

  const openInNewWindow = () => {
    window.open(file.url, '_blank', 'noopener,noreferrer');
  };

  const renderFallback = (message: string) => (
    <div className="zdy-file-viewer-other">
      <Icon type="file" size="xl" color="currentColor" />
      <p>{message}</p>
      <button type="button" className="zdy-file-viewer-link-btn" onClick={openInNewWindow}>
        在新窗口打开
      </button>
    </div>
  );

  return (
    <div className="zdy-file-viewer" role="dialog" aria-modal="true" aria-label={file.name}>
      <div className="zdy-file-viewer-mask" onClick={onClose} />

      <div className="zdy-file-viewer-panel">
        <div className="zdy-file-viewer-header">
          <span className="zdy-file-viewer-title" title={file.name}>
            {file.name}
          </span>
          <div className="zdy-file-viewer-actions">
            <a className="zdy-file-viewer-btn" href={file.url} download={file.name} title="下载">
              下载
            </a>
            <button type="button" className="zdy-file-viewer-btn" title="在新窗口打开" onClick={openInNewWindow}>
              新窗口
            </button>
            <button
              type="button"
              className="zdy-file-viewer-icon-btn"
              title="关闭"
              aria-label="关闭"
              onClick={onClose}
            >
              <Icon type="close" size={16} color="currentColor" />
            </button>
          </div>
        </div>

        <div className={classNames('zdy-file-viewer-body', `zdy-file-viewer-body--${kind}`)}>
          {kind === 'pdf' && <iframe className="zdy-file-viewer-frame" src={file.url} title={file.name} />}

          {kind === 'html' && (
            <iframe className="zdy-file-viewer-frame" src={file.url} title={file.name} sandbox="" />
          )}

          {kind === 'text' &&
            (textState.url !== file.url ? (
              <pre className="zdy-file-viewer-text">加载中…</pre>
            ) : textState.error ? (
              renderFallback('无法读取文件内容，请在新窗口查看')
            ) : (
              <pre className="zdy-file-viewer-text">{textState.content}</pre>
            ))}

          {kind === 'video' && <video className="zdy-file-viewer-media" src={file.url} controls />}
          {kind === 'audio' && <audio className="zdy-file-viewer-media" src={file.url} controls />}

          {kind === 'other' && renderFallback('该文件类型暂不支持内嵌预览')}
        </div>
      </div>
    </div>
  );
};

export default FileViewer;
