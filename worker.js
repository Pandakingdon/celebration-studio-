export default {
  async fetch(request, env) {
    // Serves your index.html and static files from Cloudflare
    return env.ASSETS.fetch(request);
  }
};
