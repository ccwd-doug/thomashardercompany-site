/** Search results on /search/?s=words. Every word must appear; words in the title count most. */
interface Entry { title: string; url: string; text: string; image?: string; date?: string; categories?: { name: string; url: string }[] }

const query = (new URLSearchParams(location.search).get('s') ?? '').trim();
const status = document.querySelector<HTMLElement>('[data-search-status]')!;
const list = document.querySelector<HTMLElement>('[data-search-results]')!;
const template = document.querySelector<HTMLTemplateElement>('[data-search-template]')!;

const excerpt = (text: string) => {
  const words = text.split(' ');
  return words.length > 32 ? `${words.slice(0, 32).join(' ')} [...]` : text;
};

function show(entry: Entry) {
  const node = template.content.cloneNode(true) as DocumentFragment;
  const get = (name: string) => node.querySelector<HTMLElement>(`[data-r="${name}"]`)!;
  node.querySelectorAll<HTMLAnchorElement>('a').forEach((a) => (a.href = entry.url));
  get('title').textContent = entry.title;
  get('excerpt').textContent = excerpt(entry.text);
  const media = get('media');
  if (entry.image) media.querySelector('img')!.src = entry.image;
  else media.remove();
  const meta = get('meta');
  if (entry.date) {
    meta.append(entry.date, ' | ');
    entry.categories?.forEach((c, i) => {
      const a = Object.assign(document.createElement('a'), { href: c.url, textContent: c.name });
      meta.append(i ? ', ' : '', a);
    });
  } else meta.remove();
  list.append(node);
}

async function run() {
  document.querySelectorAll<HTMLInputElement>('input[name="s"]').forEach((i) => (i.value = query));
  if (!query) return;
  try {
    const res = await fetch('/search-index.json');
    if (!res.ok) throw new Error(String(res.status));
    const entries: Entry[] = await res.json();
    const words = query.toLowerCase().split(/\s+/);
    const found = entries
      .map((entry) => {
        const title = entry.title.toLowerCase();
        const text = entry.text.toLowerCase();
        const score = words.every((w) => title.includes(w) || text.includes(w)) ? words.reduce((n, w) => n + (title.includes(w) ? 10 : 1), 0) : 0;
        return { entry, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);
    status.textContent = found.length ? `${found.length} result${found.length === 1 ? '' : 's'} for “${query}”` : `Nothing was found for “${query}”.`;
    found.forEach((r) => show(r.entry));
  } catch {
    status.textContent = 'The search could not be loaded. Please try again.';
  }
}
run();
