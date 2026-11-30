import { useState } from 'react';
import { Button, Carousel, Collapse, Dialog, Loading } from '../../components/pc';
import MSwipeAction from '../../components/mobile/MSwipeAction/MSwipeAction';

type DemoTabsEffect = 'slide' | 'fade' | 'stack';

interface MotionSpecRow {
  name: string;
  effect: string;
  duration: string;
  easing: string;
}

const MotionSpec = ({ rows }: { rows: MotionSpecRow[] }) => (
  <div className="motion-table-wrap">
    <table className="motion-table">
      <thead>
        <tr>
          <th>组件</th>
          <th>动效</th>
          <th>时长</th>
          <th>缓动 / 曲线</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(row => (
          <tr key={row.name}>
            <td>{row.name}</td>
            <td>{row.effect}</td>
            <td>{row.duration}</td>
            <td><code>{row.easing}</code></td>
          </tr>
        ))}
      </tbody>
    </table>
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

const feedbackSpecs: MotionSpecRow[] = [
  { name: 'Carousel', effect: 'slide / fade 切换', duration: '0.5s', easing: 'ease' },
  { name: 'Carousel', effect: 'stack 3D 堆叠', duration: '0.5s', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
  { name: 'Loading', effect: '圆点错峰渐隐，形成旋转拖尾', duration: '1.2s', easing: 'linear infinite' },
  { name: 'Message / Toast', effect: '下拉淡入 / 缩放淡入淡出', duration: '0.24s / 0.18s', easing: 'ease' },
];

const carouselSlides = [
  { title: 'Slide', desc: '内容横向位移', background: 'linear-gradient(135deg, #1677ff, #36cfc9)' },
  { title: 'Fade', desc: '透明度渐变', background: 'linear-gradient(135deg, #722ed1, #eb2f96)' },
  { title: 'Stack', desc: '3D 层次堆叠', background: 'linear-gradient(135deg, #fa8c16, #faad14)' },
];

const DesignMotionPage = () => {
  const [dialogVisible, setDialogVisible] = useState(false);
  const [effect, setEffect] = useState<DemoTabsEffect>('slide');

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
              <p>点击按钮查看进场动画，关闭后再次打开可重复播放。</p>
            </div>
            <Button type="primary" onClick={() => setDialogVisible(true)}>打开弹框</Button>
          </div>
          <div className="motion-demo-stage motion-demo-stage--dialog">
            <div className="motion-dialog-preview">
              <div className="motion-dialog-preview-header">对话框标题</div>
              <div className="motion-dialog-preview-body">opacity 0 → 1，translateY(-20px) → 0</div>
            </div>
          </div>
          <MotionSpec rows={dialogSpecs} />
          <p className="motion-note">
            注意：PC Dialog 当前按 visible 直接挂载 / 卸载，遮罩上的 transition 不会播放退场；
            MDialog 使用 --closing 类名配合延迟卸载，提供完整的进出场动画。
          </p>
        </div>
        <Dialog
          title="动效演示"
          visible={dialogVisible}
          onClose={() => setDialogVisible(false)}
          footer={
            <>
              <Button onClick={() => setDialogVisible(false)}>取消</Button>
              <Button type="primary" onClick={() => setDialogVisible(false)}>确认</Button>
            </>
          }
        >
          弹框以 0.3s ease 淡入并向下位移 20px，建立清晰的层级关系。
        </Dialog>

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
            <Collapse defaultActiveKey={['1']}>
              <Collapse.Panel panelKey="1" header="展开：高度 0 → scrollHeight">
                内容高度从 0 过渡到实际内容高度，箭头同步旋转 90°。
              </Collapse.Panel>
              <Collapse.Panel panelKey="2" header="收起：scrollHeight → 0">
                收起时先固定当前高度，双帧后置 0，动画结束再隐藏内容。
              </Collapse.Panel>
            </Collapse>
          </div>
          <MotionSpec rows={collapseSpecs} />
        </div>

        <h3>手势与位移</h3>
        <p>
          滑动操作是组件库中唯一由手势直接驱动的动效：拖动时禁用 transition，让内容严格跟手；
          松手后再用吸附动画回到展开或收起位置。
        </p>
        <div className="motion-demo-card">
          <div className="motion-demo-head">
            <div>
              <h4>SwipeAction 吸附动效</h4>
              <p>在下方列表项上向左拖动，松手后自动吸附。</p>
            </div>
          </div>
          <div className="motion-demo-stage">
            <div className="motion-phone">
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
