window.__ModuleLoader__.load({
  id: 'dsh-hlup-systems',

  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NAMESPACE = 'hlup-systems';
    const PANEL_ID = 'hlup-systems';

    // Brand icon supplied by the user. Embedded so the client module is self-contained.
    const BRAND_ICON = 'data:image/png;base64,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';

    const zh = {
      'nav.label': '海量优品云仓系统',
      'eyebrow': 'HLUP · 系统入口',
      'title': '海量优品云仓系统',
      'subtitle': '共享仓与商家中心，一键直达。',
      'intro': '点击系统卡片，会在新标签页打开对应官网。',
      'count': '2 个系统入口',
      'section.label': '海量优品在线系统',
      'warehouse.eyebrow': '共享仓 · 仓库端',
      'warehouse.title': '共享仓管理系统',
      'warehouse.desc': '社区团购云仓数字化管理系统。多仓协同、库存共享与调拨管理，让仓、货、单在一张网里流动起来。',
      'warehouse.tag1': '多仓协同',
      'warehouse.tag2': '库存共享',
      'warehouse.tag3': '调拨管理',
      'warehouse.cta': '打开共享仓系统',
      'warehouse.aria': '打开共享仓管理系统 sw.hlup.cn（在新标签页中打开）',
      'merchant.eyebrow': '共享仓 · 商家 / 供应商端',
      'merchant.title': '商家中心',
      'merchant.desc': '共享仓的商家（供应商）专属管理平台。查库存、做销售、看账单，在一个入口处理日常经营。',
      'merchant.tag1': '库存查询',
      'merchant.tag2': '销售管理',
      'merchant.tag3': '账单查询',
      'merchant.cta': '打开商家中心',
      'merchant.aria': '打开商家中心 mer.hlup.cn（在新标签页中打开）',
      'note.label': '关于登录与数据',
      'note.title': '登录在官网完成',
      'note.body': '两个系统都在各自的官网独立运行。账号登录与业务操作在该网站内完成；本插件只提供入口，不保存账号，也不读取业务数据。',
      'foot': '海量优品云仓系统 · 共享仓与商家入口',
    };

    const en = {
      'nav.label': 'HLUP Cloud Warehouse',
      'eyebrow': 'HLUP · SYSTEM LAUNCHER',
      'title': 'Hailiang Youpin Cloud Warehouse',
      'subtitle': 'Your gateway to the Shared Warehouse and Merchant Center.',
      'intro': 'Choose a system card and its official website opens in a new tab.',
      'count': '2 system entries',
      'section.label': 'Online HLUP systems',
      'warehouse.eyebrow': 'SHARED WAREHOUSE · WAREHOUSE',
      'warehouse.title': 'Shared Warehouse system',
      'warehouse.desc': 'A cloud-warehouse platform for community group buying. Coordinate multiple warehouses, share inventory, and manage stock transfers in one place.',
      'warehouse.tag1': 'Multi-warehouse',
      'warehouse.tag2': 'Inventory sharing',
      'warehouse.tag3': 'Stock transfers',
      'warehouse.cta': 'Open Shared Warehouse',
      'warehouse.aria': 'Open the Shared Warehouse system at sw.hlup.cn (opens in a new tab)',
      'merchant.eyebrow': 'SHARED WAREHOUSE · MERCHANT / SUPPLIER',
      'merchant.title': 'Merchant Center',
      'merchant.desc': 'The merchant (supplier) portal for the Shared Warehouse. Check stock, manage sales, review bills, and handle everyday operations in one place.',
      'merchant.tag1': 'Inventory lookup',
      'merchant.tag2': 'Sales management',
      'merchant.tag3': 'Bill lookup',
      'merchant.cta': 'Open Merchant Center',
      'merchant.aria': 'Open the Merchant Center at mer.hlup.cn (opens in a new tab)',
      'note.label': 'Sign-in and data',
      'note.title': 'Sign in on the official website',
      'note.body': 'Both systems run independently on their own websites. Sign-in and business operations happen there. This plugin only provides the links; it does not store accounts or read business data.',
      'foot': 'HLUP Cloud Warehouse · Shared Warehouse & Merchant Center launcher',
    };

    const SYSTEMS = [
      {
        id: 'warehouse',
        glyph: 'warehouse',
        index: '01',
        host: 'sw.hlup.cn',
        href: 'https://sw.hlup.cn/',
      },
      {
        id: 'merchant',
        glyph: 'merchant',
        index: '02',
        host: 'mer.hlup.cn',
        href: 'https://mer.hlup.cn/',
      },
    ];

    const STYLES = `
      .dhl-root {
        --dhl-accent-soft: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
        display: flex;
        flex-direction: column;
        align-items: center;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        min-height: 0;
        overflow: hidden;
        padding: 0 clamp(20px, 4vw, 48px);
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        font-size: 14px;
        line-height: 1.5;
        -webkit-font-smoothing: antialiased;
      }

      .dhl-root *,
      .dhl-root *::before,
      .dhl-root *::after {
        box-sizing: border-box;
      }

      .dhl-column {
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 900px;
        height: 100%;
        min-height: 0;
        margin: 0 auto;
      }

      .dhl-header {
        flex: none;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 14px 20px;
        padding-top: 28px;
      }

      html[data-platform='darwin'] .dhl-header {
        padding-top: calc(28px + var(--dsh-frame-top-clearance, 0px));
      }

      .dhl-heading {
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 0;
      }

      .dhl-mark {
        flex: none;
        width: 46px;
        height: 46px;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 0 0 1px color-mix(in srgb, var(--dsw-alias-border-l1) 80%, transparent);
      }

      .dhl-mark img {
        display: block;
        width: 100%;
        height: 100%;
      }

      .dhl-headingText {
        min-width: 0;
      }

      .dhl-eyebrow {
        margin: 0 0 3px;
        color: var(--dsw-alias-label-secondary);
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.08em;
        line-height: 1.4;
        text-transform: uppercase;
      }

      .dhl-title {
        margin: 0;
        color: var(--dsw-alias-label-primary);
        font-size: 28px;
        font-weight: 600;
        line-height: 1.2;
        letter-spacing: -0.02em;
        text-wrap: balance;
      }

      .dhl-count {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        max-width: 100%;
        min-height: 32px;
        padding: 5px 13px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-secondary);
        font-size: 12.5px;
        line-height: 1.4;
        white-space: nowrap;
      }

      .dhl-countDot {
        flex: none;
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: var(--dsw-alias-brand-primary);
      }

      .dhl-scroll {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 20px 0 44px;
        overflow-x: hidden;
        overflow-y: auto;
        overscroll-behavior: contain;
      }

      .dhl-subtitle {
        margin: 0;
        color: var(--dsw-alias-label-primary);
        font-size: 20px;
        font-weight: 600;
        line-height: 1.4;
        letter-spacing: -0.01em;
      }

      .dhl-intro {
        margin: -8px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 13.5px;
        line-height: 1.6;
      }

      .dhl-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
        gap: 16px;
        margin-top: 2px;
      }

      .dhl-card {
        display: flex;
        flex-direction: column;
        min-width: 0;
        padding: 24px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 20px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
        text-decoration: none;
        transition: border-color 160ms ease, background-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
      }

      .dhl-card:link,
      .dhl-card:visited {
        color: var(--dsw-alias-label-primary);
        text-decoration: none;
      }

      .dhl-card:hover {
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 48%, var(--dsw-alias-border-l1));
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 4%, var(--dsw-alias-bg-layer-1));
        box-shadow: 0 8px 24px color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
        text-decoration: none;
      }

      .dhl-card:active {
        transform: translateY(1px);
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 56%, var(--dsw-alias-border-l1));
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-layer-1));
      }

      .dhl-card:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: -3px;
      }

      .dhl-cardTop {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 18px;
      }

      .dhl-glyph {
        display: grid;
        place-items: center;
        width: 46px;
        height: 46px;
        border-radius: 14px;
        background: var(--dhl-accent-soft);
        color: var(--dsw-alias-brand-primary);
      }

      .dhl-index {
        padding-top: 4px;
        color: var(--dsw-alias-label-secondary);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 11.5px;
        line-height: 1;
        letter-spacing: 0.12em;
      }

      .dhl-cardEyebrow {
        margin: 0 0 5px;
        color: var(--dsw-alias-label-secondary);
        font-size: 11px;
        font-weight: 600;
        line-height: 1.4;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .dhl-cardTitle {
        margin: 0 0 9px;
        color: var(--dsw-alias-label-primary);
        font-size: 24px;
        font-weight: 600;
        line-height: 1.25;
        letter-spacing: -0.01em;
        text-wrap: balance;
      }

      .dhl-cardDesc {
        flex: 1 1 auto;
        margin: 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 14px;
        line-height: 1.65;
      }

      .dhl-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 16px;
      }

      .dhl-tag {
        display: inline-flex;
        align-items: center;
        min-height: 25px;
        padding: 2px 10px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 1.4;
      }

      .dhl-cardFoot {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px 14px;
        margin-top: 22px;
        padding-top: 14px;
        border-top: 1px solid var(--dsw-alias-border-l1);
      }

      .dhl-host {
        color: var(--dsw-alias-label-secondary);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 12.5px;
        line-height: 1.4;
      }

      .dhl-cta {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        color: var(--dsw-alias-brand-primary);
        font-size: 13.5px;
        font-weight: 600;
        line-height: 1.4;
      }

      .dhl-cta svg {
        flex: none;
        transition: transform 160ms ease;
      }

      .dhl-card:hover .dhl-cta svg {
        transform: translate(1px, -1px);
      }

      .dhl-note {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        margin-top: 4px;
        padding: 14px 16px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 14px;
        background: var(--dsw-alias-bg-layer-2);
      }

      .dhl-noteGlyph {
        flex: none;
        display: inline-grid;
        place-items: center;
        margin-top: 1px;
        color: var(--dsw-alias-label-secondary);
      }

      .dhl-noteText {
        min-width: 0;
      }

      .dhl-noteTitle {
        margin: 0 0 3px;
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        font-weight: 600;
        line-height: 1.5;
      }

      .dhl-noteBody {
        margin: 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12.5px;
        line-height: 1.65;
      }

      .dhl-foot {
        margin: 2px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 1.5;
      }

      @media (max-width: 480px) {
        .dhl-header {
          padding-top: 20px;
        }

        .dhl-title {
          font-size: 25px;
        }

        .dhl-subtitle {
          font-size: 18px;
        }

        .dhl-card {
          padding: 20px;
          border-radius: 18px;
        }

        .dhl-cardTitle {
          font-size: 22px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .dhl-card,
        .dhl-cta svg {
          transition: none;
        }

        .dhl-card:hover,
        .dhl-card:active {
          transform: none;
        }

        .dhl-card:hover .dhl-cta svg {
          transform: none;
        }
      }
    `;

    function BrandIcon({ size = 26 }) {
      return h('img', {
        src: BRAND_ICON,
        width: size,
        height: size,
        alt: '',
        draggable: false,
        style: { display: 'block', flex: 'none', borderRadius: Math.round(size * 0.26) + 'px' },
      });
    }

    function PanelIcon({ size = 18 }) {
      return h(BrandIcon, { size });
    }

    function Glyph({ name }) {
      const common = {
        viewBox: '0 0 24 24',
        width: 24,
        height: 24,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
      };

      if (name === 'warehouse') {
        return h(
          'svg',
          common,
          h('path', { key: 'roof', d: 'M3.5 9.5 12 4.7l8.5 4.8' }),
          h('path', { key: 'walls', d: 'M5.3 10.2v9.3h13.4v-9.3' }),
          h('path', { key: 'door', d: 'M8 19.5v-5.2h8v5.2' }),
          h('path', { key: 'shelf', d: 'M8 16.6h8' }),
        );
      }

      return h(
        'svg',
        common,
        h('path', { key: 'awning', d: 'M3.8 9.8 5.2 4.6h13.6l1.4 5.2' }),
        h('path', {
          key: 'scallops',
          d: 'M3.8 9.8c0 1.4 1.05 2.2 2.05 2.2s2.05-.8 2.05-2.2c0 1.4 1.05 2.2 2.05 2.2s2.05-.8 2.05-2.2c0 1.4 1.05 2.2 2.05 2.2s2.05-.8 2.05-2.2c0 1.4 1.05 2.2 2.05 2.2s2.05-.8 2.05-2.2',
        }),
        h('path', { key: 'walls', d: 'M5.1 11.5v7.9h13.8v-7.9' }),
        h('path', { key: 'door', d: 'M9.3 19.4v-4.7h5.4v4.7' }),
      );
    }

    function ArrowUpRight({ size = 16 }) {
      return h(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: size,
          height: size,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          focusable: 'false',
        },
        h('path', { d: 'M5.5 14.5 14.5 5.5' }),
        h('path', { d: 'M7.5 5.5h7v7' }),
      );
    }

    function InfoGlyph() {
      return h(
        'svg',
        {
          viewBox: '0 0 24 24',
          width: 18,
          height: 18,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          'aria-hidden': true,
          focusable: 'false',
        },
        h('circle', { cx: 12, cy: 12, r: 9 }),
        h('path', { d: 'M12 11v5' }),
        h('path', { d: 'M12 7.6h.01' }),
      );
    }

    function SystemCard({ system, t }) {
      const id = system.id;
      return h(
        'a',
        {
          className: 'dhl-card',
          href: system.href,
          target: '_blank',
          rel: 'noopener noreferrer',
          'aria-label': t(id + '.aria'),
          'data-system': id,
        },
        h(
          'div',
          { className: 'dhl-cardTop' },
          h('span', { className: 'dhl-glyph', 'aria-hidden': true }, h(Glyph, { name: system.glyph })),
          h('span', { className: 'dhl-index', 'aria-hidden': true }, system.index),
        ),
        h('p', { className: 'dhl-cardEyebrow' }, t(id + '.eyebrow')),
        h('h2', { className: 'dhl-cardTitle' }, t(id + '.title')),
        h('p', { className: 'dhl-cardDesc' }, t(id + '.desc')),
        h(
          'div',
          { className: 'dhl-tags' },
          h('span', { className: 'dhl-tag' }, t(id + '.tag1')),
          h('span', { className: 'dhl-tag' }, t(id + '.tag2')),
          h('span', { className: 'dhl-tag' }, t(id + '.tag3')),
        ),
        h(
          'div',
          { className: 'dhl-cardFoot' },
          h('span', { className: 'dhl-host' }, system.host),
          h('span', { className: 'dhl-cta' }, t(id + '.cta'), h(ArrowUpRight, { size: 16 })),
        ),
      );
    }

    function SystemsPanel({ t }) {
      return h(
        'div',
        { className: 'dhl-root', 'data-plugin': 'hlup-systems' },
        h('style', null, STYLES),
        h(
          'div',
          { className: 'dhl-column' },
          h(
            'header',
            { className: 'dhl-header' },
            h(
              'div',
              { className: 'dhl-heading' },
              h('span', { className: 'dhl-mark', 'aria-hidden': true }, h(BrandIcon, { size: 46 })),
              h(
                'div',
                { className: 'dhl-headingText' },
                h('p', { className: 'dhl-eyebrow' }, t('eyebrow')),
                h('h1', { className: 'dhl-title' }, t('title')),
              ),
            ),
            h(
              'span',
              { className: 'dhl-count' },
              h('span', { className: 'dhl-countDot', 'aria-hidden': true }),
              t('count'),
            ),
          ),
          h(
            'div',
            { className: 'dhl-scroll' },
            h('p', { className: 'dhl-subtitle' }, t('subtitle')),
            h('p', { className: 'dhl-intro' }, t('intro')),
            h(
              'section',
              { className: 'dhl-grid', 'aria-label': t('section.label') },
              SYSTEMS.map((system) => h(SystemCard, { key: system.id, system, t })),
            ),
            h(
              'aside',
              { className: 'dhl-note', 'aria-label': t('note.label') },
              h('span', { className: 'dhl-noteGlyph', 'aria-hidden': true }, h(InfoGlyph)),
              h(
                'div',
                { className: 'dhl-noteText' },
                h('p', { className: 'dhl-noteTitle' }, t('note.title')),
                h('p', { className: 'dhl-noteBody' }, t('note.body')),
              ),
            ),
            h('p', { className: 'dhl-foot' }, t('foot')),
          ),
        ),
      );
    }

    return {
      inject: ['slots', 'locale'],

      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NAMESPACE, 'zh', zh));
        ctx.effect(() => ctx.locale.register(NAMESPACE, 'en', en));

        const translate = ctx.locale.bind(NAMESPACE);

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 32,
          label: () => translate('nav.label'),
          locale: NAMESPACE,
        }, PanelIcon));

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NAMESPACE,
        }, SystemsPanel));
      },
    };
  },
});
