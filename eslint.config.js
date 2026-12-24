// Aturan di sini adalah penegak AGENTS.md dan DESIGN.md. Jangan dilonggarkan; perbaiki kodenya.
import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const OTHER_UI = {
  group: [
    '@mui/*', 'antd', 'antd/*', '@ant-design/*', '@chakra-ui/*', '@mantine/*', '@radix-ui/*',
    '@headlessui/*', '@heroui/*', '@nextui-org/*', 'react-bootstrap', 'bootstrap', 'bootstrap/*',
    'tailwindcss', 'tailwindcss/*', 'styled-components', '@emotion/*', 'class-variance-authority',
    '**/components/ui/*',
  ],
  message: 'UI hanya boleh memakai @astryxdesign/* (lihat DESIGN.md).',
};
const CHARTS = {group: ['recharts'], message: 'recharts hanya boleh dipakai di presentation/components/charts.'};
const CSS = {group: ['*.css'], message: 'Import CSS hanya di src/main.tsx.'};

const layer = (name) => [`@/${name}`, `@/${name}/**`, `**/${name}/**`];
const restrict = (folder, forbiddenLayers, extra = []) => ({
  files: [`src/${folder}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': ['error', {
      patterns: [
        OTHER_UI,
        CSS,
        ...(forbiddenLayers.length
          ? [{group: forbiddenLayers.flatMap(layer), message: `Melanggar dependency rule: ${folder} tidak boleh mengimpor layer ini.`}]
          : []),
        ...extra,
      ],
    }],
  },
});
const FRAMEWORK = {
  group: ['react', 'react/*', 'react-dom', 'react-dom/*', 'react-router', '@astryxdesign/*', 'lucide-react'],
  message: 'Layer ini harus TypeScript murni, tanpa framework.',
};

export default tseslint.config(
  {ignores: ['dist', 'storybook-static']},
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {globals: globals.browser},
  },
  reactHooks.configs.flat.recommended,
  restrict('domain', ['application', 'infrastructure', 'presentation'], [FRAMEWORK]),
  restrict('application', ['infrastructure', 'presentation'], [FRAMEWORK]),
  restrict('infrastructure', ['presentation', 'application'], [FRAMEWORK]),
  restrict('presentation', ['infrastructure'], [CHARTS]),
  restrict('presentation/components/charts', ['infrastructure']),
  {
    files: ['src/**/*.tsx'],
    rules: {
      'no-restricted-syntax': ['error',
        {
          selector: 'JSXOpeningElement[name.name=/^(div|span|p|h[1-6]|a|button|input|select|textarea|label|form|table|thead|tbody|tr|td|th|ul|ol|li|img|svg|nav|header|footer|main|section|aside|dialog|hr|style)$/]',
          message: 'Elemen HTML mentah dilarang. Pakai komponen Astryx (npx astryx search "<kebutuhan>").',
        },
        {selector: 'JSXAttribute[name.name=/^(className|xstyle)$/]', message: 'Pakai props komponen atau theme, bukan className/xstyle.'},
        {selector: 'Literal[value=/#[0-9a-fA-F]{3,8}\\b|\\b(rgb|hsl)a?\\(|\\d+px\\b/]', message: 'Warna/ukuran hardcoded dilarang. Pakai token var(--...).'},
      ],
    },
  },
);
