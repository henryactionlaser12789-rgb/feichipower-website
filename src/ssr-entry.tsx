// 预渲染脚本的 SSR 入口：保证 React / Router / App 使用同一份模块实例
export { default as React } from 'react';
export { renderToString } from 'react-dom/server';
export { MemoryRouter } from 'react-router-dom';
export { AppRoutes } from './App';
