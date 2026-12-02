import classNames from 'classnames';
import type { ReactNode } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bell,
  Calendar,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleCheck,
  CircleExclamationPoint,
  CircleQuestionMark,
  CircleX,
  Clock,
  Code,
  Component,
  Copy,
  Download,
  Ellipsis,
  EllipsisVertical,
  Eye,
  EyeOff,
  File,
  Folder,
  FolderOpen,
  GripVertical,
  Heart,
  House,
  IdCard,
  Image,
  Info,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  LayoutList,
  Loader,
  LoaderCircle,
  Lock,
  LockOpen,
  LogIn,
  LogOut,
  Mail,
  Maximize,
  Menu,
  MessageSquare,
  Minimize,
  Monitor,
  Moon,
  Package,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Phone,
  Plus,
  QrCode,
  Redo2,
  Save,
  Scan,
  Search,
  Settings,
  ShoppingCart,
  Smartphone,
  Star,
  Store,
  Sun,
  ThumbsDown,
  ThumbsUp,
  Trash,
  Undo2,
  Upload,
  User,
  Users,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { BaseIconProps, IconSizeType, IconType } from './types';

import './Icon.less';

/**
 * 本地图标：预留自研图标实现。
 * 目前仅 github 使用本地实现（Lucide 未提供品牌图标），其余图标由下方 lucideIcons 渲染。
 * 后续如需自研某个图标，在此补充实现并从 lucideIcons 移除对应项即可。
 */
const localIcons: Partial<Record<IconType, ReactNode>> = {
  'github': (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </>
  ),
};

/**
 * 图标统一使用 Lucide（按需引入），仅列出当前 IconType 支持的名字。
 */
const lucideIcons: Partial<Record<IconType, LucideIcon>> = {
  'add': Plus,
  'delete': Trash,
  'close': X,
  'edit': Pencil,
  'search': Search,
  'save': Save,
  'circle-check': CircleCheck,
  'circle-exclamation-point': CircleExclamationPoint,
  'circle-question-mark': CircleQuestionMark,
  'circle-x': CircleX,
  'arrow-up': ArrowUp,
  'arrow-down': ArrowDown,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'chevron-up': ChevronUp,
  'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'check': Check,
  'info': Info,
  'home': House,
  'user': User,
  'users': Users,
  'bell': Bell,
  'star': Star,
  'heart': Heart,
  'thumbs-up': ThumbsUp,
  'thumbs-down': ThumbsDown,
  'settings': Settings,
  'spin': LoaderCircle,
  'loading': Loader,
  'upload': Upload,
  'drag': GripVertical,
  'message': MessageSquare,
  'cart': ShoppingCart,
  'shop': Store,
  'more': Ellipsis,
  'more-vertical': EllipsisVertical,
  'monitor': Monitor,
  'smartphone': Smartphone,
  'qr-code': QrCode,
  'scan': Scan,
  'id-card': IdCard,
  'component': Component,
  'palette': Palette,
  'sun': Sun,
  'moon': Moon,
  'package': Package,
  'eye': Eye,
  'eye-off': EyeOff,
  'mail': Mail,
  'menu': Menu,
  'download': Download,
  'calendar': Calendar,
  'phone': Phone,
  'log-out': LogOut,
  'log-in': LogIn,
  'clock': Clock,
  'copy': Copy,
  'lock': Lock,
  'lock-open': LockOpen,
  'image': Image,
  'layout-dashboard': LayoutDashboard,
  'layout-grid': LayoutGrid,
  'layout-list': LayoutList,
  'panel-left-close': PanelLeftClose,
  'panel-left-open': PanelLeftOpen,
  'minimize': Minimize,
  'maximize': Maximize,
  'layers': Layers,
  'file': File,
  'code': Code,
  'folder': Folder,
  'folder-open': FolderOpen,
  'camera': Camera,
  'redo': Redo2,
  'undo': Undo2,
};

const sizeMap: Record<IconSizeType, number> = {
  'xs': 12,
  'sm': 16,
  'md': 20,
  'lg': 24,
  'xl': 32,
};

const Icon = ({ type = 'add', size = 'md', color, spin = false, className, style }: BaseIconProps) => {
  const iconSize = typeof size === 'number' ? size : sizeMap[size];
  const localNode = localIcons[type];
  const LucideComponent = lucideIcons[type];

  return (
    <span
      className={classNames('zdy-icon', `zdy-icon--${type}`, { 'zdy-icon--spin': spin }, className)}
      style={{ color, ...style }}
    >
      {LucideComponent ? (
        <LucideComponent size={iconSize} strokeWidth={2} />
      ) : localNode ? (
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {localNode}
        </svg>
      ) : null}
    </span>
  );
};

export default Icon;
