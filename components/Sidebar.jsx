'use client';

import { usePathname } from 'next/navigation';

export default function Sidebar({ navigation }) {
  const pathname = (usePathname() || '/').replace(/\/$/, '') || '/';

  return (
    <nav className="sidebar" aria-label="Documentation">
      {navigation.map((section) => (
        <div className="sidebar-section" key={section.title}>
          <p className="sidebar-title">{section.title}</p>
          <ul>
            {section.items.map((item) => {
              const href = item.href.replace(/\/$/, '') || '/';
              const active = href === pathname;

              return (
                <li key={item.slug}>
                  <a href={item.href} className={active ? 'is-active' : undefined} aria-current={active ? 'page' : undefined}>
                    {item.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
