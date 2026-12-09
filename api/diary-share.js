/**
 * /d/<slug>  →  /api/diary-share?slug=<slug>   (rewrite in vercel.json)
 *
 * Why this exists:
 *   A diary entry's link is farm-diary.html#<slug>. WhatsApp, Facebook and
 *   friends never see the part after "#", and they don't run JavaScript, so
 *   every shared entry previewed with the page's default farm image.
 *
 *   This returns a tiny page whose Open Graph tags (og:title, og:image,
 *   og:description) are the entry's own, then sends real visitors straight on
 *   to farm-diary.html#<slug>, where the entry opens.
 *
 *   Slugs are made exactly the way farm-diary.html makes them (title →
 *   lowercase-hyphenated, newest entry first, "-2" for repeats), so the two
 *   always agree.
 */

// Same published CSV as window.DATA_SOURCES.diary in data-config.js.
// If the Diary sheet is ever re-published, update both.
const DIARY_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQZb8u89bi2HsIKPs5YVB-Sd8aeX7MiOWhTySr-K7K0mr977JfSOUIC84XEGjs4nQUmfnaDoNIBIPTR/pub?gid=481797168&single=true&output=csv';
const SITE = 'https://kotaearth.com';
const DEFAULT_IMAGE = SITE + '/gallery/the-land/farm-sunset.jpeg';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

function esc(text) {
    return String(text == null ? '' : text)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Same parser as diary-config.js
function parseCsv(text) {
    const rows = [];
    let cur = '', cells = [], inq = false;
    const t = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    for (let i = 0; i < t.length; i++) {
        const ch = t[i];
        if (ch === '"' && t[i + 1] === '"') { cur += '"'; i++; continue; }
        if (ch === '"') { inq = !inq; continue; }
        if (ch === ',' && !inq) { cells.push(cur); cur = ''; continue; }
        if (ch === '\n' && !inq) { cells.push(cur); rows.push(cells); cells = []; cur = ''; continue; }
        cur += ch;
    }
    if (cur.length || cells.length) { cells.push(cur); rows.push(cells); }
    return rows.filter(r => r.length && r.some(c => c && c.trim()));
}

// Same slug rules as farm-diary.html
function slugify(text) {
    return String(text || '').toLowerCase()
        .replace(/['’]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'entry';
}

function entriesFromCsv(csv) {
    const rows = parseCsv(csv);
    if (!rows.length) return [];
    const headers = rows.shift().map(h => String(h).trim().toLowerCase());
    const col = name => headers.indexOf(name);
    const iDate = col('date'), iTitle = col('title'), iPhoto = col('photo'), iNote = col('note');
    const entries = rows
        .filter(r => iDate >= 0 && r[iDate] && r[iDate].trim())
        .map(r => ({
            iso: r[iDate].trim(),
            title: iTitle >= 0 ? (r[iTitle] || '').trim() : '',
            photo: iPhoto >= 0 ? (r[iPhoto] || '').trim() : '',
            note: iNote >= 0 ? (r[iNote] || '').trim() : ''
        }))
        .sort((a, b) => b.iso.localeCompare(a.iso));
    const used = { plants: true, updates: true };
    entries.forEach(e => {
        const base = slugify(e.title);
        let slug = base, n = 2;
        while (used[slug]) slug = base + '-' + (n++);
        used[slug] = true;
        e.slug = slug;
    });
    return entries;
}

// Absolute image URL a link-preview crawler can fetch
function imageFor(photo) {
    if (!photo) return DEFAULT_IMAGE;
    let m = photo.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (!m) m = photo.match(/drive\.google\.com\/(?:open|uc)\?[^"\s]*id=([a-zA-Z0-9_-]+)/);
    if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w1200';
    if (/^https?:\/\//i.test(photo)) return photo;
    return SITE + '/' + photo.replace(/^\/+/, '');
}

function prettyDate(iso) {
    const m = String(iso).match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    return m ? MONTHS[+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1] : '';
}

function redirect(res, location) {
    res.statusCode = 302;
    res.setHeader('Location', location);
    res.setHeader('Cache-Control', 'public, max-age=60');
    return res.end();
}

module.exports = async function handler(req, res) {
    const slug = slugify(String((req.query && req.query.slug) || ''));
    if (!req.query || !req.query.slug) return redirect(res, '/farm-diary.html');

    let entries;
    try {
        const r = await fetch(DIARY_CSV_URL);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        entries = entriesFromCsv(await r.text());
    } catch (err) {
        console.error('diary-share: sheet fetch failed:', err.message);
        return redirect(res, '/farm-diary.html#' + slug);
    }

    const entry = entries.find(e => e.slug === slug);
    if (!entry) return redirect(res, '/farm-diary.html');

    const target = '/farm-diary.html#' + entry.slug;
    const shareUrl = SITE + '/d/' + entry.slug;
    const title = entry.title + ' | Kovana Natural Farm';
    let desc = entry.note || ('Farm diary, ' + prettyDate(entry.iso));
    if (desc.length > 200) desc = desc.slice(0, 197).replace(/\s+\S*$/, '') + '…';
    const image = imageFor(entry.photo);

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Kovana Natural Farm">
<meta property="og:title" content="${esc(entry.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:alt" content="${esc(entry.title)}">
<meta property="og:url" content="${esc(shareUrl)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(entry.title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(image)}">
<link rel="canonical" href="${esc(SITE + target)}">
<meta http-equiv="refresh" content="0; url=${esc(target)}">
<script>location.replace(${JSON.stringify(target)});</script>
</head>
<body>
<p><a href="${esc(target)}">${esc(entry.title)} — open the farm diary</a></p>
</body>
</html>`;

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    // New sheet rows show up within 5 minutes; serve the old page meanwhile.
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=3600');
    return res.end(html);
};

module.exports.entriesFromCsv = entriesFromCsv;
