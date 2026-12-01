/**
 * W13 · 应用层：URL 与页面的映射表。
 *
 * 三件事都在这一层：
 *   1. BrowserRouter 提供路由运行环境 —— 它必须在所有 Link / NavLink / Routes 的外面；
 *   2. Routes 里三条规则：/ → 首页，/todos → 任务页，* → 兜底页
 *      （v6 按匹配程度挑选路由，与书写顺序无关；* 只在没有别的规则匹配时才生效）；
 *   3. 导航与页脚放在 Routes 外面：切页时它们不卸载，只有被匹配到的页面元素在换。
 *
 * 主题相关的 ThemeProvider 不在这里，它在 main.tsx 包住整个 App —— 所以换页不会把它重挂，
 * 主题才能跨页保持。
 */
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SiteNav from './components/SiteNav';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import TodoPage from './pages/TodoPage';

export default function App() {
  return (
    <BrowserRouter>
      <SiteNav />
      {/* v6 按匹配程度选择页面，与书写顺序无关；* 只兜底没被任何规则匹配到的路径 */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/todos" element={<TodoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <footer>
        <p>© 2026 王梓健 · 个人简历</p>
        <p>V4.0 RC · React Router 6 · 持续学习，认真记录每一次实践。</p>
      </footer>
    </BrowserRouter>
  );
}