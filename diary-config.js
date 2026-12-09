// ─────────────────────────────────────────────────────────────
// Farm Diary — Kovana Natural Farm
// ─────────────────────────────────────────────────────────────
// Diary entries now live in a Google Sheet (tab name: "Diary").
//
// To add or edit entries:
//   1. Open the Diary sheet
//   2. Add / edit / reorder rows  (newest first is conventional)
//   3. For photos: paste a Google Drive share link
//      (right-click image → Share → Anyone with the link → Viewer)
//   4. Changes go live within ~5 minutes
//
// Sheet columns (header row required, lowercase, in any order):
//   date  | title | tag | photo | note
//
// One-time setup: paste the published CSV URL into DIARY_CSV_URL below.
//   File → Share → Publish to web → Diary tab → CSV → Publish → copy URL
// ─────────────────────────────────────────────────────────────

(function () {
    'use strict';

    // URL comes from data-config.js (loaded before this script).
    // To change the data source, edit data-config.js — one file for all URLs.
    var DIARY_CSV_URL = (window.DATA_SOURCES && window.DATA_SOURCES.diary) || '';

    // Empty until fetch completes — render code shows a loading state.
    window.DIARY_ENTRIES = [];

    // ── Helpers ────────────────────────────────────────────
    var MONTHS = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];

    // "2026-05-01" → "May 1, 2026". Pass through anything that doesn't match ISO.
    function formatDate(s) {
        if (!s) return '';
        var m = String(s).match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
        if (!m) return String(s);
        return MONTHS[parseInt(m[2], 10) - 1] + ' ' + parseInt(m[3], 10) + ', ' + m[1];
    }

    // Drive share URL → embeddable thumbnail URL. Robust against surrounding
    // text like "__https://...__" that some paste flows leave behind.
    function imageUrl(cell, size) {
        if (!cell) return '';
        var s = String(cell).trim();
        var m = s.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
        if (!m) m = s.match(/drive\.google\.com\/(?:open|uc)\?[^"\s]*id=([a-zA-Z0-9_-]+)/);
        if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w' + (size || 1600);
        return s; // already a URL or local path — pass through
    }

    // CSV parser — handles quoted fields with embedded commas and "" escapes.
    // Multi-line cells (newline inside quotes) are also supported.
    function parseCsv(text) {
        var rows = [];
        var cur = '', cells = [], inq = false;
        var t = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
        for (var i = 0; i < t.length; i++) {
            var ch = t[i];
            if (ch === '"' && t[i + 1] === '"') { cur += '"'; i++; continue; }
            if (ch === '"') { inq = !inq; continue; }
            if (ch === ',' && !inq) { cells.push(cur); cur = ''; continue; }
            if (ch === '\n' && !inq) { cells.push(cur); rows.push(cells); cells = []; cur = ''; continue; }
            cur += ch;
        }
        if (cur.length || cells.length) { cells.push(cur); rows.push(cells); }
        return rows.filter(function (r) {
            return r.length && r.some(function (c) { return c && c.trim(); });
        });
    }

    function rowsToEntries(rows) {
        if (!rows.length) return [];
        var headers = rows.shift().map(function (h) { return String(h).trim().toLowerCase(); });
        var col = function (name) { return headers.indexOf(name); };
        var iDate  = col('date');
        var iTitle = col('title');
        var iTag   = col('tag');
        var iPhoto = col('photo');
        var iNote  = col('note');

        return rows
            .filter(function (r) { return iDate >= 0 && r[iDate] && r[iDate].trim(); })
            .map(function (r) {
                var rawDate = (r[iDate] || '').trim();
                return {
                    date:     formatDate(rawDate),
                    _dateIso: rawDate,
                    title:    iTitle >= 0 ? (r[iTitle] || '').trim() : '',
                    tag:      iTag   >= 0 ? ((r[iTag] || 'farm').trim() || 'farm') : 'farm',
                    photo:    imageUrl(iPhoto >= 0 ? r[iPhoto] : ''),
                    note:     iNote  >= 0 ? (r[iNote] || '').trim() : ''
                };
            })
            .sort(function (a, b) {
                // Newest first; ISO dates sort lexically so this works as expected.
                return (b._dateIso || '').localeCompare(a._dateIso || '');
            });
    }

    function notify() {
        var ev;
        try { ev = new CustomEvent('diary:loaded'); }
        catch (e) {
            ev = document.createEvent('Event');
            ev.initEvent('diary:loaded', true, true);
        }
        window.dispatchEvent(ev);
    }

    // ── Load ───────────────────────────────────────────────
    if (!DIARY_CSV_URL) {
        // Not configured yet — render code will show "no entries" state.
        // Fire the event anyway so listeners stop waiting.
        setTimeout(notify, 0);
        return;
    }

    fetch(DIARY_CSV_URL)
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
        .then(function (csv) {
            var entries = rowsToEntries(parseCsv(csv));
            window.DIARY_ENTRIES = entries;
        })
        .catch(function (err) {
            // Network failure (e.g. file:// CORS) — use sample data for local testing.
            if (window.console) console.warn('Diary CSV fetch failed, using sample data:', err && err.message);
            // Copy of the Diary sheet (Kota Farm Activities (2026) → Diary), same
            // columns and values, run through the same parser as the live sheet.
            // Keep it in step with the sheet when entries are added.
            window.DIARY_ENTRIES = rowsToEntries([
                ["Date", "Title", "Tag", "Photo", "Note"],
                ["2026-05-01", "Rebuilding the tubewell shade — this time in concrete", "farm", "https://drive.google.com/file/d/1mYoKCGAwF_NBWZxRmGFTCgaLCfCO-SJo/view?usp=drive_link", "After the wildfire took down the bamboo tubewell hut earlier this season, we're rebuilding it permanently. Eight reinforced concrete pillars are now standing — the bones of a fire-resistant structure that will protect the pump, motor, and electrical fittings for the long haul. Stones for the walls are stacked alongside, ready to go up next. The bamboo version was cheap and fast; this one is built to outlast the next fire."],
                ["2026-04-29", "Storm flattens the shade net", "farm", "https://drive.google.com/file/d/1mPX0Advy6sp7oeiTtK6iIwOi5fvto1mu/view?usp=drive_link", "A sudden storm tore through the farm and left the shade net nursery in pieces. The steel frame is bent at the joints, poles are snapped, and the green mesh is shredded along most of its length. The damage is beyond repair — the whole structure will have to come down and be rebuilt from scratch."],
                ["2026-04-26", "Bamboo arrives for the climbers", "farm", "https://drive.google.com/file/d/1Pf5IjJ9RWVNioYCbieLE_5kAb9dS2-Nr/view?usp=drive_link", "A cartload of bamboo just rolled in after dusk. These poles will become trellises for our climbing vegetables — Lauki (bottle gourd), Karela (bitter gourd), and other vines that need to grow upward. Hanging them keeps the fruit cleaner, lets air move through the patch, and lifts yield from the same square metre of ground."],
                ["2026-04-15", "Fresh seedlings in the ground", "harvest", "https://drive.google.com/file/d/1zb3M3uu_UDAzd8lufvbbalbmPPw10sE7/view?usp=drive_link", "Rows of seedlings just breaking through the soil — hand-sown, spaced carefully, grown under the shade net. This is the beginning of the next crop cycle."],
                ["2026-04-15", "First corn on the farm — ever", "harvest", "https://drive.google.com/file/d/1w4cw0tJPsOYygkUtOdnvR9hkSIVrdEM-/view?usp=drive_link", "These corn plants were sown by hand in March. This is our very first corn crop — the field is standing tall and first harvest is just weeks away."],
                ["2026-04-15", "Setting up to make our own organic fertilizer", "soil", "https://drive.google.com/file/d/1RBzam5wCKoUXenWeSgr5K6O5odn0ymAf/view?usp=drive_link", "These drums will be used to prepare and store liquid organic fertilizer on-site — made from farm waste and FYM. No bought chemicals, everything made here."],
                ["2026-05-06", "Irrigation system back online", "infra", "https://drive.google.com/file/d/1hV9r9q3_BuSgtNLOvBT3X3qHIqnZBOSW/view?usp=drive_link", "After the fire destroyed the tubewell setup, staff rebuilt the entire drip irrigation connection from scratch. Filter, pressure gauge, zone valves, and the tubewell suction line — all reconnected and tested. The system is back up and running."],
                ["2026-05-27", "Shade net rebuilt — stronger foundation", "infra", "https://drive.google.com/file/d/15jGMEskZTdKRUH6YHrxjgLQabwLrY7BS/view?usp=drive_link", "After the storm destroyed the shade net nursery, we rebuilt it with stronger foundational material. The new structure is designed to hold up better against wind and weather."],
                ["2026-06-14", "Vine garden", "infra", "https://drive.google.com/file/d/1dQuywIQPuG5zFs4JpVVYI9ZQg1XSW_r1/view?usp=drive_link", "Setup nets for vine crops suc has Lauki, Tori, Karela. "],
                ["2026-06-15", "Pond work in progress in new land", "infra", "https://drive.google.com/file/d/1bShK6Re9JTZtuZxK70SQWqVQ9zFyMYOQ/view?usp=drive_link", "Laying stones inside the pond. Key element for water harvesting"],
                ["2026-07-02", "Pond ground work is completed", "infra", "https://drive.google.com/file/d/1jbTk9HJEdKy197iI2SmucpedTa-_VwAN/view?usp=drive_link", "Laying stones work is completed"],
                ["2026-07-10", "Home garden setup", "farm", "https://drive.google.com/file/d/1VNapp0JwWKYc2rbkq0tbT7davvwlbXdm/view?usp=drive_link", "Put decorative plants in front of the house"],
                ["2026-07-15", "Installed two more pipes into tubewell", "infra", "", "It did not rain that created shortage of water. Had to install two more pipes to fetch water from ground."],
                ["2026-07-21", "Planted moringa trees at the back plot", "farm", "https://drive.google.com/file/d/1CGumiwW1mq1CEkyI2X0zVIdypWpy5XkS/view?usp=drivesdk", "Purchased and brought home a new batch of saplings from the Rajasthan Horticulture & Nursery Society, Kota. The collection included 60 Moringa, 10 Guava, 3 Lasoda, 10 Bamboo, 10 Teak, 2 Kachnar, 4 Chandni, 2 Hibiscus, 2 Morpankhi, 2 Double Chandni, and 2 Champa saplings. These plants will be used to strengthen the farm's food forest, windbreaks, biodiversity, and ornamental landscaping."],
                ["2026-07-26", "Making of turmeric and Hing powder for the first time", "farm", "https://drive.google.com/file/d/1pvIvkzvqMaeeBwxQKBHSE4fHTRT9CQIU/view?usp=drive_link", ""],
                ["2026-07-26", "Second lot of Coco peat arrived", "soil", "https://drive.google.com/file/d/1gjFehXDHeKniDCHHOh-woR41xd0np2qL/view?usp=drive_link", "Due to increasing draught, lack of rain. We ordered additional coco pear to retain mosture. They will be put around the plants"],
                ["2026-12-09", "Our first turmeric harvest", "harvest", "diary/first-turmeric-harvest.webp", "Dug up our first ever turmeric — three bowls of fresh rhizomes, dug by hand and now spread out to dry on the kitchen table. A big milestone for the farm."]
            ]);
        })
        .then(notify); // fire whether success or failure
})();
