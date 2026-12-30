import eslintComments from '@eslint-community/eslint-plugin-eslint-comments/configs';
import eslintConfigPrettier from 'eslint-config-prettier';
import pluginVue from 'eslint-plugin-vue';
import tseslint from 'typescript-eslint';
import checkFile from 'eslint-plugin-check-file';
import vueParser from 'vue-eslint-parser';

export default tseslint.config(
  {
    ignores: ['**/dist/**', '**/node_modules/**', '**/coverage/**', '.claude/**', 'docs/**'],
  },
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  eslintConfigPrettier,
  eslintComments.recommended,
  {
    // Tắt luật phải ghi lý do sau --
    rules: { '@eslint-community/eslint-comments/require-description': 'error' },
  },
  {
    files: ['src/**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: ['.vue'],
      },
    },
  },
  {
    files: ['src/**/*.ts', 'src/**/*.tsx'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    files: ['src/**/*.{js,ts,jsx,tsx,vue}'],
    plugins: {
      'check-file': checkFile,
    },
    rules: {
      /* =========================================================================
         1. QUY ĐỊNH CHẶT CHẼ VỀ ĐẶT TÊN BIẾN, HẰNG SỐ, ENUM (TS-ESLint @naming-convention)
         ========================================================================= */
      '@typescript-eslint/naming-convention': [
        'error',

        // Tên ENUM (ví dụ: enum ApiErrorCode) bắt buộc phải là PascalCase (ExampleWord)
        {
          selector: 'enum',
          format: ['PascalCase'],
        },

        // Giá trị/Member bên trong ENUM (ví dụ: VALIDATION, CONFLICT) bắt buộc phải là UPPER_CASE (EXAMPLE_WORD)
        {
          selector: 'enumMember',
          format: ['UPPER_CASE'],
        },

        // Biến thông thường (variable) -> camelCase, PascalCase
        {
          selector: 'variable',
          format: ['camelCase', 'PascalCase'],
          leadingUnderscore: 'allow',
        },

        // Hàm (function)
        {
          selector: 'function',
          format: ['camelCase'],
        },

        // Class, Interface, Type Alias bắt buộc PascalCase
        {
          selector: ['class', 'interface', 'typeAlias'],
          format: ['PascalCase'],
        },

        // Tham số truyền vào hàm
        {
          selector: 'parameter',
          format: ['camelCase'],
          leadingUnderscore: 'allow',
        },
      ],

      /* =========================================================================
         2. QUY ĐỊNH CHẶT CHẼ VỀ TÊN FILE VÀ FOLDER (eslint-plugin-check-file)
         ========================================================================= */
      'check-file/filename-naming-convention': [
        'error',
        {
          'src/**/*.vue': 'PASCAL_CASE',
          'src/**/*.{js,ts}': 'CAMEL_CASE',
        },
        {
          ignoreMiddleExtensions: true,
        },
      ],

      'check-file/folder-naming-convention': [
        'error',
        {
          'src/**/': 'KEBAB_CASE',
        },
      ],

      /* =========================================================================
         3. QUY ĐỊNH BỔ SUNG CHO VUE 3 TRÁNH VIẾT SAI CHUẨN
         ========================================================================= */
      'vue/multi-word-component-names': [
        'error',
        {
          ignores: ['App', 'index'],
        },
      ],
      'vue/component-definition-name-casing': ['error', 'PascalCase'],
      'vue/match-component-file-name': ['error', { extensions: ['vue'], shouldMatchCase: true }],

      // 1. Gọi Component trong template: Bắt buộc PascalCase & thẻ tự đóng (Self-closing)
      'vue/component-name-in-template-casing': [
        'error',
        'PascalCase',
        {
          registeredComponentsOnly: false,
          ignores: [],
        },
      ],
      // 2. Tắt các quy tắc Layout & Formatting của ESLint Vue để Prettier làm chủ hoàn toàn (tránh xung đột)
      'vue/max-attributes-per-line': 'off',
      'vue/first-attribute-linebreak': 'off',
      'vue/html-closing-bracket-newline': 'off',
      'vue/html-indent': 'off',
      'vue/multiline-html-element-content-newline': 'off',
      'vue/singleline-html-element-content-newline': 'off',

      // 3. Truyền Props trong template: Bắt buộc dùng kebab-case
      'vue/attribute-hyphenation': ['error', 'always'],
      'vue/v-on-event-hyphenation': ['error', 'always', { autofix: true }],

      // 4. Thứ tự thuộc tính: Định danh / Cấu trúc (v-if, key, class) -> Props (:title) -> Sự kiện (@click)
      'vue/attributes-order': [
        'error',
        {
          order: [
            'DEFINITION',
            'LIST_RENDERING',
            'CONDITIONALS',
            'RENDER_MODIFIERS',
            'GLOBAL',
            'UNIQUE',
            'TWO_WAY_BINDING',
            'OTHER_DIRECTIVES',
            'OTHER_ATTR',
            'EVENTS',
            'CONTENT',
          ],
          alphabetical: false,
        },
      ],
    },
  },
  /* =========================================================================
     4. QUY ĐỊNH BẮT BUỘC HẰNG SỐ TRONG FOLDER CONSTANTS PHẢI LÀ UPPER_CASE
     ========================================================================= */
  {
    files: ['src/constants/**/*.{js,ts}', 'src/**/*.constant.ts'],
    rules: {
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'variable',
          format: ['UPPER_CASE'],
        },
      ],
    },
  },

  /* =========================================================================
     5. BỎ QUA CHECK NAMING CONVENTION CHO CÁC FILE KHAI BÁO TYPE (*.d.ts)
     ========================================================================= */
  {
    files: ['**/*.d.ts'],
    rules: {
      '@typescript-eslint/naming-convention': 'off',
      'check-file/filename-naming-convention': 'off',
    },
  },
  {
    files: ['src/**/*.{ts,vue}'],
    ignores: ['src/utils/dayjs.ts'],
    rules: {
      'vue/html-self-closing': ['error', { html: { void: 'any' } }],
      'no-restricted-imports': [
        'error',
        { paths: [{ name: 'dayjs', message: 'Dùng @/utils/dayjs' }] },
      ],
    },
  },
  {
    files: ['src/{views,components}/**/*.{ts,vue}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [{ name: 'dayjs', message: 'Dùng @/utils/dayjs' }],
          patterns: [
            { group: ['@/services/**'], message: 'Gọi qua composable' },
            {
              group: ['@/composables/useApi', 'axios'],
              message: 'Gọi API qua use<Tên> trong composables',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/components/base/**/*.{ts,vue}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [{ name: 'dayjs', message: 'Dùng @/utils/dayjs' }],
          patterns: [
            {
              group: [
                '@/services/**',
                '@/store/**',
                '@/views/**',
                '@/components/common/**',
                '!@/components/common/SkeletonTable.vue',
              ],
              message: 'base không biết nghiệp vụ',
            },
            {
              group: ['@/composables/useApi', 'axios'],
              message: 'Gọi API qua use<Tên> trong composables',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.{ts,vue}'],
    ignores: ['src/assets/icons/**', 'src/components/base/BaseIcon.vue'],
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@tabler/icons-vue', '@antdv-next/icons', '@iconify/*'],
              message: 'Dùng <BaseIcon name="..." />',
            },
            {
              group: ['@/assets/icons', '@/assets/icons/**'],
              allowTypeImports: true,
              message: 'Dùng <BaseIcon name="..." />',
            },
          ],
        },
      ],
      'vue/no-restricted-html-elements': [
        'error',
        { element: 'svg', message: 'Khai báo icon trong assets/icons' },
      ],
    },
  },
  {
    // Màn hình và common chỉ dùng Base*: không import component antdv-next, không dùng thẻ HTML đã có Base*.
    // Phải ghi lại luật icon và svg ở trên, vì khối sau ghi đè cả luật.
    files: ['src/views/**/*.{ts,vue}', 'src/components/common/**/*.{ts,vue}'],
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'antdv-next',
              allowTypeImports: true,
              message: 'Dùng Base* trong components/base, chỉ được import type',
            },
          ],
          patterns: [
            {
              group: ['@tabler/icons-vue', '@antdv-next/icons', '@iconify/*'],
              message: 'Dùng <BaseIcon name="..." />',
            },
            {
              group: ['@/assets/icons', '@/assets/icons/**'],
              allowTypeImports: true,
              message: 'Dùng <BaseIcon name="..." />',
            },
          ],
        },
      ],
      'vue/no-restricted-html-elements': [
        'error',
        { element: 'svg', message: 'Khai báo icon trong assets/icons' },
        {
          element: ['button', 'input', 'select', 'textarea', 'table'],
          message: 'Dùng Base* tương ứng (BaseButton, BaseInput, BaseSelect, BaseTable)',
        },
      ],
    },
  },
  {
    files: ['src/**/*.vue'],
    rules: {
      'vue/no-restricted-class': [
        'error',
        '/^(!?-?)([a-z0-9@]+:)*(@container|flex|inline-flex|grid|block|inline|inline-block|hidden|contents|items-|justify-|content-|self-|place-|gap-|space-|p[xytrbl]?-|m[xytrbl]?-|w-|h-|min-|max-|size-|text-|font-|leading-|tracking-|bg-|border|rounded|shadow|ring|outline|opacity-|overflow|truncate|whitespace|break-|z-|top-|left-|right-|bottom-|inset|absolute|relative|fixed|sticky|static|col-|row-|grow|shrink|basis-|order-|cursor-|select-|pointer-|transition|duration-|ease-|animate-|scale-|rotate-|translate-|underline|uppercase|lowercase|capitalize|italic|sr-only|object-|aspect-|divide-|list-|align-)/',
      ],
    },
  },
);
