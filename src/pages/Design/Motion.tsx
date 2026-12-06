import { useState } from 'react';
import Button from '../../components/pc/Button/Button';
import Carousel from '../../components/pc/Carousel/Carousel';
import Collapse from '../../components/pc/Collapse/Collapse';
import Loading from '../../components/pc/Loading/Loading';
import Table from '../../components/pc/Table/Table';
import Tabs from '../../components/pc/Tabs/Tabs';
import type { TableColumn, TableRecord } from '../../components/pc/Table/types';
import MDateTimePicker from '../../components/mobile/MDateTimePicker/MDateTimePicker';
import MSwipeAction from '../../components/mobile/MSwipeAction/MSwipeAction';

type DemoTabsEffect = 'slide' | 'fade' | 'stack';

interface MotionSpecRow {
  name: string;
  effect: string;
  duration: string;
  easing: string;
}

const motionColumns: TableColumn[] = [
  { title: '组件', dataIndex: 'name', width: 140 },
  { title: '动效', dataIndex: 'effect' },
  { title: '时长', dataIndex: 'duration', width: 130 },
  { title: '缓动 / 曲线', dataIndex: 'easing', render: value => <code>{String(value)}</code> }
];

const toMotionRecords = (rows: MotionSpecRow[]): TableRecord[] =>
  rows.map((row, index) => ({ ...row, key: `${row.name}-${index}` }));

const MotionSpec = ({ rows }: { rows: MotionSpecRow[] }) => (
  <div className="motion-table-wrap">
    <Table columns={motionColumns} dataSource={toMotionRecords(rows)} bordered={false} />
  </div>
);

const dialogSpecs: MotionSpecRow[] = [
  { name: 'Dialog', effect: '透明度 0→1，Y 轴 -20px→0', duration: '0.3s', easing: 'ease' },
  { name: 'MDialog', effect: '透明度 + scale(0.92→1)', duration: '0.22s', easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
  { name: 'MActionSheet', effect: '面板从底部上滑', duration: '0.26s', easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
  { name: 'Drawer', effect: '四方向滑入滑出', duration: '0.3s', easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
];

const collapseSpecs: MotionSpecRow[] = [
  { name: 'Collapse', effect: '内容高度过渡、箭头旋转 90°', duration: '0.3s', easing: 'ease' },
  { name: 'MCollapse', effect: '内容高度过渡、箭头旋转 90°', duration: '0.22s', easing: 'ease' },
  { name: '共享 Hook', effect: 'scrollHeight 测量 + 双帧收起', duration: '300 / 220ms', easing: '与 CSS 时长同步' },
];

const swipeSpecs: MotionSpecRow[] = [
  { name: 'MSwipeAction', effect: '拖拽时内容跟手', duration: '实时', easing: 'transition: none' },
  { name: 'MSwipeAction', effect: '松手吸附到展开 / 收起位置', duration: '0.26s', easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
  { name: 'MSwipeAction', effect: '操作项背景色反馈', duration: '0.2s', easing: 'ease' },
];

const pickerSpecs: MotionSpecRow[] = [
  { name: 'MDateTimePicker', effect: '拖拽时滚轮列关闭吸附并随指针平滑滚动', duration: '实时', easing: 'scroll-snap-type: none' },
  { name: 'MDateTimePicker', effect: '松手按采样速度继续滚动并吸附到选项', duration: '0.22–0.52s', easing: 'easeOutCubic' },
  { name: 'MDateTimePicker', effect: '选项透明度按距选中项距离渐变', duration: '随滚动实时', easing: '—' },
];

const tabsSpecs: MotionSpecRow[] = [
  { name: 'Tabs', effect: '滑块按测量宽度与位置平移，首次就绪淡入', duration: '0.3s / 0.2s', easing: 'cubic-bezier(0.4, 0, 0.2, 1) / ease' },
  { name: 'MTabs', effect: '滑块平移与内容轨道同步位移', duration: '0.3s', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  { name: 'MTabs', effect: '页签按压缩放反馈', duration: '0.1s', easing: 'ease' },
];

const introSpecs: MotionSpecRow[] = [
  { name: 'Intro', effect: '高亮框从当前目标平移到下一目标（位置与尺寸）', duration: '0.3s', easing: 'ease' },
  { name: 'MIntro', effect: '高亮框 top / left / width / height 连续过渡', duration: '0.25s', easing: 'ease' },
  { name: 'Intro', effect: '提示卡缩放淡入（辅助反馈）', duration: '0.25s', easing: 'ease' },
  { name: 'MIntro', effect: '提示卡淡入并上移 4px（辅助反馈）', duration: '0.22s', easing: 'ease' },
];

const feedbackSpecs: MotionSpecRow[] = [
  { name: 'Carousel', effect: 'slide / fade 切换', duration: '0.5s', easing: 'ease' },
  { name: 'Carousel', effect: 'stack 3D 圆角卡片堆叠', duration: '0.5s', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  { name: 'Loading', effect: '圆点错峰渐隐，形成旋转拖尾', duration: '1.2s', easing: 'linear infinite' },
  { name: 'Message / Toast', effect: '下拉淡入 / 缩放淡入淡出', duration: '0.24s / 0.18s', easing: 'ease' },
];

const carouselSlides = [
  { title: 'Slide', desc: '内容横向位移', background: 'linear-gradient(135deg, #1677ff, #36cfc9)' },
  { title: 'Fade', desc: '透明度渐变', background: 'linear-gradient(135deg, #722ed1, #eb2f96)' },
  { title: 'Stack', desc: '3D 层次堆叠', background: 'linear-gradient(135deg, #fa8c16, #faad14)' },
];

const DesignMotionPage = () => {
  const [dialogReplayKey, setDialogReplayKey] = useState(0);
  const [effect, setEffect] = useState<DemoTabsEffect>('slide');
  const [introStep, setIntroStep] = useState(0);
  const introIndex = introStep % 2;

  return (
    <section className="design-section">
      <h2>动效</h2>
      <div className="design-content">
        <p>
          动效用于表达状态变化、空间层级与操作反馈。Zdy Design 的组件动效优先使用短时长、
          明确的缓动曲线和统一的进出场模式，避免无意义的装饰性动画。
        </p>

        <div className="motion-principles">
          <div className="motion-principle">
            <strong>180–300ms</strong>
            <span>轻反馈 180–240ms，常规过渡 220–300ms，轮播切换 500ms。</span>
          </div>
          <div className="motion-principle">
            <strong>统一缓动</strong>
            <span>入场多用 ease，手势吸附与底部弹层用 cubic-bezier(0.2, 0.8, 0.2, 1)。</span>
          </div>
          <div className="motion-principle">
            <strong>可降级</strong>
            <span>支持 prefers-reduced-motion 的组件降级为即时显示，减少晕动不适。</span>
          </div>
        </div>

        <h3>弹框展示</h3>
        <p>
          弹框通过透明度与位移动画建立层级关系。PC Dialog 使用向下淡入，移动端 Dialog
          使用缩放淡入，底部面板则从屏幕下方滑入。
        </p>
        <div className="motion-demo-card">
          <div className="motion-demo-head">
            <div>
              <h4>Dialog 展示动效</h4>
              <p>点击“重新播放”，观察下方示意弹框再次执行进场动画。</p>
            </div>
            <Button type="primary" onClick={() => setDialogReplayKey(key => key + 1)}>重新播放</Button>
          </div>
          <div className="motion-demo-stage motion-demo-stage--dialog">
            <div className="motion-dialog-preview" key={dialogReplayKey}>
              <div className="motion-dialog-preview-header">对话框标题</div>
              <div className="motion-dialog-preview-body">opacity 0 → 1，translateY(-20px) → 0</div>
            </div>
          </div>
          <MotionSpec rows={dialogSpecs} />
          <p className="motion-note">
            注意：这里用示意弹框回放进场动画；PC Dialog 当前按 visible 直接挂载 / 卸载，
            遮罩上的 transition 不会播放退场；MDialog 使用 --closing 类名配合延迟卸载，提供完整的进出场动画。
          </p>
        </div>

        <h3>展开与收起</h3>
        <p>
          折叠面板同时过渡内容高度与箭头方向。由于 auto 高度无法直接参与动画，
          共享 Hook 会先测量 scrollHeight，再通过双帧 requestAnimationFrame 触发收起。
        </p>
        <div className="motion-demo-card">
          <div className="motion-demo-head">
            <div>
              <h4>Collapse 展开动效</h4>
              <p>点击面板标题，观察高度与箭头的变化。</p>
            </div>
          </div>
          <div className="motion-demo-stage">
            <div className="motion-collapse-demo">
              <Collapse defaultActiveKey={['1']}>
                <Collapse.Panel panelKey="1" header="展开：高度 0 → scrollHeight">
                  内容高度从 0 过渡到实际内容高度，箭头同步旋转 90°。
                </Collapse.Panel>
                <Collapse.Panel panelKey="2" header="收起：scrollHeight → 0">
                  收起时先固定当前高度，双帧后置 0，动画结束再隐藏内容。
                </Collapse.Panel>
              </Collapse>
            </div>
          </div>
          <MotionSpec rows={collapseSpecs} />
        </div>

        <h3>手势与位移</h3>
        <p>
          滑动操作与日期时间选择器都由手势直接驱动：拖动时关闭过渡或吸附，让内容严格跟手；
          松手后再用吸附动画回到目标位置，并保留一段符合速度的惯性。
        </p>
        <div className="motion-demo-card">
          <div className="motion-demo-head">
            <div>
              <h4>SwipeAction 吸附动效</h4>
              <p>在下方列表项上向左拖动，松手后自动吸附。</p>
            </div>
          </div>
          <div className="motion-demo-stage">
            <div className="motion-floating-panel">
              <MSwipeAction
                actions={[
                  { key: 'read', text: '标为已读' },
                  { key: 'delete', text: '删除', danger: true },
                ]}
              >
                <div className="motion-swipe-cell">
                  <strong>产品需求文档.pdf</strong>
                  <span>向左滑动显示操作按钮</span>
                </div>
              </MSwipeAction>
              <MSwipeAction threshold={0.6}>
                <div className="motion-swipe-cell">
                  <strong>会议纪要.docx</strong>
                  <span>threshold 为 0.6，需滑过更多距离</span>
                </div>
              </MSwipeAction>
            </div>
          </div>
          <MotionSpec rows={swipeSpecs} />
        </div>

        <div className="motion-demo-card">
          <div className="motion-demo-head">
            <div>
              <h4>MDateTimePicker 拖拽动效</h4>
              <p>在滚轮列上按住并拖动，松手后观察惯性吸附与透明度渐变。</p>
            </div>
          </div>
          <div className="motion-demo-stage">
            <div className="motion-floating-panel motion-floating-panel--picker">
              <MDateTimePicker inline defaultOpen showTime={false} />
            </div>
          </div>
          <MotionSpec rows={pickerSpecs} />
        </div>

        <h3>导航与引导</h3>
        <p>
          页签滑块通过测量页签宽度与位置后使用 transform 平移，避免触发布局动画；
          移动端内容轨道与滑块使用同一条曲线。新手引导的主动效是高亮框从一个目标
          平滑移动到下一个目标，提示卡只做轻量反馈，不承担主要动效。
        </p>
        <div className="motion-demo-grid">
          <div className="motion-demo-card">
            <div className="motion-demo-head">
              <div>
                <h4>Tabs 滑块动效</h4>
                <p>点击不同页签，观察滑块按目标页签宽度与位置平移。</p>
              </div>
            </div>
            <div className="motion-demo-stage">
              <Tabs defaultActiveKey="1">
                <Tabs.TabPane tabKey="1" title="概览">
                  概览内容
                </Tabs.TabPane>
                <Tabs.TabPane tabKey="2" title="详情">
                  详情内容
                </Tabs.TabPane>
                <Tabs.TabPane tabKey="3" title="设置">
                  设置内容
                </Tabs.TabPane>
              </Tabs>
            </div>
            <MotionSpec rows={tabsSpecs} />
          </div>
          <div className="motion-demo-card">
            <div className="motion-demo-head">
              <div>
                <h4>Intro 高亮框移动</h4>
                <p>点击“下一步”，观察同一个高亮框从目标 A 平滑移动到目标 B，再返回。</p>
              </div>
              <Button size="small" onClick={() => setIntroStep(step => step + 1)}>下一步</Button>
            </div>
            <div className="motion-demo-stage motion-demo-stage--intro">
              <div className="motion-intro-demo">
                <div className="motion-intro-demo-target">目标 A</div>
                <div className="motion-intro-demo-target">目标 B</div>
                <div
                  className="motion-intro-demo-highlight"
                  style={{ left: introIndex === 0 ? '0%' : '50%', marginLeft: introIndex === 0 ? 0 : 6 }}
                >
                  <div className="motion-intro-demo-tooltip">
                    第 {introIndex + 1} 步 / 共 2 步
                  </div>
                </div>
              </div>
            </div>
            <MotionSpec rows={introSpecs} />
          </div>
        </div>

        <h3>切换与反馈</h3>
        <p>
          内容切换与加载反馈强调连续性：轮播在不同效果间保持统一时长；加载指示器通过
          animation-delay 让圆点错峰渐隐，形成旋转拖尾。
        </p>
        <div className="motion-demo-grid">
          <div className="motion-demo-card">
            <div className="motion-demo-head">
              <div>
                <h4>Carousel 切换动效</h4>
                <p>切换效果，观察同一时长下的不同运动方式。</p>
              </div>
            </div>
            <div className="motion-effect-switch" role="group" aria-label="切换轮播动效">
              {(['slide', 'fade', 'stack'] as DemoTabsEffect[]).map(item => (
                <Button
                  key={item}
                  size="small"
                  type={effect === item ? 'primary' : 'default'}
                  onClick={() => setEffect(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
            <div className="motion-carousel">
              <Carousel effect={effect} autoplay={false}>
                {carouselSlides.map(slide => (
                  <div key={slide.title}>
                    <div
                      className="motion-carousel-slide"
                      style={{ background: slide.background }}
                    >
                      <strong>{slide.title}</strong>
                      <span>{slide.desc}</span>
                    </div>
                  </div>
                ))}
              </Carousel>
            </div>
          </div>
          <div className="motion-demo-card">
            <div className="motion-demo-head">
              <div>
                <h4>Loading 循环动效</h4>
                <p>圆点按 1.2s 周期错峰渐隐。</p>
              </div>
            </div>
            <div className="motion-demo-stage motion-demo-stage--loading">
              <Loading loading>
                <div className="motion-loading-surface">内容加载中</div>
              </Loading>
            </div>
          </div>
        </div>
        <MotionSpec rows={feedbackSpecs} />
      </div>
    </section>
  );
};

export default DesignMotionPage;
