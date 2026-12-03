import type { ReactNode } from 'react';

// 单个示例：展示区 + 对应代码
export interface DemoItem {
  title: string;
  desc?: string;
  code: string;
  render: ReactNode;
}

// API 表格行
export interface DemoApiItem {
  prop: string;
  desc: string;
  type: string;
  default: string;
  // 所属子组件/分组：多组件共用一份配置时用于分区展示
  group?: string;
}

// 静态方法说明（如 Message.success）
export interface DemoStaticMethod {
  name: string;
  desc: string;
  // 静态方法的配置参数
  params?: DemoApiItem[];
}

// 各组件在自身目录下维护的 demo 配置，PC 与移动端分别导出
export interface DemoConfig {
  intro?: string;
  demos: DemoItem[];
  api?: DemoApiItem[];
  staticMethods?: DemoStaticMethod[];
  // 是否支持 className/style 通用属性，静态调用类组件（如 Message）设为 false
  baseProps?: boolean;
}
