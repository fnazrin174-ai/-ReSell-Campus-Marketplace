import { env, isSupabaseConfigured } from './config/env.js';
import { createApp } from './app.js';
import apiRoutes from './routes/index.js';

const app = createApp({ routes: apiRoutes });

app.listen(env.port, () => {
  console.log(`ReSell API server listening on http://localhost:${env.port}`);
  console.log(`Allowed CORS origins: ${env.allowedOrigins.join(', ')}`);
  console.log(`Supabase configured: ${isSupabaseConfigured() ? 'YES' : 'NO (add keys to backend/.env)'}`);
});
