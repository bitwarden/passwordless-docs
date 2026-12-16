import { viteBundler } from '@vuepress/bundler-vite';
import { defaultTheme } from '@vuepress/theme-default';
import { docsearchPlugin } from '@vuepress/plugin-docsearch';
import { registerComponentsPlugin } from '@vuepress/plugin-register-components';
import * as path from 'path';

const { description } = require('../../package');

export default {
  title: 'Passwordless.dev Documentation',
  base: '/',
  description: description,
  bundler: viteBundler(),
  head: [
    ['link', { rel: 'icon', href: '/icon.svg' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
    ['meta', { name: 'algolia-site-verification', content: 'EF9A7A964AB9DB3E' }],
    [
      'script',
      { 'src': 'https://plausible.io/js/script.js', 'data-domain': 'docs.passwordless.dev' }
    ],
    [
      'style',
      {},
      `#eol-banner {
        position: fixed; top: 0; left: 0; right: 0; z-index: 30;
        padding: 0.75rem 1rem; text-align: center; font-size: 0.95rem;
        background: #b42318; color: #ffffff; border-bottom: 1px solid #912018;
      }
      #eol-banner a { color: inherit; font-weight: 600; text-decoration: underline; }
      html body { padding-top: var(--eol-h, 0px); }
      .vp-theme-container .vp-navbar { top: var(--eol-h, 0px); }
      .vp-theme-container .vp-sidebar { top: calc(var(--navbar-height) + var(--eol-h, 0px)); }
      html body .vp-theme-container .vp-page :is(h1, h2, h3, h4, h5, h6) {
        margin-top: calc(0.5rem - var(--navbar-height) - var(--eol-h, 0px));
        padding-top: calc(1rem + var(--navbar-height) + var(--eol-h, 0px));
      }`
    ],
    [
      'script',
      {},
      `(function () {
        function setHeight() {
          var b = document.getElementById('eol-banner');
          if (b) document.documentElement.style.setProperty('--eol-h', b.offsetHeight + 'px');
        }
        function addBanner() {
          if (document.getElementById('eol-banner')) return;
          var b = document.createElement('div');
          b.id = 'eol-banner';
          b.setAttribute('role', 'note');
          b.innerHTML = '<b>End-of-life notice:</b> On January 28, 2027, Bitwarden will end support for Passwordless.dev. The hosted service and API will be disabled and repositories will stop receiving security updates. <a href="/guide/eol.html">Learn more.</a>';
          document.body.prepend(b);
          setHeight();
          window.addEventListener('resize', setHeight);
        }
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', addBanner);
        } else {
          addBanner();
        }
      })();`
    ]
  ],

  theme: defaultTheme({
    colorMode: 'light',
    colorModeSwitch: false,
    contributors: false,
    docsBranch: 'main',
    docsDir: 'src',
    docsRepo: 'passwordless/docs',
    editLink: true,
    editLinkText: 'Edit this page on GitHub',
    lastUpdated: true,
    navbar: [
      {
        text: 'Login',
        link: 'https://admin.passwordless.dev/'
      }
    ],
    repo: '',
    sidebar: [
      {
        text: 'EOL Notice',
        link: '/guide/eol'
      },
      {
        text: 'Home',
        link: '/guide/',
        children: [
          {
            link: '/guide/releasenotes',
            text: 'Release Notes'
          },
          {
            link: '/guide/get-started',
            text: 'Get Started'
          },
          {
            link: '/guide/api',
            text: 'API'
          },
          {
            link: '/guide/api-documentation',
            text: 'Open API'
          },
          {
            collapsible: true,
            link: '/guide/backend/',
            text: 'Backend',
            children: [
              {
                link: '/guide/backend/dotnet',
                text: '.NET'
              },
              {
                link: '/guide/backend/java',
                text: 'Java'
              },
              {
                link: '/guide/backend/nodejs',
                text: 'Node.js'
              },
              {
                link: '/guide/backend/php',
                text: 'PHP'
              },
              {
                link: '/guide/backend/python2',
                text: 'Python 2'
              },
              {
                link: '/guide/backend/python3',
                text: 'Python 3'
              },
              {
                link: '/guide/backend/create-a-sdk',
                text: 'Create a SDK'
              }
            ]
          },
          {
            collapsible: true,
            link: '/guide/frontend/',
            text: 'Frontend',
            children: [
              {
                link: '/guide/frontend/javascript',
                text: 'JavaScript Client'
              },
              {
                link: '/guide/frontend/android',
                text: 'Android'
              },
              {
                link: '/guide/frontend/ios',
                text: 'iOS'
              },
              {
                link: '/guide/frontend/aspnet',
                text: 'ASP.NET'
              },
              {
                link: '/guide/frontend/react',
                text: 'React'
              }
            ]
          },
          {
            collapsible: true,
            link: '/guide/self-hosting',
            text: 'Self-hosting',
            children: [
              {
                link: '/guide/self-hosting/configuration',
                text: 'Configuration'
              },
              {
                link: '/guide/self-hosting/running-locally',
                text: 'Running Locally'
              },
              {
                link: '/guide/self-hosting/health-checks',
                text: 'Health-checks'
              },
              {
                link: '/guide/self-hosting/advanced',
                text: 'Advanced'
              }
            ]
          },
          {
            link: '/guide/errors',
            text: 'Errors'
          },
          {
            collapsible: true,
            link: '/guide/admin-console',
            text: 'Admin Console',
            children: [
              {
                link: '/guide/admin-console/applications',
                text: 'Applications'
              },
              {
                link: '/guide/admin-console/billing',
                text: 'Billing'
              },
              {
                link: '/guide/admin-console/admins',
                text: 'Admins'
              }
            ]
          },
          {
            link: '/guide/concepts',
            text: 'Concepts'
          }
        ]
      }
    ]
  }),

  plugins: [
    docsearchPlugin({
      appId: 'H4XQ4LY5NY',
      apiKey: '8d5802f08d00cda8d5847673be9c43ad',
      indexName: 'passwordless',
      searchParameters: {
        facetFilters: []
      }
    }),
    registerComponentsPlugin({
      componentsDir: path.resolve(__dirname, './components')
    })
  ]
};
