/* design.html: the configurator.
   Homes, options, prices and all the arithmetic live in catalog.js. This file only turns
   choices into what the page shows. The web address always holds the current design. */
class Configure extends DCLogic {
  constructor(props) {
    super(props);
    const design = FW.fromQuery(location.search) || FW.blank(FW.find('Antero'));
    const step = /[?&]step=([a-z]+)/.exec(location.search);
    this.state = { design, step: 'plan', view: 'ext', saved: '' };
    this.startStep = step ? step[1] : '';
  }

  /* Change the design, and optionally which picture is showing */
  change(patch, view) {
    const next = { design: { ...this.state.design, ...patch }, saved: '' };
    if (view) next.view = view;
    this.setState(next, () => this.keep());
  }
  keep() {
    FW.remember(this.state.design);
    try { history.replaceState(null, '', 'design.html' + FW.toQuery(this.state.design)); } catch (e) {}
  }
  save() {
    const link = location.href, done = (t) => { this.setState({ saved: t }); clearTimeout(this.savedTimer); this.savedTimer = setTimeout(() => this.setState({ saved: '' }), 4000); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(() => done('Link copied'), () => done('Copy the page address to save'));
    else done('Copy the page address to save');
  }

  /* Moving between steps */
  goTo(step) {
    const p = this.pane, el = p && p.querySelector('[data-sec="' + step + '"]');
    if (!el) return;
    this.jumped = Date.now();
    p.scrollTop = step === 'plan' ? 0 : Math.max(0, el.offsetTop - 84);
    this.showStepTab();
  }
  showStepTab() {
    const bar = this.pane && this.pane.querySelector('.c-steps'), on = bar && bar.querySelector('.is-on');
    if (on && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2;
  }
  scrolled() {
    if (this.jumped && Date.now() - this.jumped < 250) return;
    const p = this.pane, y = p.scrollTop + 150;
    let cur = 'plan';
    p.querySelectorAll('[data-sec]').forEach((s) => { if (s.offsetTop <= y) cur = s.getAttribute('data-sec'); });
    if (p.scrollTop > 0 && p.scrollTop + p.clientHeight >= p.scrollHeight - 6) cur = 'est';
    if (cur !== this.state.step) this.setState({ step: cur, view: Configure.VIEW[cur] }, () => this.showStepTab());
  }

  componentDidMount() {
    this.keep();
    this.onResize = () => this.forceUpdate();
    this.onKey = (e) => { if (e.key === 'Escape' && this.state.big) this.setState({ big: false }); };
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKey);
    if (Configure.VIEW[this.startStep]) this.setState({ step: this.startStep, view: Configure.VIEW[this.startStep] }, () => this.goTo(this.startStep));
  }
  componentWillUnmount() { window.removeEventListener('resize', this.onResize); window.removeEventListener('keydown', this.onKey); }

  /* Places the drawings, level names and added rooms in one box, in drawing units.
     When levels stack, the upper level always goes above the lower one.
     tall: the enlarged plan on an upright phone, stacked to fill the width. */
  plan(m, draws, adds, tall) {
    const images = [], labels = [], boxes = [];
    const head = window.innerWidth <= 900 && !tall ? 250 : 120, gap = 150;
    const two = m.stories === 2 && draws.length > 1, stack = two && (tall || draws[0].w > draws[0].h);
    let W = 0, H = 0;
    const put = (d, x, y, title) => {
      if (title) labels.push({ text: title, X: x + (d.mid ? d.mid - d.w / 2 : 0), Y: y, W: d.w });
      const top = y + (title ? head : 0);
      images.push({ src: FW.img(d.file), alt: d.alt, X: x, Y: top, W: d.w });
      W = Math.max(W, x + d.w); H = Math.max(H, top + d.h);
    };
    const wide = tall || stack || (!two && draws[0].w > draws[0].h * 0.8);
    const side = adds.length && !wide ? draws[0].w * 0.72 + gap : 0;
    if (stack) { put(draws[1], draws[1].x || 0, 0, 'Level 2'); put(draws[0], draws[0].x || 0, H + 70, 'Level 1'); }
    else if (two) { put(draws[0], side, draws[0].y || 0, 'Level 1'); put(draws[1], side + draws[0].w + gap, draws[1].y || 0, 'Level 2'); }
    else put(draws[0], side, 0, '');
    const n = adds.length;
    if (n && side) {
      const h = Math.min(0.36, 0.94 / n - 0.03) * H;
      adds.forEach((a, i) => boxes.push({ ...a, X: 0, Y: (two ? head : 0) + i * (h + 0.03 * H), W: side - gap, H: h }));
    } else if (n) {
      const h = tall ? W * 0.3 : H * 0.3, w = Math.min(W * 0.32, (W - (n - 1) * 60) / n), y = H + 70;
      adds.forEach((a, i) => boxes.push({ ...a, X: i * (w + 60), Y: y, W: w, H: h }));
      H = y + h;
    }
    const x = (v) => (100 * v / W).toFixed(2) + '%', y = (v) => (100 * v / H).toFixed(2) + '%';
    const at = (i) => 'left: ' + x(i.X) + '; top: ' + y(i.Y) + '; width: ' + x(i.W) + (i.H ? '; height: ' + y(i.H) : '');
    return {
      width: tall ? '100%' : 'min(100cqw, ' + (100 * W / H).toFixed(2) + 'cqh)', ratio: (W / H).toFixed(4),
      images: images.map((i) => ({ src: i.src, alt: i.alt, style: at(i) })),
      labels: labels.map((i) => ({ text: i.text, style: at(i) })),
      boxes: boxes.map((i) => ({ name: i.name, detail: i.detail, style: at(i) }))
    };
  }

  renderVals() {
    const { design: d, step, view, saved } = this.state, big = !!this.state.big && view === 'plan';
    const w = FW.work(d), m = w.model, c = FW.collections[m.collection];
    const yn = (b) => (b ? 'true' : 'false'), cls = (base, on) => base + (on ? ' is-on' : '');
    const priced = (key) => { const t = FW.priceText(key); return { price: t, priceCls: 'c-price' + (FW.prices[key] == null ? ' is-soon' : '') }; };

    // Floor plan
    const homes = FW.inCollection(m.collection);
    const tile = (x) => ({ name: x.name, thumb: FW.img(x.thumb), rooms: FW.short(x.beds) + ' bed, ' + FW.short(x.baths) + ' bath', sqft: FW.sqftText(x), cls: cls('c-opt', x === m), on: yn(x === m), pick: () => this.change(FW.blank(x), 'ext') });
    const groups = [['Two story', 2], ['Single story', 1]].map(([title, n]) => ({ title, items: homes.filter((x) => x.stories === n).map(tile) })).filter((g) => g.items.length);

    // Size and layout
    const first = m.sizes[FW.firstSize(m)];
    const sizes = m.sizes.map((s, i) => {
      const more = !s.soon && !s.price && s !== first ? FW.sizeCost(m, s)[0] - FW.sizeCost(m, first)[0] : 0;
      return { label: s.label, detail: s.soon || (s.label.indexOf('sq ft') > 0 ? '' : FW.num(s.sqft) + ' sq ft'), off: !!s.soon, cls: cls('c-opt', i === d.size), on: yn(i === d.size), price: more > 0 ? '+ ' + FW.usd(more) : '', priceCls: 'c-price', pick: () => this.change({ size: i }, 'plan') };
    });
    const layouts = m.layouts.map((l, i) => ({ label: l.label, detail: l.detail || '', off: false, cls: cls('c-opt', i === d.layout), on: yn(i === d.layout), ...(l.price ? priced(l.price) : { price: '', priceCls: '' }), pick: () => this.change({ layout: i }, 'plan') }));
    const hasSizes = !!m.sizes[0].label, hasLayouts = m.layouts.length > 0;

    // Exterior and interior
    const looks = m.looks.map((l, i) => ({ label: l.label, photo: FW.img(l.photo), cls: cls('c-style', i === d.look), on: yn(i === d.look), pick: () => this.change({ look: i, brick: false }, 'ext') }));
    const toggle = (key, label, detail, v) => ({ label, detail, off: false, on: yn(d[key]), cls: cls('c-opt', d[key]), sw: cls('c-sw', d[key]), ...priced(key), pick: () => this.change({ [key]: !d[key] }, v) });
    const fin = FW.finishes[d.series];
    const swatch = (list, key) => list.map((o, i) => ({ label: o.label, photo: FW.img(o.photo), cls: cls('c-swatch', i === d[key]), on: yn(i === d[key]), pick: () => this.change({ [key]: i }, 'int') }));

    // Added space
    const bolts = FW.bolts.map((b) => {
      const on = d.add.includes(b.key), sqft = FW.boltSqft(b, w.size);
      return { label: b.label, detail: b.detail + '. ' + sqft + ' sq ft', off: false, cls: cls('c-opt', on), box: cls('c-box', on), on: yn(on), ...priced(b.key), pick: () => this.change({ add: FW.bolts.map((x) => x.key).filter((k) => (k === b.key ? !on : d.add.includes(k))) }, 'plan') };
    });
    const extra = (key, label, detail) => ({ label, detail, off: false, cls: cls('c-opt', d[key]), box: cls('c-box', d[key]), on: yn(d[key]), ...priced(key), pick: () => this.change({ [key]: !d[key] }, 'plan') });
    const extras = [];
    if (m.collection === 'Cypress') extras.push(extra('garage', 'Panelized garage', 'Sizes to come'));
    if (m.name === 'Cloud Ranch') extras.push(extra('vault', 'Vaulted ceiling', 'Adds volume and light'));
    if (m.collection === 'Aspen') extras.push({ label: '2-car garage', detail: 'Included with every Aspen home', off: true, cls: 'c-opt is-on', box: 'c-box is-on', on: 'true', price: 'Included', priceCls: 'c-price', pick: () => {} });

    // The picture side
    const adds = w.bolts.map((b) => ({ name: b.label, detail: FW.boltSqft(b, w.size) + ' sq ft' })).concat(d.garage ? [{ name: 'Garage', detail: 'Panelized' }] : []);
    const photo = view === 'ext';
    let tag = '';
    if (photo && d.brick) tag = m.brickLook < 0 ? 'Brick facade on, picture to come' : m.brickLook === d.look ? 'Brick facade on' : 'Brick facade, shown on another exterior';
    if (view === 'plan') tag = adds.length ? 'Added rooms are placed as a sketch' : w.size.note || '';
    if (view === 'int') tag = 'Color sketch, not your exact kitchen';

    // Steps
    const steps = [['plan', 'Floor plan'], ['size', m.collection === 'Redwood' || !hasSizes ? 'Layout' : 'Size'], ['ext', 'Exterior'], ['int', 'Interior'], ['add', 'Add space'], ['est', 'Estimate']].filter((s) => s[0] !== 'size' || hasSizes || hasLayouts);
    const go = (k) => () => this.setState({ step: k, view: Configure.VIEW[k] }, () => this.goTo(k));
    const after = steps[steps.findIndex((s) => s[0] === step) + 1];
    const quoteHref = 'quote.html' + FW.toQuery(d), n = w.pending.length;

    return {
      name: m.name, collectionTitle: 'The ' + m.collection + ' Collection', intro: c.intro, barTitle: m.name + ', ' + m.collection,
      pageHref: c.page + '?home=' + FW.slug(m.name) + '#home', backLabel: 'Back to the ' + m.collection + ' Collection page',
      collections: Object.keys(FW.collections).map((k) => ({ name: k, href: 'design.html?collection=' + k.toLowerCase(), current: k === m.collection ? 'page' : null })),
      groups, sizes, layouts, hasSizes, hasLayouts, hasSize: hasSizes || hasLayouts, sizeTitle: m.collection === 'Redwood' ? 'Layout' : 'Size',
      looks, brick: toggle('brick', 'Upgrade to a brick facade', 'Swaps the front siding for brick', 'ext'),
      series: Object.keys(FW.finishes).map((k) => ({ label: k + ' Series', cls: k === d.series ? 'is-on' : '', on: yn(k === d.series), pick: () => this.change({ series: k, cabinet: 0, counter: 0 }, 'int') })),
      seriesNote: d.series === 'Summit' && c.series !== 'Summit' ? 'Summit Series upgrade: ' + FW.priceText('summit').replace('Price', 'price') + '.' : '',
      cabinets: swatch(fin.cabinets, 'cabinet'), counters: swatch(fin.counters, 'counter'),
      island: toggle('island', 'Kitchen island', 'Select floor plans only', 'int'),
      cabColor: w.cabinet.color, topColor: w.counter.color, islandOpacity: d.island ? 1 : 0,
      bolts, extras, hasExtras: extras.length > 0, extrasTitle: extras.length > 1 ? 'Garage and ceiling' : 'Garage',
      lines: w.lines.map((l) => ({ label: l.label, value: l.value, cls: l.soon ? 'is-soon' : '' })),
      range: w.range, from: 'From ' + FW.usd(w.low), pending: n ? 'Not in the total yet: ' + w.pending.join(', ') + '.' : '',
      views: [['ext', 'Exterior'], ['plan', 'Floor plan'], ['int', 'Interior']].map(([k, label]) => ({ label, cls: cls('c-view', view === k), on: yn(view === k), pick: () => this.setState({ view: k }) })),
      stageCls: 'c-stage' + (photo ? ' is-photo' : '') + (big ? ' is-big' : ''), isPhoto: photo, isPlan: view === 'plan', isRoom: view === 'int',
      photo: { src: FW.img(w.look.photo), alt: w.look.alt, pos: w.look.pos }, plan: this.plan(m, w.drawings, adds, big && window.innerWidth < window.innerHeight), tag,
      big: yn(big), bigLabel: big ? 'Close' : 'Enlarge', toggleBig: () => this.setState({ big: !big }),
      typeLine: (m.stories === 2 ? 'Two-story home' : 'Single-story home') + (photo ? ', ' + w.look.label.charAt(0).toLowerCase() + w.look.label.slice(1) : ''),
      fig: { beds: w.beds, baths: w.baths, sqft: FW.num(w.sqft), addBeds: w.addBeds ? '+' + w.addBeds : '', addBaths: w.addBaths ? '+' + w.addBaths : '', addSqft: w.addSqft ? '+' + w.addSqft : '' },
      steps: steps.map(([k, label]) => ({ label, cls: cls('c-step', k === step), on: yn(k === step), go: go(k) })),
      nextLabel: after ? 'Next: ' + after[1] : 'Get a quote', next: () => { if (after) go(after[0])(); else location.href = quoteHref; },
      paneRef: (this.paneRef = this.paneRef || ((el) => { this.pane = el; })), onScroll: () => this.scrolled(),
      save: () => this.save(), saveLabel: saved || 'Save design link', reset: () => { this.change(FW.blank(m)); go('plan')(); }, quoteHref
    };
  }
}
/* Which picture each step opens on */
Configure.VIEW = { plan: 'ext', size: 'plan', ext: 'ext', int: 'int', add: 'plan', est: 'ext' };
