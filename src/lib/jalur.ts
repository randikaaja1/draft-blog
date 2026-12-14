const jalurDasar = import.meta.env.BASE_URL.replace(/\/$/, '');

export function jalurBlog(path: string) {
  return path.startsWith('/') && !path.startsWith('//') ? `${jalurDasar}${path}` : path;
}

export const tautanArsip = jalurBlog('/jurnal/');
