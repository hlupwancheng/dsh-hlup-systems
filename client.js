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
