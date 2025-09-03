import 'module-alias/register.js';
import { run as runHackerNews } from '@/src/crawlers/hackernews';

(async () => {
  console.log('[Crawler] Iniciando...');
  await runHackerNews();
  console.log('[Crawler] Finalizado!');
})();
