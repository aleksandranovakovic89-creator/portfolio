export const SECTIONS = [
  { id: 'reading', label: 'What I’m reading', href: 'reading.html' },
  { id: 'creating', label: 'What I’m creating', href: 'work.html' },
  { id: 'travel', label: 'Where I’ve been', href: 'travel.html' }
];
const MO = ['January','February','March','April','May','June','July','August','September','October','November','December'];
export const px = (id, w = 1800) => 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=' + w;
export const fmt = d => { const [y, m] = (d || '').split('-'); return m ? MO[+m - 1] + ' ' + y : ''; };
export function localPosts() { try { return JSON.parse(localStorage.getItem('cms-posts')); } catch (e) { return null; } }
export function saveLocal(p) { localStorage.setItem('cms-posts', JSON.stringify(p)); }
export async function loadPosts({ drafts = false } = {}) {
  let remote = [];
  try { const r = await fetch('./content/posts.json'); if (r.ok) remote = await r.json(); } catch (e) {}
  const m = new Map(remote.map(p => [p.id, p]));
  (localPosts() || []).forEach(p => m.set(p.id, p));
  let all = [...m.values()];
  if (!drafts) all = all.filter(p => p.status === 'published');
  return all.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function body(text) {
  const H = "margin:0;font-weight:600;";
  return (text || '').split(/\n{2,}/).filter(x => x.trim()).map(b => {
    b = esc(b.trim()).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:#6a67f7;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<strong style="font-weight:500">$1</strong>');
    if (b.startsWith('## ')) return '<h2 style="' + H + 'font-size:clamp(28px,3.4vw,44px);line-height:1.1;letter-spacing:-.015em;color:#202022;margin-top:16px">' + b.slice(3) + '</h2>';
    return '<p style="margin:0;white-space:pre-wrap">' + b + '</p>';
  }).join('');
}
export function pic(el, url) {
  if (!el || !url || el.dataset.u === url) return;
  el.dataset.u = url; el.innerHTML = '';
  const i = document.createElement('img');
  i.alt = ''; i.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block';
  i.onerror = () => { i.style.display = 'none'; };
  i.src = url; el.appendChild(i);
}
export function localBooks() { try { return JSON.parse(localStorage.getItem('cms-books')); } catch (e) { return null; } }
export function saveBooksLocal(b) { localStorage.setItem('cms-books', JSON.stringify(b)); }
export async function seedBooks() {
  let base = [];
  try { base = await (await fetch('./books.json')).json(); } catch (e) {}
  let notes = {}, added = [];
  try { notes = JSON.parse(localStorage.getItem('reading-notes') || '{}'); added = JSON.parse(localStorage.getItem('reading-added') || '[]'); } catch (e) {}
  return [...added, ...base].map(b => { const { review, ...r } = b; return { ...r, note: r.note || notes[b.id] || '' }; });
}
export async function loadBooks() {
  const l = localBooks();
  const all = l || await seedBooks();
  return all.slice().sort((a, b) => (b.sort || '').localeCompare(a.sort || ''));
}

export function galleryHtml(images, layout) {
  const im = (images || []).filter(Boolean); if (!im.length) return '';
  const u = s => String(s).replace(/"/g, '%22');
  const wrap = inner => '<div style="padding:0 clamp(20px,5.4vw,140px) clamp(48px,6vw,80px)"><div style="max-width:1200px;position:relative">' + inner + '</div></div>';
  if (layout === 'slideshow') {
    const b = 'position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#202022;font-size:20px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.2)';
    const go = d => "var t=this.parentNode.querySelector('[data-t]');t.scrollBy({left:" + d + "*t.clientWidth,behavior:'smooth'})";
    return wrap('<div data-t style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory;border-radius:28px;scrollbar-width:none;background:#e9eef0">' + im.map(s => '<img src="' + u(s) + '" alt="" style="flex:0 0 100%;scroll-snap-align:center;aspect-ratio:16/10;object-fit:cover;display:block">').join('') + '</div><button type="button" aria-label="Previous" onclick="' + go(-1) + '" style="' + b + ';left:16px">‹</button><button type="button" aria-label="Next" onclick="' + go(1) + '" style="' + b + ';right:16px">›</button>');
  }
  return wrap('<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:14px">' + im.map(s => '<img src="' + u(s) + '" alt="" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:20px;background:#e9eef0">').join('') + '</div>');
}
