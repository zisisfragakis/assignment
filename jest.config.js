export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'vue'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/app/$1',
    '\\.(css|less|scss|sass)$': '<rootDir>/tests/__mocks__/styleMock.js'
  },
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
    '.+\\.(css|styl|less|sass|scss|svg|png|jpg|ttf|woff|woff2)$': 'jest-transform-stub',
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: {
        jsx: 'preserve',
        esModuleInterop: true,
        allowSyntheticDefaultImports: true,
        moduleResolution: 'node',
        paths: {
          '@/*': ['app/*']
        },
        skipLibCheck: false,
        noImplicitAny: false,
        types: ['jest', 'node']
      }
    }]
  },
  testMatch: [
    '**/tests/unit/**/*.spec.(ts|tsx|js|jsx)',
    '**/__tests__/*.(ts|tsx|js|jsx)'
  ],
  collectCoverageFrom: [
    'app/components/**/*.{js,ts,vue}',
    '!app/components/**/*.d.ts'
  ],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/.nuxt/',
    '/dist/'
  ]
}
