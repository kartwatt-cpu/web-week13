/**
 * W13 · 布局层：站内导航。
 *
 * 两个入口都用 NavLink：
 *   - to="/"      需要 end，否则它在 /todos 上也会被判成“当前页”（前缀匹配）；
 *   - to="/todos" 默认就是前缀匹配，不加 end 也能在 /todos 高亮。
 * NavLink 的 className 回调把 isActive 转成 is-active，当前页靠 aria-current + 类名双重表达，
 * 不额外存一份“当前在哪个页面”的 State —— 当前页由 URL 决定。
 */
import { NavLink } from 'react-router-dom';

export default function SiteNav() {
  return (
    <nav className="app-nav" aria-label="站内导航">
      <p className="app-nav-brand">
        王梓健 · <span>Web编程 W13</span>
      </p>
      <ul className="app-nav-list">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'app-nav-link is-active' : 'app-nav-link')}
          >
            首页
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/todos"
            className={({ isActive }) => (isActive ? 'app-nav-link is-active' : 'app-nav-link')}
          >
            任务管理
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}