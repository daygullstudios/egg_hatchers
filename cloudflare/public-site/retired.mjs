// Public presentation withdrawn by owner direction. Private project stays intact.
export default {
  fetch() {
    return new Response(null, {
      status: 302,
      headers: {
        Location: 'https://daygullstudios.com/',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
        'Referrer-Policy': 'no-referrer',
      },
    });
  },
};
