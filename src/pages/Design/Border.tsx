const DesignBorderPage = () => {
  const borderRadii = [
    { name: 'none', value: '0px' },
    { name: 'xs', value: '2px' },
    { name: 'sm', value: '4px' },
    { name: 'base', value: '5px' },
    { name: 'md', value: '6px' },
    { name: 'lg', value: '8px' },
    { name: 'xl', value: '10px' },
    { name: '2xl', value: '12px' },
    { name: '3xl', value: '16px' },
    { name: 'round', value: '20px' },
    { name: 'full', value: '9999px' },
  ];

  return (
    <section className="design-section">
      <h2>边框</h2>
      <div className="design-content">
        <p>
          边框规范定义了元素的圆角和边框样式，为界面增添层次感和现代感。
        </p>

        <h3>圆角</h3>
        <div className="border-radius-showcase">
          {borderRadii.map((r) => (
            <div key={r.name} className="border-item">
              <div
                className="border-box"
                style={{
                  borderRadius: r.value,
                  border: '1px solid #d9d9d9',
                  width: '80px',
                  height: '80px',
                  backgroundColor: '#fafafa',
                }}
              ></div>
              <div className="border-info">
                <span className="border-name">{r.name}</span>
                <code>{r.value}</code>
              </div>
            </div>
          ))}
        </div>

        <h3>边框宽度</h3>
        <div className="border-width-showcase">
          <div className="border-width-item">
            <div style={{ border: '1px solid #d9d9d9', padding: '16px', borderRadius: '4px' }}>1px</div>
          </div>
          <div className="border-width-item">
            <div style={{ border: '2px solid #d9d9d9', padding: '16px', borderRadius: '4px' }}>2px</div>
          </div>
          <div className="border-width-item">
            <div style={{ border: '3px solid #d9d9d9', padding: '16px', borderRadius: '4px' }}>3px</div>
          </div>
        </div>

        <h3>分割线规范</h3>
        <div className="design-table-wrap">
          <table className="design-table">
            <thead>
              <tr>
                <th>场景</th>
                <th>方式</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>表单字段之间</td>
                <td>1px 浅分割线</td>
                <td>使用 --zdy-border-color-split，视觉上弱于控件边框</td>
              </tr>
              <tr>
                <td>列表行之间</td>
                <td>1px 浅分割线</td>
                <td>使用底部边框，最后一行去除，避免与容器底边叠加</td>
              </tr>
              <tr>
                <td>表头与表体</td>
                <td>1px 常规边框</td>
                <td>使用 --zdy-border-color-strong，区分表头层级</td>
              </tr>
              <tr>
                <td>卡片之间</td>
                <td>留白或背景色分区</td>
                <td>间距 16px 以上时不再加边框，避免双重边界</td>
              </tr>
              <tr>
                <td>页面区块之间</td>
                <td>留白 32–48px 或背景色交替</td>
                <td>优先用留白分组，必要时整块使用不同的背景色</td>
              </tr>
              <tr>
                <td>选中与激活</td>
                <td>2px 主色侧边线或整圈边框</td>
                <td>强调程度高于常规边框，配合浅主色背景使用</td>
              </tr>
              <tr>
                <td>强调操作区</td>
                <td>1px 边框 + 浅色背景</td>
                <td>用于提示卡片、可拖拽区域，需与页面内容形成区分</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>使用原则</h3>
        <div className="design-card-grid">
          <div className="design-card">
            <h4>线表达结构</h4>
            <p>1px 线只用于表达结构边界与分隔关系，不作为装饰元素，避免页面被切得过碎。</p>
          </div>
          <div className="design-card">
            <h4>留白优先</h4>
            <p>能用间距或背景色分组的场景不加线。线与留白同时使用时，线的颜色需弱化一档。</p>
          </div>
          <div className="design-card">
            <h4>避免线条叠加</h4>
            <p>相邻元素只保留一条分割线，例如表格行统一用底部边框并去除最后一行的边框。</p>
          </div>
          <div className="design-card">
            <h4>深色模式适配</h4>
            <p>深色背景下的分割线使用 rgba(255, 255, 255, 0.08)，不要直接沿用浅色边框色。</p>
          </div>
        </div>

        <div className="design-note">
          阴影与边框不要同时强化同一元素：需要悬浮感时用阴影，需要明确的区域边界时用边框。
        </div>
      </div>
    </section>
  );
};

export default DesignBorderPage;
