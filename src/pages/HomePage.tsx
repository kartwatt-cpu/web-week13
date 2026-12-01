/**
 * W13 · 页面层：首页（/）。
 *
 * 内容还是 W5 那份个人简历，只是从 index.html 搬进了 React：
 * 原来写死在 HTML 里的东西现在由组件渲染，于是它才能和 /todos、404 一起被路由管理。
 * 首页只做两件事：说清 V4.0 RC 这周改了什么，给一个进任务页的入口（用 <Link>，不用 <a>）。
 */
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';

export default function HomePage() {
  return (
    <>
      <header className="profile">
        <img className="portrait" src="/头像.jpg" alt="个人头像：黑白动漫人物" width={160} height={160} />
        <div className="profile-copy">
          <p className="eyebrow">计算机专业 · 本科在读</p>
          <h1>王梓健</h1>
          <p className="student-info">学号：2024150200 · Web编程第13周</p>
          <p className="intro">
            我是计算机专业大三学生，系统学习过计算机专业核心课程，具备编程基础。关注自然语言处理与机器学习，也在学习如何用清晰的网页呈现项目和个人经历。
          </p>
          <ul className="tag-list" aria-label="关注方向">
            <li>自然语言处理</li>
            <li>机器学习</li>
            <li>Web 开发</li>
          </ul>
        </div>
      </header>

      <main className="resume-layout">
        <div className="resume-content">
          <section>
            <div className="section-heading">
              <div>
                <h2>V4.0 RC · 多页面升级</h2>
                <p>从「一个页面里的组件」到「由 URL 决定显示哪一页」</p>
              </div>
              <ThemeToggle />
            </div>
            <div className="route-cards">
              <article className="route-card">
                <p className="item-number">ROUTE /</p>
                <h3>首页</h3>
                <p>你正在看的这一页：简历内容 + 本周升级说明，用 <code>Link</code> 进入任务页。</p>
              </article>
              <article className="route-card">
                <p className="item-number">ROUTE /todos</p>
                <h3>任务管理</h3>
                <p>W12 的 Todo 整块搬到 <code>pages/TodoPage.tsx</code>，状态与持久化一行没改。</p>
                <Link className="route-card-link" to="/todos">
                  进入任务页 <span>→</span>
                </Link>
              </article>
              <article className="route-card">
                <p className="item-number">ROUTE *</p>
                <h3>兜底页</h3>
                <p>任何没有匹配到的路径都由 <code>path="*"</code> 接住，显示 404 而不是空白。</p>
              </article>
            </div>
          </section>

          <section>
            <div className="section-heading">
              <h2>专业技能</h2>
              <p>从基础编程到应用实践</p>
            </div>
            <ul className="skill-list">
              <li>
                <span className="item-number">01 / 编程基础</span>
                <h3>Python 开发</h3>
                <p>熟悉 Python 语法与常用数据结构，能够编写数据处理脚本，完成课程任务的代码实现。</p>
                <ul className="tag-list">
                  <li>Python</li>
                  <li>数据处理</li>
                </ul>
              </li>
              <li>
                <span className="item-number">02 / 前端基础</span>
                <h3>HTML 与 CSS</h3>
                <p>使用语义化 HTML 组织内容，用 CSS 控制排版、颜色与响应式布局，关注不同屏幕上的可读性。</p>
                <ul className="tag-list">
                  <li>语义化</li>
                  <li>响应式</li>
                </ul>
              </li>
              <li>
                <span className="item-number">03 / 当前练习</span>
                <h3>React 路由与应用工程</h3>
                <p>
                  用 React Router 把单页 Todo 拆成三个路由页面，站内导航改用 Link / NavLink；并用 tsc --noEmit、vite build 与 vite
                  preview 三道检查验证交付物。
                </p>
                <ul className="tag-list">
                  <li>React Router</li>
                  <li>NavLink</li>
                  <li>Vite build</li>
                  <li>Vitest</li>
                </ul>
              </li>
            </ul>
          </section>
        </div>

        <aside className="resume-sidebar" aria-label="工程状态与学习计划">
          <section className="sidebar-section">
            <p className="eyebrow">ENGINEERING</p>
            <h2>工程化状态</h2>
            <dl className="facts">
              <div>
                <dt>构建工具</dt>
                <dd>Vite 5 + @vitejs/plugin-react</dd>
              </div>
              <div>
                <dt>类型检查</dt>
                <dd>tsc --noEmit（strict）</dd>
              </div>
              <div>
                <dt>页面组织</dt>
                <dd>React Router 6 · 三个路由</dd>
              </div>
              <div>
                <dt>状态管理</dt>
                <dd>useState + Context（主题）</dd>
              </div>
              <div>
                <dt>持久化</dt>
                <dd>惰性初始化 + 单 Effect 写入</dd>
              </div>
            </dl>
            <p className="env-note">
              当前环境：<code className="env-mode">production</code>
            </p>
          </section>

          <section className="sidebar-section">
            <h2>这周学到的三件事</h2>
            <ol className="plan-list">
              <li>
                <h3>URL 也是一种状态</h3>
                <p>页面由路径决定，刷新与前进后退都按 URL 走，不靠组件里藏的标记。</p>
              </li>
              <li>
                <h3>卸载不等于丢数据</h3>
                <p>路由切换会卸载 TodoPage，列表靠 localStorage 重新读回来；主题靠 Provider 不重挂。</p>
              </li>
              <li>
                <h3>三道检查各管一段</h3>
                <p>tsc 查类型、build 出产物、preview 验产物，任何一道都不能互相替代。</p>
              </li>
            </ol>
          </section>

          <section className="sidebar-section">
            <h2>个人主页</h2>
            <p>课程代码与学习实践持续整理在 GitHub。</p>
            <a href="https://github.com/kartwatt-cpu" target="_blank" rel="noopener noreferrer">
              kartwatt-cpu ↗（新窗口）
            </a>
          </section>
        </aside>
      </main>
    </>
  );
}