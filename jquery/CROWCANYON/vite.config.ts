import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      // 연습.html 도 같은 이름으로 dist 에 나오도록 두 페이지를 모두 넣는다
      input: ['index.html', '연습.html'],
    },
  },
});
