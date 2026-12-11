import { defineConfig } from 'vite';

// 페이지 6개를 모두 빌드한다 (dist 에 같은 파일 이름으로 나온다)
const pages = ['index', 'brandstroy', 'delivery', 'fifthanniversary', 'food&drink', 'location'];

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((page) => [page, `${page}.html`])),
    },
  },
});
