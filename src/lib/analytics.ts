/**
 * GA4 轻量接入层。
 *
 * - 测量 ID 来自构建期环境变量 VITE_GA4_ID（Vercel Project → Environment Variables 配置后重新部署即可）。
 *   未配置时所有函数都是空操作，页面不加载任何第三方脚本。
 * - gtag 加载器本身写在 index.html 里（构建期由 Vite 替换 %VITE_GA4_ID%），
 *   因此 191 个预渲染页面无需额外改动就能带上统计代码。
 * - 事件通过事件委托统一捕获 WhatsApp / 邮件 / 电话点击，无需逐个改锚点。
 */

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
    __FEICHI_GA4_ID__?: string;
    __FEICHI_GA4_READY__?: boolean;
  }
}

/** 当前页面实际生效的 GA4 测量 ID；未配置时为空字符串。 */
export function ga4Id(): string {
  if (typeof window === 'undefined') return '';
  const id = window.__FEICHI_GA4_ID__;
  return typeof id === 'string' && /^G-[A-Z0-9]{4,}$/i.test(id) ? id : '';
}

export function analyticsEnabled(): boolean {
  return ga4Id() !== '' && typeof window.gtag === 'function';
}

/** 发送自定义事件；未启用统计时静默返回。 */
export function track(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (!ga4Id()) return;
  try {
    window.gtag('event', event, params);
  } catch {
    /* 统计失败绝不应当打断页面 */
  }
}

function classifyHref(href: string): { event: string; channel: string } | null {
  if (!href) return null;
  if (href.startsWith('https://wa.me/') || href.startsWith('https://api.whatsapp.com/')) {
    return { event: 'contact_whatsapp', channel: 'whatsapp' };
  }
  if (href.startsWith('mailto:')) return { event: 'contact_email', channel: 'email' };
  if (href.startsWith('tel:')) return { event: 'contact_phone', channel: 'phone' };
  return null;
}

let listenersAttached = false;

/**
 * 挂载全局联系按钮点击统计（WhatsApp / 邮件 / 电话）。
 * 幂等，多次调用只会注册一次。
 */
export function initAnalytics(): void {
  if (typeof window === 'undefined' || listenersAttached) return;
  listenersAttached = true;

  document.addEventListener(
    'click',
    (evt) => {
      if (!analyticsEnabled()) return;
      const target = evt.target as Element | null;
      const anchor = target && typeof target.closest === 'function' ? (target.closest('a[href]') as HTMLAnchorElement | null) : null;
      if (!anchor) return;
      const kind = classifyHref(anchor.getAttribute('href') || '');
      if (!kind) return;
      track(kind.event, {
        channel: kind.channel,
        link_url: anchor.href,
        page_path: window.location.pathname,
      });
    },
    true,
  );
}

/** 记录表单提交结果：outcome = 'success' | 'error'，channel = 'auto' | 'email_fallback' | 'whatsapp_fallback' */
export function trackRfqResult(outcome: 'success' | 'error', params: Record<string, unknown> = {}): void {
  if (outcome === 'success') {
    track('generate_lead', { form: 'rfq_gateway', ...params });
  } else {
    track('rfq_delivery_failed', { form: 'rfq_gateway', ...params });
  }
}

let lastTrackedPath: string | null = null;

/** SPA 路由切换时补发 page_view；首次加载由 gtag config 自动上报，这里跳过。 */
export function trackRouteChange(pathname: string, title?: string): void {
  if (typeof window === 'undefined') return;
  if (lastTrackedPath === null) {
    lastTrackedPath = pathname;
    return;
  }
  if (pathname === lastTrackedPath) return;
  lastTrackedPath = pathname;
  track('page_view', {
    page_path: pathname,
    page_location: window.location.href,
    page_title: title || document.title,
  });
}
