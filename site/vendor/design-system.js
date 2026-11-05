/* @ds-bundle: {"format":4,"namespace":"DesignSystem_e190b3","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"CaseCard","sourcePath":"components/case-card/CaseCard.jsx"},{"name":"CaseList","sourcePath":"components/case-row/CaseList.jsx"},{"name":"CaseRow","sourcePath":"components/case-row/CaseRow.jsx"},{"name":"Beam","sourcePath":"components/light/Beam.jsx"},{"name":"LitImage","sourcePath":"components/light/LitImage.jsx"},{"name":"Reveal","sourcePath":"components/light/Reveal.jsx"},{"name":"Accent","sourcePath":"components/type/Accent.jsx"},{"name":"Display","sourcePath":"components/type/Display.jsx"},{"name":"Label","sourcePath":"components/type/Label.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"42a222432357","components/case-card/CaseCard.jsx":"169486e487ac","components/case-row/CaseList.jsx":"6ffda7df7a0c","components/case-row/CaseRow.jsx":"4724c1618fd9","components/light/Beam.jsx":"2cbe74d8adf6","components/light/LitImage.jsx":"6082e2a5bf9e","components/light/Reveal.jsx":"ed08eab2da1d","components/type/Accent.jsx":"1da2d03cfe8c","components/type/Display.jsx":"aa84464419c5","components/type/Label.jsx":"12bfcc22a25d","ui_kits/portfolio/about.jsx":"3766ba50980d","ui_kits/portfolio/app.jsx":"0f1c1e02392e","ui_kits/portfolio/case-page.jsx":"f87c0d1dbcd1","ui_kits/portfolio/cases.js":"6b53427c6945","ui_kits/portfolio/contact.jsx":"b84e847b3919","ui_kits/portfolio/doc-page.js":"f52ae9c02fca","ui_kits/portfolio/hero.jsx":"64083ed8fccf","ui_kits/portfolio/pv-frame.js":"53ada67d3bc2","ui_kits/portfolio/site-header.jsx":"749149c98c55","ui_kits/portfolio/works.jsx":"a5ed86e9a59b"},"inlinedExternals":[],"unexposedExports":[{"name":"getLightMode","sourcePath":"components/light/Beam.jsx"},{"name":"getLightPointer","sourcePath":"components/light/Beam.jsx"},{"name":"readLightVar","sourcePath":"components/light/Beam.jsx"},{"name":"subscribeLight","sourcePath":"components/light/Beam.jsx"}]} */

(() => {

const __ds_ns = (window.DesignSystem_e190b3 = window.DesignSystem_e190b3 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const GLYPH = {
  'arrow-right': '→',
  'arrow-left': '←',
  'arrow-up-right': '↗',
  'arrow-down': '↓',
  'arrow-up': '↑'
};
const DIR = {
  'arrow-right': 'right',
  'arrow-left': 'left',
  'arrow-up-right': 'up-right',
  'arrow-down': 'down',
  'arrow-up': 'up'
};
function Button({
  variant = 'primary',
  size = 'md',
  href,
  icon,
  iconPosition,
  disabled = false,
  block = false,
  type = 'button',
  children,
  className = '',
  ...rest
}) {
  const cls = ['luch-btn', `luch-btn--${variant}`, variant !== 'link' && size !== 'md' && `luch-btn--${size}`, block && 'luch-btn--block', className].filter(Boolean).join(' ');
  const pos = iconPosition || (icon === 'arrow-left' ? 'start' : 'end');
  const glyph = icon ? /*#__PURE__*/React.createElement("span", {
    className: "luch-btn__icon",
    "data-dir": DIR[icon],
    "aria-hidden": "true"
  }, GLYPH[icon] || icon) : null;
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, pos === 'start' && glyph, /*#__PURE__*/React.createElement("span", null, children), pos === 'end' && glyph);
  if (href) {
    return /*#__PURE__*/React.createElement("a", _extends({
      className: cls,
      href: disabled ? undefined : href,
      "aria-disabled": disabled || undefined
    }, rest), content);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: cls,
    disabled: disabled
  }, rest), content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/case-row/CaseList.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function CaseList({
  children,
  className = '',
  ...rest
}) {
  const items = React.Children.toArray(children);
  return /*#__PURE__*/React.createElement("ul", _extends({
    className: ['luch-case-list', className].filter(Boolean).join(' ')
  }, rest), items.map((child, i) => /*#__PURE__*/React.createElement("li", {
    key: child.key ?? i
  }, child)));
}
Object.assign(__ds_scope, { CaseList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/case-row/CaseList.jsx", error: String((e && e.message) || e) }); }

// components/light/Beam.jsx
try { (() => {
const {
  useEffect,
  useLayoutEffect,
  useRef
} = React;
/* Общий «двигатель» света: один rAF-цикл на страницу, курсор + скролл. */
const subs = new Set();
const pointer = {
  x: 0,
  y: 0,
  has: false
};
let raf = 0;
function loop() {
  raf = 0;
  let again = false;
  subs.forEach(fn => {
    if (fn()) again = true;
  });
  if (again) raf = requestAnimationFrame(loop);
}
function kick() {
  if (!raf) raf = requestAnimationFrame(loop);
}
function onMove(e) {
  if (e.pointerType === 'touch') return;
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.has = true;
  kick();
}
function onOut(e) {
  if (!e.relatedTarget) {
    pointer.has = false;
    kick();
  }
}
function bind(on) {
  const m = on ? 'addEventListener' : 'removeEventListener';
  window[m]('pointermove', onMove, {
    passive: true
  });
  document[m]('mouseout', onOut);
  window[m]('scroll', kick, {
    passive: true,
    capture: true
  });
  window[m]('resize', kick);
}
function subscribeLight(fn) {
  if (typeof window === 'undefined') return () => {};
  if (subs.size === 0) bind(true);
  subs.add(fn);
  kick();
  return () => {
    subs.delete(fn);
    if (subs.size === 0) bind(false);
  };
}
function getLightPointer() {
  return pointer;
}
function getLightMode() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'static';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'static';
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches ? 'cursor' : 'scroll';
}
function readLightVar(el, name, fallback) {
  const v = parseFloat(getComputedStyle(el).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
}
function Beam({
  fixed = false,
  follow = true,
  shape = 'spot',
  cone,
  restX = 0.68,
  restY = 0.32,
  intensity,
  size,
  className = '',
  style
}) {
  const rootRef = useRef(null);
  const spotRef = useRef(null);
  const coneRef = useRef(null);
  const showCone = cone ?? shape === 'lamp';
  const place = (x, y) => {
    if (spotRef.current) spotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    if (coneRef.current) coneRef.current.style.transform = `translate3d(${x}px, 0, 0) translateX(-50%)`;
  };
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    place(root.offsetWidth * restX, root.offsetHeight * restY);
  }, [restX, restY, showCone]);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const mode = getLightMode();
    const rest = () => ({
      x: root.offsetWidth * restX,
      y: root.offsetHeight * restY
    });
    if (!follow || mode !== 'cursor') {
      const sync = () => {
        const p = rest();
        place(p.x, p.y);
      };
      sync();
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
      if (ro) ro.observe(root);
      return () => {
        if (ro) ro.disconnect();
      };
    }
    const k = readLightVar(root, '--beam-follow', 0.12);
    const kBack = readLightVar(root, '--beam-return', 0.04);
    const start = rest();
    const pos = {
      x: start.x,
      y: start.y
    };
    return subscribeLight(() => {
      const r = root.getBoundingClientRect();
      const w = root.offsetWidth || 1;
      const h = root.offsetHeight || 1;
      const sx = r.width / w || 1;
      const sy = r.height / h || 1;
      const p = getLightPointer();
      const inside = p.has && p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
      const tx = inside ? (p.x - r.left) / sx : w * restX;
      const ty = inside ? (p.y - r.top) / sy : h * restY;
      const f = inside ? k : kBack;
      pos.x += (tx - pos.x) * f;
      pos.y += (ty - pos.y) * f;
      place(pos.x, pos.y);
      return Math.abs(tx - pos.x) > 0.3 || Math.abs(ty - pos.y) > 0.3;
    });
  }, [follow, restX, restY, showCone]);
  const vars = {};
  if (intensity != null) vars['--beam-intensity'] = intensity;
  if (size != null) vars['--beam-size'] = typeof size === 'number' ? `${size}px` : size;
  const cls = ['luch-beam', fixed && 'luch-beam--fixed', shape === 'lamp' && 'luch-beam--lamp', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("div", {
    ref: rootRef,
    className: cls,
    style: {
      ...vars,
      ...style
    },
    "aria-hidden": "true"
  }, showCone && /*#__PURE__*/React.createElement("div", {
    ref: coneRef,
    className: "luch-beam__cone"
  }), /*#__PURE__*/React.createElement("div", {
    ref: spotRef,
    className: "luch-beam__spot"
  }));
}
Object.assign(__ds_scope, { subscribeLight, getLightPointer, getLightMode, readLightVar, Beam });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/light/Beam.jsx", error: String((e && e.message) || e) }); }

// components/light/LitImage.jsx
try { (() => {
const {
  useEffect,
  useRef,
  useState
} = React;
function LitImage({
  src,
  alt = '',
  ratio = '4 / 3',
  fit = 'cover',
  position = '50% 50%',
  lit = false,
  reach,
  placeholder = 'Работа появится здесь',
  className = '',
  style
}) {
  const ref = useRef(null);
  const [mode, setMode] = useState('cursor');
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const m = __ds_scope.getLightMode();
    setMode(m);
    if (m === 'static') return undefined;
    if (m === 'scroll') {
      return __ds_scope.subscribeLight(() => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const d = Math.abs(r.top + r.height / 2 - vh * 0.45) / (vh * 0.55);
        el.style.setProperty('--lit-o', Math.max(0, Math.min(1, 1.2 - d)).toFixed(3));
        return false;
      });
    }
    const k = __ds_scope.readLightVar(el, '--beam-follow', 0.12);
    const s = {
      x: null,
      y: null
    };
    return __ds_scope.subscribeLight(() => {
      const p = __ds_scope.getLightPointer();
      if (!p.has) {
        el.style.setProperty('--lit-o', '0');
        return false;
      }
      if (s.x === null) {
        s.x = p.x;
        s.y = p.y;
      }
      s.x += (p.x - s.x) * k;
      s.y += (p.y - s.y) * k;
      const r = el.getBoundingClientRect();
      const sx = r.width / (el.offsetWidth || 1) || 1;
      const sy = r.height / (el.offsetHeight || 1) || 1;
      el.style.setProperty('--lx', `${((s.x - r.left) / sx).toFixed(1)}px`);
      el.style.setProperty('--ly', `${((s.y - r.top) / sy).toFixed(1)}px`);
      el.style.setProperty('--lit-o', '1');
      return Math.abs(p.x - s.x) > 0.3 || Math.abs(p.y - s.y) > 0.3;
    });
  }, []);
  const vars = {
    '--lit-ratio': ratio,
    '--lit-fit': fit,
    '--lit-pos': position
  };
  if (reach != null) vars['--lit-reach'] = typeof reach === 'number' ? `${reach}px` : reach;
  const cls = ['luch-lit', `luch-lit--${mode}`, lit && 'luch-lit--lit', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    className: cls,
    style: {
      ...vars,
      ...style
    }
  }, src ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    className: "luch-lit__img luch-lit__base",
    src: src,
    alt: alt,
    decoding: "async",
    draggable: "false"
  }), /*#__PURE__*/React.createElement("img", {
    className: "luch-lit__img luch-lit__glow",
    src: src,
    alt: "",
    "aria-hidden": "true",
    decoding: "async",
    draggable: "false"
  })) : /*#__PURE__*/React.createElement("span", {
    className: "luch-lit__empty"
  }, placeholder));
}
Object.assign(__ds_scope, { LitImage });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/light/LitImage.jsx", error: String((e && e.message) || e) }); }

// components/case-card/CaseCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useRef
} = React;
function CaseCard({
  number,
  category,
  title,
  description,
  image,
  imageAlt,
  imageRatio = '16 / 10',
  imagePosition,
  linkLabel = 'Смотреть кейс',
  meta,
  size = 'lg',
  href,
  onClick,
  className = '',
  style,
  ...rest
}) {
  const ref = useRef(null);
  const Tag = href ? 'a' : onClick ? 'button' : 'article';
  const interactive = Tag !== 'article';
  const onMove = e => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const k = el.offsetWidth / (r.width || 1);
    el.style.setProperty('--mx', `${(e.clientX - r.left) * k}px`);
    el.style.setProperty('--my', `${(e.clientY - r.top) * k}px`);
  };
  const cls = ['luch-glass', 'luch-case-card', `luch-case-card--${size}`, className].filter(Boolean).join(' ');
  const label = [number, category].filter(Boolean).join(' — ');
  const props = href ? {
    href,
    onClick
  } : onClick ? {
    type: 'button',
    onClick
  } : {};
  return /*#__PURE__*/React.createElement(Tag, _extends({
    ref: ref,
    className: cls,
    style: style,
    onMouseMove: interactive ? onMove : undefined
  }, props, rest), image && /*#__PURE__*/React.createElement("span", {
    className: "luch-case-card__media"
  }, /*#__PURE__*/React.createElement(__ds_scope.LitImage, {
    src: image,
    alt: imageAlt || '',
    ratio: imageRatio,
    position: imagePosition
  })), label && /*#__PURE__*/React.createElement("span", {
    className: "luch-label luch-label--beam luch-case-card__label"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "luch-case-card__title"
  }, title), description && /*#__PURE__*/React.createElement("span", {
    className: "luch-case-card__desc"
  }, description), /*#__PURE__*/React.createElement("span", {
    className: "luch-case-card__gap"
  }), /*#__PURE__*/React.createElement("span", {
    className: "luch-case-card__foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "luch-label luch-label--primary luch-case-card__link"
  }, linkLabel, /*#__PURE__*/React.createElement("span", {
    className: "luch-case-card__arrow",
    "aria-hidden": "true"
  }, "\u2192")), meta && /*#__PURE__*/React.createElement("span", {
    className: "luch-label luch-label--sm"
  }, meta)));
}
Object.assign(__ds_scope, { CaseCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/case-card/CaseCard.jsx", error: String((e && e.message) || e) }); }

// components/case-row/CaseRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
function CaseRow({
  number,
  title,
  category,
  tags,
  year,
  image,
  imageAlt,
  imagePosition,
  placeholder,
  active = false,
  href,
  onClick,
  className = '',
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const Tag = href ? 'a' : 'button';
  const cls = ['luch-case-row', active && 'luch-case-row--active', className].filter(Boolean).join(' ');
  const tagLine = Array.isArray(tags) ? tags.join(' · ') : tags;
  const onMove = e => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${(e.clientX - r.left) * (el.offsetWidth / (r.width || 1))}px`);
  };
  const props = href ? {
    href
  } : {
    type: 'button'
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onFocus: () => setHover(true),
    onBlur: () => setHover(false),
    onMouseMove: onMove
  }, props, rest), /*#__PURE__*/React.createElement("span", {
    className: "luch-case-row__inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "luch-case-row__num"
  }, number), /*#__PURE__*/React.createElement("span", {
    className: "luch-case-row__title"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "luch-case-row__meta"
  }, category && /*#__PURE__*/React.createElement("span", {
    className: "luch-label luch-label--primary"
  }, category), tagLine && /*#__PURE__*/React.createElement("span", {
    className: "luch-label luch-label--sm"
  }, tagLine)), (image !== undefined || placeholder) && /*#__PURE__*/React.createElement("span", {
    className: "luch-case-row__media"
  }, /*#__PURE__*/React.createElement(__ds_scope.LitImage, {
    src: image,
    alt: imageAlt || '',
    position: imagePosition,
    lit: hover || active,
    placeholder: placeholder
  })), /*#__PURE__*/React.createElement("span", {
    className: "luch-case-row__end"
  }, year && /*#__PURE__*/React.createElement("span", {
    className: "luch-label luch-label--sm"
  }, year), /*#__PURE__*/React.createElement("span", {
    className: "luch-case-row__arrow",
    "aria-hidden": "true"
  }, "\u2192"))));
}
Object.assign(__ds_scope, { CaseRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/case-row/CaseRow.jsx", error: String((e && e.message) || e) }); }

// components/light/Reveal.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useEffect,
  useRef,
  useState
} = React;
function canReveal() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return false;
  if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return false;
  return !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function Reveal({
  as: Tag = 'div',
  delay = 0,
  threshold = 0.15,
  children,
  className = '',
  style,
  ...rest
}) {
  const ref = useRef(null);
  const [armed] = useState(canReveal);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!armed) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    let done = false;
    let timer = 0;
    const show = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      io.disconnect();
      setShown(true);
    };
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) show();
    }, {
      threshold,
      rootMargin: '0px 0px -6% 0px'
    });
    io.observe(el);
    const r = el.getBoundingClientRect();
    if (r.top < (window.innerHeight || 0) && r.bottom > 0) timer = setTimeout(show, 700 + delay);
    return () => {
      done = true;
      clearTimeout(timer);
      io.disconnect();
    };
  }, [armed, threshold, delay]);
  const cls = ['luch-reveal', armed && 'is-armed', shown && 'is-shown', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    ref: ref,
    className: cls,
    style: {
      transitionDelay: delay ? `${delay}ms` : undefined,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Reveal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/light/Reveal.jsx", error: String((e && e.message) || e) }); }

// components/type/Accent.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Accent({
  as: Tag = 'span',
  children,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: ['luch-accent', className].filter(Boolean).join(' ')
  }, rest), children);
}
Object.assign(__ds_scope, { Accent });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/type/Accent.jsx", error: String((e && e.message) || e) }); }

// components/type/Display.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Display({
  as: Tag = 'h2',
  size = 'lg',
  children,
  className = '',
  ...rest
}) {
  const cls = ['luch-display', `luch-display--${size}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Display });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/type/Display.jsx", error: String((e && e.message) || e) }); }

// components/type/Label.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Label({
  as: Tag = 'span',
  tone = 'secondary',
  size = 'md',
  children,
  className = '',
  ...rest
}) {
  const cls = ['luch-label', tone !== 'secondary' && `luch-label--${tone}`, size === 'sm' && 'luch-label--sm', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Label });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/type/Label.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/about.jsx
try { (() => {
function About() {
  const {
    Beam,
    Reveal,
    Display,
    Label
  } = window.DesignSystem_e190b3;
  const services = ['Брендинг', 'Меню и полиграфия', 'Баннеры и SMM', 'Карточки товаров', 'Презентации', 'Сайты', 'Моушн'];
  const tools = ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'ИИ-инструменты'];
  return /*#__PURE__*/React.createElement("section", {
    className: "luch-stage kit-section kit-about",
    id: "about",
    "data-screen-label": "\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u2014 \u043E\u0431\u043E \u043C\u043D\u0435"
  }, /*#__PURE__*/React.createElement("div", {
    className: "luch-container kit-about__in"
  }, /*#__PURE__*/React.createElement(Reveal, {
    className: "kit-portrait kit-about__fig"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kit-portrait__light"
  }, /*#__PURE__*/React.createElement(Beam, {
    follow: false,
    restX: 0.485,
    restY: 0.365,
    intensity: 0.9
  })), /*#__PURE__*/React.createElement("img", {
    className: "kit-portrait__img",
    src: window.LUCH_PHOTOS + 'maxim-cutout.png',
    alt: "\u041C\u0430\u043A\u0441\u0438\u043C \u041A\u0438\u0440\u0441\u0430\u043D\u043E\u0432",
    draggable: "false"
  })), /*#__PURE__*/React.createElement("div", {
    className: "kit-about__title"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Display, {
    size: "lg"
  }, "\u041E\u0431\u043E \u043C\u043D\u0435"))), /*#__PURE__*/React.createElement("div", {
    className: "kit-about__rule",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "kit-about__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kit-about__cols"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, "\u0427\u0442\u043E \u0434\u0435\u043B\u0430\u044E"), /*#__PURE__*/React.createElement("ul", {
    className: "kit-list"
  }, services.map(s => /*#__PURE__*/React.createElement("li", {
    key: s
  }, s)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Label, null, "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B"), /*#__PURE__*/React.createElement("ul", {
    className: "kit-list"
  }, tools.map(s => /*#__PURE__*/React.createElement("li", {
    key: s
  }, s))))))));
}
Object.assign(window, {
  About
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/about.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/app.jsx
try { (() => {
const KIT_SECTIONS = ['top', 'works', 'about', 'contact'];

/* Адрес — источник правды: #works, #about, #contact, #case-<id>. Ссылки открываются напрямую, «Назад» работает. */
function parseKitHash() {
  const h = decodeURIComponent((window.location.hash || '').slice(1));
  const m = h.match(/^case-([\w-]+)$/);
  if (m && window.LUCH_CASES.some(c => c.id === m[1])) return {
    route: {
      page: 'case',
      id: m[1]
    },
    section: null
  };
  return {
    route: {
      page: 'home'
    },
    section: KIT_SECTIONS.indexOf(h) > 0 ? h : null
  };
}
function PortfolioApp() {
  const cases = window.LUCH_CASES;
  const initial = React.useMemo(parseKitHash, []);
  const [route, setRoute] = React.useState(initial.route);
  const [scrolled, setScrolled] = React.useState(false);
  const [showCta, setShowCta] = React.useState(false);
  const [active, setActive] = React.useState('works');
  const pending = React.useRef(initial.section);
  const firstRun = React.useRef(true);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollToId = (id, instant) => {
    const el = id === 'top' ? null : document.getElementById(id);
    const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
    window.scrollTo({
      top,
      behavior: reduce || instant ? 'auto' : 'smooth'
    });
  };
  React.useEffect(() => {
    const id = pending.current;
    const instant = firstRun.current;
    firstRun.current = false;
    pending.current = null;
    if (id) requestAnimationFrame(() => scrollToId(id, instant));else if (!instant) window.scrollTo(0, 0);
  }, [route]);
  React.useEffect(() => {
    const onPop = () => {
      const p = parseKitHash();
      pending.current = p.section;
      setRoute(p.route);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const hero = document.getElementById('top');
      setShowCta(route.page === 'case' || (hero ? y > hero.offsetHeight * 0.6 : y > 160));
      if (route.page !== 'home') {
        setActive('works');
        return;
      }
      let cur = 'works';
      ['works', 'about', 'contact'].forEach(sid => {
        const el = document.getElementById(sid);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = sid;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route]);
  const goSection = id => {
    window.history.pushState(null, '', id === 'top' ? window.location.pathname + window.location.search : '#' + id);
    if (route.page === 'home' || id === 'contact') {
      scrollToId(id);
      return;
    }
    pending.current = id === 'top' ? null : id;
    setRoute({
      page: 'home'
    });
  };
  const openCase = id => {
    window.history.pushState(null, '', '#case-' + id);
    setRoute({
      page: 'case',
      id
    });
  };
  const idx = route.page === 'case' ? cases.findIndex(c => c.id === route.id) : -1;
  return /*#__PURE__*/React.createElement("div", {
    className: "kit"
  }, /*#__PURE__*/React.createElement(SiteHeader, {
    active: active,
    scrolled: scrolled,
    showCta: showCta,
    onNav: goSection,
    onHome: () => goSection('top'),
    onContact: () => goSection('contact')
  }), route.page === 'case' && idx >= 0 ? /*#__PURE__*/React.createElement(CasePage, {
    key: route.id,
    data: cases[idx],
    next: cases[(idx + 1) % cases.length],
    onBack: () => goSection('works'),
    onOpenCase: openCase
  }) : /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, {
    onContact: () => goSection('contact'),
    onWorks: () => goSection('works'),
    onOpenCase: openCase
  }), /*#__PURE__*/React.createElement(Works, {
    cases: cases,
    onOpenCase: openCase
  }), /*#__PURE__*/React.createElement(About, null)), /*#__PURE__*/React.createElement(Contact, {
    onTop: () => {
      if (route.page === 'home') window.history.replaceState(null, '', window.location.pathname + window.location.search);
      window.scrollTo({
        top: 0,
        behavior: reduce ? 'auto' : 'smooth'
      });
    }
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(PortfolioApp, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/case-page.jsx
try { (() => {
function CasePage({
  data,
  next,
  onBack,
  onOpenCase
}) {
  const {
    Beam,
    Reveal,
    Display,
    Label,
    Button,
    LitImage,
    CaseList,
    CaseRow
  } = window.DesignSystem_e190b3;
  const W = window.LUCH_WORKS;
  const g = data.gallery;
  const galleryCls = ['kit-gallery', g.length === 1 && 'kit-gallery--single', g.length === 0 && 'kit-gallery--empty'].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    className: "luch-stage kit-case-hero",
    "data-screen-label": 'Кейс — ' + data.title
  }, /*#__PURE__*/React.createElement(Beam, {
    restX: 0.76,
    restY: 0.3
  }), /*#__PURE__*/React.createElement("div", {
    className: "luch-container"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    icon: "arrow-left",
    href: "#works",
    onClick: e => {
      e.preventDefault();
      onBack();
    }
  }, "\u0412\u0441\u0435 \u0440\u0430\u0431\u043E\u0442\u044B"), /*#__PURE__*/React.createElement(Label, {
    tone: "beam",
    className: "kit-case-hero__label"
  }, data.number, " \u2014 ", data.category), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Display, {
    as: "h1",
    size: "lg",
    className: "kit-case-hero__title"
  }, data.title)), /*#__PURE__*/React.createElement("div", {
    className: "kit-case-hero__grid"
  }, /*#__PURE__*/React.createElement("p", {
    className: "luch-text-lead kit-case-hero__lead"
  }, data.description)))), /*#__PURE__*/React.createElement("section", {
    className: "luch-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: galleryCls
  }, g.length ? g.map((img, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: img.src,
    delay: i * 80,
    className: "kit-gallery__item"
  }, /*#__PURE__*/React.createElement(LitImage, {
    src: W + img.src,
    alt: img.alt,
    ratio: img.ratio,
    reach: "clamp(260px, 30vw, 560px)"
  }))) : /*#__PURE__*/React.createElement("div", {
    className: "kit-gallery__item"
  }, /*#__PURE__*/React.createElement(LitImage, {
    placeholder: data.placeholder,
    ratio: "16 / 9"
  })))), data.insert && /*#__PURE__*/React.createElement("section", {
    className: "luch-container kit-insert",
    "aria-label": "\u041B\u0438\u0447\u043D\u0430\u044F \u0432\u0441\u0442\u0430\u0432\u043A\u0430"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kit-insert__in"
  }, /*#__PURE__*/React.createElement(Reveal, {
    className: "kit-insert__media"
  }, /*#__PURE__*/React.createElement(LitImage, {
    src: window.LUCH_PHOTOS + data.insert.src,
    alt: data.insert.alt,
    ratio: "3 / 4",
    position: "50% 0%"
  })), /*#__PURE__*/React.createElement("p", {
    className: "luch-text-lead kit-insert__caption"
  }, data.insert.caption))), /*#__PURE__*/React.createElement("section", {
    className: "luch-container kit-next"
  }, /*#__PURE__*/React.createElement(Label, {
    className: "kit-next__label"
  }, "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u0435\u0439\u0441"), /*#__PURE__*/React.createElement(CaseList, null, /*#__PURE__*/React.createElement(CaseRow, {
    number: next.number,
    title: next.title,
    category: next.category,
    tags: next.tags,
    image: next.cover ? W + next.cover : undefined,
    imageAlt: next.coverAlt,
    imagePosition: next.coverPos,
    placeholder: next.placeholder,
    href: '#case-' + next.id,
    onClick: e => {
      e.preventDefault();
      onOpenCase(next.id);
    }
  }))));
}
Object.assign(window, {
  CasePage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/case-page.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/cases.js
try { (() => {
/* Данные кейсов. Изображения работ вырезаны из works-board.jpg (~420 px по ширине) — замените оригиналами.
   Порядок: первыми идут разные направления. tags — только состав работы, который не повторяет рубрику. */
window.LUCH_WORKS = '../../assets/works/';
window.LUCH_PHOTOS = '../../assets/photos/';
window.LUCH_CASES = [{
  id: 'nocturne',
  number: '01',
  title: 'Nocturne',
  category: 'Фирменный стиль',
  tags: ['Логотип', 'Вывеска', 'Меню', 'Упаковка'],
  description: 'Фирменный стиль музыкального бара: логотип, вывеска, меню, упаковка.',
  cover: 'nocturne-sign.png',
  coverAlt: 'Вывеска Nocturne',
  gallery: [{
    src: 'nocturne-sign.png',
    ratio: '3 / 2',
    alt: 'Вывеска Nocturne'
  }, {
    src: 'nocturne-banner.png',
    ratio: '3 / 2',
    alt: 'Баннер Nocturne для подписчиков'
  }]
}, {
  id: 'ton',
  number: '02',
  title: 'TON Production',
  category: 'SMM-карусели',
  tags: [],
  description: 'Карусели для продакшн-агентства TON Production.',
  cover: 'ton-carousel.png',
  coverPos: '50% 18%',
  coverAlt: 'Карусель TON Production',
  gallery: [{
    src: 'ton-carousel.png',
    ratio: '4 / 5',
    alt: 'Карусель TON Production'
  }]
}, {
  id: 'book',
  number: '03',
  title: 'Инфографика для книги',
  category: 'Карточки товара',
  tags: ['Инфографика'],
  description: 'Карточки товара с инфографикой для книги.',
  cover: 'book-infographic.png',
  coverPos: '50% 58%',
  coverAlt: 'Карточка книги с инфографикой',
  gallery: [{
    src: 'book-infographic.png',
    ratio: '3 / 4',
    alt: 'Карточка книги с инфографикой'
  }]
}, {
  id: 'crsh',
  number: '04',
  title: 'CRSH Loaded Fries',
  category: 'Бренд стритфуда',
  tags: ['Логотип', 'Упаковка', 'Вывеска', 'Мерч'],
  description: 'Бренд стритфуда: логотип, упаковка, вывеска, меню, стикеры и мерч.',
  cover: 'crsh-identity.png',
  coverAlt: 'Фирменный стиль CRSH',
  gallery: [{
    src: 'crsh-identity.png',
    ratio: '3 / 2',
    alt: 'Фирменный стиль CRSH'
  }, {
    src: 'crsh-logo.png',
    ratio: '2 / 1',
    alt: 'Логотип CRSH'
  }]
}, {
  id: 'bezdna',
  number: '05',
  title: 'Бездна',
  category: 'Баннеры и меню',
  tags: [],
  description: 'Баннеры и меню для бара «Бездна».',
  cover: 'bezdna-banner.png',
  coverPos: '50% 62%',
  coverAlt: 'Баннер бара «Бездна»',
  gallery: [{
    src: 'bezdna-banner.png',
    ratio: '1 / 1',
    alt: 'Баннер бара «Бездна»'
  }, {
    src: 'bezdna-menu.png',
    ratio: '420 / 298',
    alt: 'Меню бара «Бездна»'
  }],
  insert: {
    src: 'maxim-bezdna-bar.jpg',
    alt: 'Максим за стойкой бара «Бездна»',
    caption: 'За стойкой «Бездны» — бара, для которого я делал баннеры и меню.'
  }
}, {
  id: 'motion',
  number: '06',
  title: 'Моушн-ролики',
  category: 'Моушн',
  tags: [],
  description: 'Моушн-ролики.',
  cover: null,
  placeholder: 'Превью ролика',
  gallery: []
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/cases.js", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/contact.jsx
try { (() => {
function Contact({
  onTop
}) {
  const {
    Beam,
    Reveal,
    Display,
    Accent,
    Button,
    Label
  } = window.DesignSystem_e190b3;
  const [lit, setLit] = React.useState(false);
  const timer = React.useRef(0);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const ping = () => {
    setLit(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLit(false), 1600);
  };
  return /*#__PURE__*/React.createElement("section", {
    className: "luch-stage kit-section kit-contact",
    id: "contact",
    "data-screen-label": "\u041A\u043E\u043D\u0442\u0430\u043A\u0442"
  }, /*#__PURE__*/React.createElement(Beam, {
    restX: 0.5,
    restY: 0.42,
    intensity: 0.85
  }), /*#__PURE__*/React.createElement("div", {
    className: "luch-container kit-contact__in"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Display, {
    size: "xl"
  }, "\u0415\u0441\u0442\u044C", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement(Accent, null, "\u0437\u0430\u0434\u0430\u0447\u0430"), "?")), /*#__PURE__*/React.createElement("p", {
    className: "luch-text-lead kit-contact__lead"
  }, "\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435, \u0447\u0442\u043E \u043D\u0443\u0436\u043D\u043E \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0438 \u043A \u043A\u0430\u043A\u043E\u043C\u0443 \u0441\u0440\u043E\u043A\u0443."), /*#__PURE__*/React.createElement("div", {
    className: "kit-actions"
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    icon: "arrow-up-right",
    onClick: ping
  }, "\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: 'kit-note' + (lit ? ' is-lit' : '')
  }, "\u0421\u0441\u044B\u043B\u043A\u0430 \u0434\u043B\u044F \u0441\u0432\u044F\u0437\u0438 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u0430 \u2014 \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043C\u0435\u0441\u0441\u0435\u043D\u0434\u0436\u0435\u0440 \u0438\u043B\u0438 \u043F\u043E\u0447\u0442\u0443")), /*#__PURE__*/React.createElement("footer", {
    className: "kit-footer"
  }, /*#__PURE__*/React.createElement(Label, {
    tone: "primary"
  }, "\u041C\u0430\u043A\u0441\u0438\u043C \u041A\u0438\u0440\u0441\u0430\u043D\u043E\u0432"), /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    icon: "arrow-up",
    href: "#top",
    onClick: e => {
      e.preventDefault();
      onTop();
    }
  }, "\u041D\u0430\u0432\u0435\u0440\u0445"))));
}
Object.assign(window, {
  Contact
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/doc-page.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).
/* BEGIN USAGE */
/**
 * <doc-page> — paged-document shell for printable HTML.
 *
 * FIRST, decide how the document paginates — up front, before building:
 *
 * - FLOWING document (the default): write the whole document as one
 *   normal HTML flow inside <doc-page>; the browser's print engine
 *   splits it onto pages at export. Use for long-form documents with a
 *   single text flow: reports, memos, letters, essays.
 * - EXPLICIT pagination: a fixed set of pre-paginated pages, one
 *   <section class="page"> child per page. Use when the user asks for a
 *   specific page count, or the design implies one: a one-page resume, a
 *   two-sided flier, a poster, a certificate, a brochure — any richly
 *   laid-out document without a single text flow.
 * - If in doubt, ask the user as part of the build.
 *
 * PAGE SIZING — paper differs by country (letter vs A4), so the printed
 * sheet is not one fixed truth:
 * - FLOWING documents pin NO paper size: the print engine paginates
 *   onto the user's real paper, and the content reflows to it.
 * - EXPLICITLY PAGINATED documents print each page at a FIXED page box
 *   with overflow hidden — letter by default, size="a4" for a clearly
 *   metric user, the user's chosen paper when they export. Design each
 *   page to FILL that box, fitting letter and A4 alike without overlap.
 * - width/height pin an explicit fixed size, ONLY when the user gives
 *   one.
 * Never write your own @page rule or hard-code paper dimensions in the
 * content.
 *
 * Sizing modes (attributes):
 *   (none)                      — portrait: flowing docs use the user's
 *           paper; explicitly paginated pages use the named size box
 *           (letter unless size="a4")
 *   orientation="landscape"     — the same, landscape
 *   width / height              — explicit fixed size, ONLY when the user
 *           gives one (e.g. width="22in" height="30in" for a 22×30
 *           poster): the page IS the design's size, printed at true
 *           dimensions (or scaled onto the user's paper at print time).
 *           Any absolute CSS length: px/in/mm/cm/pt/pc.
 * The component announces the chosen mode to the host app at runtime (a
 * meta tag it injects), so the print path can inject the user's true
 * paper size.
 *
 * On screen the document renders on a desk background: a flowing
 * document as one tall scrolling sheet (Google Docs' pageless view);
 * explicitly paginated documents as one card per page.
 *
 * EXPLICIT pagination usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page>
 *     <section class="page" id="p1">…one page's design…</section>
 *     <section class="page" id="p2">…</section>
 *   </doc-page>
 *   <script src="doc-page.js"></script>
 * How the page box works, concretely: each .page prints as ONE full-bleed
 * sheet at a FIXED physical size — letter by default (set size="a4" for
 * a clearly metric user), the user's chosen paper when they export —
 * with overflow hidden. Nothing scrolls and nothing reflows onto a next
 * sheet: content that misses the box is CLIPPED. Design each page to
 * FILL that page box, and to fit it — letter and A4 alike — without
 * overlap. Each page is a size container; don't size anything in
 * viewport units (they track the window, not the page), and never set
 * width or height on the .page section itself (the component sizes the
 * page box; an authored height like 100% is meaningless at print and is
 * overridden). The component owns the page box, the screen card chrome,
 * and the page breaks (never add your own break-before/after). Don't mix
 * .page sections with flowing content or header/footer slots in the same
 * document.
 *
 * FLOWING usage:
 *   <style>doc-page:not(:defined){visibility:hidden}</style>
 *   <doc-page margin="0.75in">
 *     <h1>Title</h1>
 *     <p>…body…</p>
 *   </doc-page>
 *   <script src="doc-page.js"></script>
 * There is no manual page-splitting — the browser's print engine
 * paginates at export. Standard break-hygiene rules (`break-inside:
 * avoid` on figures, code blocks, images and table rows; `orphans/
 * widows: 3`) are applied so paragraphs and groups split cleanly. On
 * screen and at print, headings default to `text-wrap: balance` and
 * body text to `text-wrap: pretty`; the defaults have zero specificity,
 * so any text-wrap you declare wins.
 *
 * Other attributes:
 *   size    — letter | a4 | legal (default letter). Flowing documents:
 *           preview proportion only — it does NOT pin their printed
 *           paper (the print dialog's paper governs); leave it alone
 *           there. Explicitly paginated documents: it sets the page box
 *           the cards and the pinned @page share (the export dialog's
 *           choice overrides both at print) — set size="a4" for a
 *           clearly metric user. Scaled-fit: names the sheet the fit is
 *           computed against, same a4-for-metric-users advice.
 *   content-width / content-height — the design's own fixed dimensions
 *           (CSS lengths), for scaling a fixed-size design ONTO the
 *           named sheet: content lays out at exactly this size, and the
 *           component scales it to fit that sheet's printable area
 *           (centered horizontally, top-aligned; the export dialog
 *           re-fits to the user's actual paper choice where available).
 *           Both must be set; they do not change the page box. For pages
 *           WITHOUT running header/footer slots.
 *   margin  — printable inset on every page of a FLOWING document
 *           (default 0.75in); margin="0" makes pages full-bleed.
 *           Explicitly paginated pages are always full-bleed.
 *
 * Running header/footer (flowing documents only): give an element
 * `slot="header"` or `slot="footer"` and it repeats on every printed
 * page via `position: fixed`. To keep body text from sliding under it,
 * the component prints inside a single-cell table whose <thead>/<tfoot>
 * are spacers sized to the header/footer height — browsers repeat
 * thead/tfoot on every page, so each sheet's content starts below the
 * header and ends above the footer. On screen the header/footer render
 * once at the top/bottom of the sheet.
 *
 * At print the component injects `@page { margin: 0 }` (which leaves
 * Chrome no margin box to draw its date/URL/page-count header in) and
 * moves the visual margin onto the sheet's own padding. It also marks
 * the document as owning its print CSS (a
 * `meta[name="omelette-owns-print"]` it injects at runtime), so the
 * PDF export never injects page-geometry CSS of its own on top.
 *
 * Print best practices for the content you author:
 * - Multi-column text: use CSS columns (`column-count` +
 *   `column-gap`), never side-by-side flex/grid columns — only real
 *   CSS columns flow and break across pages. `column-span: all` lets
 *   a heading span the columns; `hyphens: auto` (needs `lang` on
 *   the html element) keeps narrow columns readable.
 * - Page breaks in flowing documents: `break-before: page` on an
 *   element that must start a new page (a chapter, an appendix). Add
 *   your own kept-together blocks (callouts, stat tiles, cards) to a
 *   `break-inside: avoid` rule, and keep each one shorter than a page.
 * - Extend `orphans: 3; widows: 3` to any custom text blocks you add
 *   (p and li are covered by default).
 * - Give long tables a <thead> — browsers repeat it on every printed
 *   page.
 * - No `position: fixed`/`sticky` and no viewport units in content:
 *   fixed elements stamp every printed page (running headers/footers go
 *   in the component's slots) and `100vh` mis-sizes at print.
 *
 * Author content as static HTML so the user can click-to-edit any text
 * directly. Do not set width/padding/background on the document body —
 * the component owns the sheet box.
 */
/* END USAGE */

(() => {
  const PAPER = {
    letter: ['8.5in', '11in'],
    a4: ['210mm', '297mm'],
    legal: ['8.5in', '14in']
  };
  const CSS_LENGTH = /^\d+(\.\d+)?(px|in|mm|cm|pt|pc)$/;
  // Unitless "0" is a valid CSS length and the natural way to write
  // margin="0"; normalise it to 0px so max()/calc() (which reject a bare
  // number) keep working.
  const safeLen = (v, fb) => {
    v = (v || '').trim();
    return v === '0' ? '0px' : CSS_LENGTH.test(v) ? v : fb;
  };
  // WebKit (Safari and every iOS browser shell) never repeats a table's
  // thead/tfoot on printed pages (WebKit bug 17205), so the spacer-borne
  // vertical margins of a FLOWING document reach only the first page
  // there. Engine check, not browser check: vendor is 'Apple Computer,
  // Inc.' exactly for WebKit and 'Google Inc.' for Blink.
  const WK_PRINT = /apple/i.test(navigator.vendor || '');
  // CSS length → px number (CSS absolute units are exact: 1in = 96px).
  // Returns NaN for anything safeLen would reject — callers gate on it.
  const PX_PER = {
    px: 1,
    in: 96,
    mm: 96 / 25.4,
    cm: 96 / 2.54,
    pt: 96 / 72,
    pc: 16
  };
  const toPx = v => {
    const m = /^(\d+(?:\.\d+)?)(px|in|mm|cm|pt|pc)$/.exec((v || '').trim());
    return m ? parseFloat(m[1]) * PX_PER[m[2]] : NaN;
  };
  const stylesheet = `
    :host {
      position: relative;
      display: block;
      /* When the viewport is narrower than the page, grow to wrap the
       * sheet (plus this padding) instead of staying viewport-width, so
       * the desk background and right margin reach the sheet's far edge
       * in the horizontal scroll. */
      min-width: max-content;
      min-height: 100vh;
      background: #f5f5f4;
      padding: 48px 24px;
      box-sizing: border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      --doc-page-w: 8.5in;
      --doc-page-h: 11in;
      --doc-page-margin: 0.75in;
      --doc-hdr-h: 0px;
      --doc-ftr-h: 0px;
      --doc-hdr-pad: 0px;
      --doc-ftr-pad: 0px;
    }
    .sheet {
      width: var(--doc-page-w);
      margin: 0 auto;
      background: #fff;
      box-shadow: 0 2px 10px rgba(20, 20, 19, 0.12);
      border-radius: 7px;
      box-sizing: border-box;
      padding: var(--doc-page-margin);
    }
    .frame { width: 100%; border-collapse: collapse; }
    /* Scaled-fit mode (content-width/content-height): the inner .fit box
     * lays the content out at its authored fixed size and scales it onto
     * the printable area; .fit-box reserves the scaled footprint in flow
     * (transforms don't affect layout) and centers it. Without the mode,
     * both divs are unstyled block pass-throughs. */
    /* Explicit pagination: direct .page children are the pages. The sheet
     * becomes a transparent stack and each page carries the card look on
     * screen; at print each page is exactly one full-bleed sheet. The
     * ::slotted defaults are deliberately weak (document CSS wins), so
     * authored page styling can override any of this. */
    .sheet.paginated {
      background: transparent;
      box-shadow: none;
      border-radius: 0;
      padding: 0;
    }
    .paginated ::slotted(.page) {
      position: relative;
      display: block;
      width: 100%;
      aspect-ratio: var(--doc-page-ar);
      container-type: size;
      overflow: hidden;
      box-sizing: border-box;
      background: #fff;
      border-radius: 7px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
      break-inside: avoid;
    }
    .paginated ::slotted(.page:not(:first-child)) { margin-top: 1rem; }
    @media print {
      .sheet.paginated { padding: 0; }
      /* The flowing-document vertical inset lives on the repeating
       * thead/tfoot spacers, not the sheet padding — they must go too,
       * or each full-sheet .page is pushed ~margin down and spills onto
       * a second sheet. Paginated pages are full-bleed by definition
       * (content owns its insets). */
      .sheet.paginated .hdr-space,
      .sheet.paginated .ftr-space { height: 0; }
      .paginated ::slotted(.page) {
        border-radius: 0 !important;
        box-shadow: none !important;
        margin: 0 !important;
        /* Physical page-box sizing, no viewport units: Safari resolves
         * 100vh against the window, not the page box, so a vh-sized card
         * paginates wrong there. --doc-page-w/h are the named size by
         * default and are overridden to the user's chosen paper by the
         * export path, so every card is exactly one sheet either way.
         * Width + height (same source values as @page size) rather than
         * width + aspect-ratio: the ratio is a 6-decimal rounding of the
         * same division, and a few millionths of overflow would spill a
         * blank sheet after every page. The screen-only aspect-ratio
         * (preview proportions) must not leak into print. cqh typography
         * tracks the same box.
         *
         * Every declaration is !important: per CSS Scoping, unimportant
         * shadow ::slotted rules LOSE to the document context, so a page
         * section's authored inline style would silently beat this print
         * geometry. A model-authored height:100% did exactly that — the
         * percentage resolves as auto in the all-auto print ancestry, the
         * base rule's size containment turns auto into ZERO, and
         * overflow:hidden then paints nothing: a blank PDF with perfect
         * page boxes. At print the component's geometry is the design's
         * whole contract, so it must win over any authored sizing. */
        aspect-ratio: auto !important;
        width: var(--doc-page-w) !important;
        height: var(--doc-page-h) !important;
        overflow: hidden !important;
      }
      .paginated ::slotted(.page:not(:first-child)) {
        break-before: page !important;
        margin-top: 0 !important;
      }
    }
    .fit-mode .fit-box {
      width: calc(var(--doc-fit-w) * var(--doc-fit-scale));
      height: calc(var(--doc-fit-h) * var(--doc-fit-scale));
      margin: 0 auto;
      break-inside: avoid;
    }
    /* Monolithic at print: Blink slices a transform-scaled child at
     * fragmentainer boundaries mapped in UNSCALED layout coordinates
     * (transforms are paint-time), so the .fit box (authored size, e.g.
     * 1400x990) gets cut at the page's free block space and spills onto
     * a second sheet even though its SCALED footprint fits the page by
     * construction. overflow:hidden makes .fit-box a scroll container —
     * monolithic under fragmentation (css-break-3) — so the scaled
     * content prints atomically on one sheet. No clipping for content
     * within the authored box: .fit-box is calc-sized to exactly the
     * scaled footprint. (Content that bleeds past content-width/height
     * is clipped at the footprint — fit mode's contract; it previously
     * painted beyond it at print.) Print-only, so the screen rendering
     * keeps visible overflow for editor affordances.
     * The export path injects the same rule into frozen copies
     * (print-eval.ts om-print-fit-contain). The .fit-mode scope is
     * load-bearing: .fit-box wraps slotted content in EVERY mode, and an
     * unscoped overflow:hidden would make whole flowing documents
     * monolithic (one truncated sheet). overflow:hidden, never clip —
     * clip is not a scroll container, so not monolithic. */
    @media print {
      .fit-mode .fit-box { overflow: hidden; }
    }
    .fit-mode .fit {
      width: var(--doc-fit-w);
      height: var(--doc-fit-h);
      transform: scale(var(--doc-fit-scale));
      transform-origin: top left;
    }
    .frame td, .frame th { padding: 0; text-align: left; font-weight: inherit; }
    .hdr-space { height: var(--doc-hdr-h); }
    .ftr-space { height: var(--doc-ftr-h); }
    ::slotted([slot="header"]),
    ::slotted([slot="footer"]) { display: block; box-sizing: border-box; }
    @media print {
      :host { background: none; padding: 0; min-width: 0; min-height: 0; }
      .sheet {
        width: auto; margin: 0; box-shadow: none; border-radius: 0;
        padding: 0 var(--doc-page-margin);
      }
      /* The thead/tfoot spacers repeat on every page, so they carry the
       * vertical page margin (which the sheet's own padding cannot, since
       * that padding is consumed once on the first/last page). The running
       * header/footer are fixed inside that band. */
      /* The 0.35in is breathing room between a running header/footer and
       * the body; without one the spacer is exactly the page margin, so a
       * margin="0" full-bleed document gets truly full-bleed pages. */
      .hdr-space { height: max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))); }
      .ftr-space { height: max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))); }
      /* WebKit flowing documents: @page carries the vertical margin (see
       * _syncPrintPageRule), so the spacers keep only whatever a running
       * header/footer needs BEYOND it — page 1 would otherwise double its
       * top inset. Paginated sheets already zero their spacers above. */
      .sheet.wk-print:not(.paginated) .hdr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-hdr-h) + var(--doc-hdr-pad))) - var(--doc-page-margin))); }
      .sheet.wk-print:not(.paginated) .ftr-space { height: max(0px, calc(max(var(--doc-page-margin), calc(var(--doc-ftr-h) + var(--doc-ftr-pad))) - var(--doc-page-margin))); }
      ::slotted([slot="header"]) {
        position: fixed; top: 0; left: 0; right: 0; margin: 0;
        padding: calc(var(--doc-page-margin) * 0.45) var(--doc-page-margin) 0;
      }
      ::slotted([slot="footer"]) {
        position: fixed; bottom: 0; left: 0; right: 0; margin: 0;
        padding: 0 var(--doc-page-margin) calc(var(--doc-page-margin) * 0.45);
      }
    }
  `;
  class DocPage extends HTMLElement {
    static get observedAttributes() {
      return ['size', 'width', 'height', 'margin', 'orientation', 'content-width', 'content-height'];
    }
    constructor() {
      super();
      this._root = this.attachShadow({
        mode: 'open'
      });
      this._mo = typeof MutationObserver === 'function' ? new MutationObserver(() => this._scheduleMeasure()) : null;
    }

    /** The named paper's [w, h], swapped when orientation="landscape".
     *  Only the named size swaps — explicit width/height are exact values
     *  the author already oriented. */
    _paperSize() {
      const named = PAPER[(this.getAttribute('size') || '').toLowerCase()] || PAPER.letter;
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? [named[1], named[0]] : named;
    }
    get pageWidth() {
      return safeLen(this.getAttribute('width'), this._paperSize()[0]);
    }
    get pageHeight() {
      return safeLen(this.getAttribute('height'), this._paperSize()[1]);
    }
    get pageMargin() {
      return safeLen(this.getAttribute('margin'), '0.75in');
    }

    /** Scaled-fit mode's content box [w, h] as CSS lengths, or null when
     *  the mode is off (either attribute missing/invalid/zero — a partial
     *  declaration falls back to normal flow rather than guessing). */
    _contentFit() {
      const w = safeLen(this.getAttribute('content-width'), null);
      const h = safeLen(this.getAttribute('content-height'), null);
      if (!w || !h) return null;
      const wPx = toPx(w),
        hPx = toPx(h);
      return wPx > 0 && hPx > 0 ? [w, h, wPx, hPx] : null;
    }
    connectedCallback() {
      if (!this._sheet) this._render();
      this._syncSize();
      this._syncPrintPageRule();
      this._ensureTextWrapDefaults();
      this._ensureOwnsPrintMeta();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      if (this._mo) this._mo.observe(this, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true
      });
      this._onResize = () => this._scheduleMeasure();
      window.addEventListener('resize', this._onResize);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this._scheduleMeasure());
      }
      this._scheduleMeasure();
    }
    disconnectedCallback() {
      window.removeEventListener('resize', this._onResize);
      if (this._mo) this._mo.disconnect();
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
      // Drop the head rules when the last doc-page leaves, so a deleted
      // document's @page geometry and text-wrap defaults can't apply to
      // whatever replaces it.
      const survivor = document.querySelector('doc-page');
      if (!survivor) {
        ['doc-page-print', 'doc-page-text-wrap', 'doc-page-owns-print', 'doc-page-fixed-size', 'doc-page-print-sizing'].forEach(id => {
          const tag = document.getElementById(id);
          if (tag) tag.remove();
        });
        // A live deck-stage deferred its own print-sizing meta to ours —
        // hand the page-global meta over so the deck isn't left unmarked.
        const deck = document.querySelector('deck-stage');
        if (deck && typeof deck._ensurePrintSizingMeta === 'function') {
          deck._ensurePrintSizingMeta();
        }
      } else {
        // A departed owner hands each page-global meta to whatever
        // doc-page remains (or it's removed).
        if (typeof survivor._syncFixedSizeMeta === 'function') {
          survivor._syncFixedSizeMeta();
        }
        if (typeof survivor._syncPrintSizingMeta === 'function') {
          survivor._syncPrintSizingMeta();
        }
      }
    }
    attributeChangedCallback() {
      if (!this._sheet) return;
      this._syncSize();
      this._syncPrintPageRule();
      this._syncFixedSizeMeta();
      this._syncPrintSizingMeta();
      this._scheduleMeasure();
    }
    _render() {
      this._root.innerHTML = `
        <style>${stylesheet}</style>
        <style id="vars"></style>
        <div class="sheet" data-screen-label="Document">
          <table class="frame" role="presentation">
            <thead><tr><th><div class="hdr-space"><slot name="header"></slot></div></th></tr></thead>
            <tbody><tr><td class="body"><div class="fit-box"><div class="fit"><slot></slot></div></div></td></tr></tbody>
            <tfoot><tr><td><div class="ftr-space"><slot name="footer"></slot></div></td></tr></tfoot>
          </table>
        </div>`;
      this._sheet = this._root.querySelector('.sheet');
      this._vars = this._root.getElementById('vars');
    }

    /** Runtime sizing lives in a shadow <style> :host rule, never on the
     *  light-DOM host element, so serialize-persist can't write it back. */
    _syncSize(hdrH, ftrH) {
      // Scaled-fit mode: content at its authored size, scaled onto the
      // printable area (page minus margins on both axes). The factor is a
      // plain number var so calc(length * number) stays valid; 4 decimals
      // keeps the shadow style stable across re-measures. Upscaling is
      // allowed — print transforms are vector, so text and CSS stay crisp
      // (raster images soften, which the catalog bullet warns about).
      const fit = this._contentFit();
      let fitVars = '';
      if (fit) {
        const marginPx = toPx(this.pageMargin) || 0;
        const availW = toPx(this.pageWidth) - 2 * marginPx;
        const availH = toPx(this.pageHeight) - 2 * marginPx;
        const scale = Math.min(availW / fit[2], availH / fit[3]);
        if (scale > 0 && Number.isFinite(scale)) {
          fitVars = '--doc-fit-w:' + fit[0] + ';' + '--doc-fit-h:' + fit[1] + ';' + '--doc-fit-scale:' + scale.toFixed(4) + ';';
        }
      }
      this._sheet.classList.toggle('fit-mode', !!fitVars);
      // Numeric w/h ratio for the paginated page cards' aspect-ratio —
      // aspect-ratio takes a number, not a length ratio, so compute it
      // here (CSS length division isn't portable). 6 decimals keeps the
      // shadow style stable across re-syncs.
      const arW = toPx(this.pageWidth);
      const arH = toPx(this.pageHeight);
      const ar = arW > 0 && arH > 0 ? (arW / arH).toFixed(6) : '0.772727';
      this._vars.textContent = ':host{' + fitVars + '--doc-page-ar:' + ar + ';' + '--doc-page-w:' + this.pageWidth + ';' + '--doc-page-h:' + this.pageHeight + ';' + '--doc-page-margin:' + this.pageMargin + ';' + '--doc-hdr-h:' + (hdrH || 0) + 'px;' + '--doc-ftr-h:' + (ftrH || 0) + 'px;' + '--doc-hdr-pad:' + (hdrH ? '0.35in' : '0px') + ';' + '--doc-ftr-pad:' + (ftrH ? '0.35in' : '0px') + '}';
    }

    /** @page is a no-op inside shadow DOM, so the rule lives in <head>.
     *  Re-appended on every sync so it stays last in source order — the
     *  @page cascade is source-order per descriptor, so this rule wins
     *  over any other @page rule in the document.
     *
     *  The @page SIZE is pinned where the page box IS part of the design:
     *  explicit-fixed-size mode (width + height authored), scaled-fit
     *  mode (the named sheet the fit targets), and explicit pagination
     *  (the named size the cards share — so card and sheet agree on
     *  every print path, and the export path's chosen paper overrides
     *  BOTH with one later rule). For FLOWING documents no paper size is
     *  emitted at all — the true size comes from the user's preference,
     *  injected by the export path or chosen in the print dialog — so a
     *  flowing document never fights the paper it lands on.
     *  margin: 0 is emitted in every mode: it leaves Chrome no margin box
     *  to draw its date/URL/page-count header in, and the visual margin
     *  lives on the sheet's own padding. */
    _syncPrintPageRule() {
      const id = 'doc-page-print';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
      }
      document.head.appendChild(tag);
      // Three print-geometry regimes:
      // - true-size: the page IS the design — pin its exact size.
      // - scaled-fit (content-width/height): the fit factor is computed
      //   against the NAMED paper's printable area, so that paper must
      //   stay pinned or the scaled content overflows a smaller sheet
      //   (the export path re-fits and re-pins at print time on top).
      // - default modes: no paper size — but landscape still needs the
      //   paper-agnostic 'size: landscape' keyword, because the size
      //   descriptor is what carries orientation; without it a landscape
      //   document prints portrait whenever nothing injects a size.
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      // Explicit pagination pins the page box to the SAME values that
      // size the cards (the named size by default, the export path's
      // chosen paper when its later rule overrides both) — card and
      // sheet agree on every print path, and a mismatched real paper
      // shrinks-to-fit in the dialog instead of clipping a Letter card
      // on A4. Declared before the paginated read below so both derive
      // from one check.
      const paginatedNow = this.querySelector(':scope > .page') !== null;
      const sizeDescriptor = this._trueSizePx() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : this._contentFit() ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : paginatedNow ? 'size: ' + this.pageWidth + ' ' + this.pageHeight + '; ' : landscape ? 'size: landscape; ' : '';
      // WebKit never repeats the thead/tfoot spacers that carry a flowing
      // document's vertical page margins (see WK_PRINT above), so pages
      // after the first print edge-to-edge there. Carry the VERTICAL
      // margins on @page for WebKit instead, and the shadow print CSS
      // trims the first-page spacers by the same amount (.sheet.wk-print
      // rules). Horizontal inset stays on the sheet's own padding in
      // every engine. Blink keeps margin: 0 (a nonzero margin there
      // re-opens the box Chrome draws its header furniture in). One cost,
      // learned in testing: Safari's own date/URL headers are a USER
      // dialog setting ("Print headers and footers") that renders in the
      // margin area when room exists — margin: 0 only suppressed it by
      // leaving no room, and no CSS controls it. The export dialog's
      // Safari guide teaches turning the setting off for flowing
      // documents. Explicitly paginated and fixed-size documents keep
      // margin: 0 everywhere: their pages ARE the sheet.
      const wkFlowing = WK_PRINT && !paginatedNow && !this._trueSizePx() && !this._contentFit();
      const marginDescriptor = wkFlowing ? 'margin: ' + this.pageMargin + ' 0; ' : 'margin: 0; ';
      // Shadow-internal marker (never serialized), kept in lockstep with
      // the @page decision above: the print CSS trims the first-page
      // spacers ONLY while @page actually carries the margins — a
      // true-size or scaled-fit sheet keeps margin: 0 and must keep its
      // spacers too. Re-synced here so attribute changes and pagination
      // flips move both together.
      if (this._sheet) this._sheet.classList.toggle('wk-print', wkFlowing);
      tag.textContent = '@page { ' + sizeDescriptor + marginDescriptor + '} ' + '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; height: auto !important; overflow: visible !important; } ' + 'h1,h2,h3,h4,h5,h6 { break-after: avoid; } ' + 'figure,pre,blockquote,img,svg,tr { break-inside: avoid; } ' + 'p,li { orphans: 3; widows: 3; } ' + '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; ' + 'backdrop-filter: none !important; -webkit-backdrop-filter: none !important; } ' + '*, *::before, *::after { animation-delay: -99s !important; animation-duration: .001s !important; ' + 'animation-iteration-count: 1 !important; animation-fill-mode: both !important; ' + 'animation-play-state: running !important; transition-duration: 0s !important; } }';
    }

    /** Typographic defaults for document text: balance headings, avoid
     *  widowed/orphaned words in body copy (browsers without text-wrap
     *  support drop the declarations). Zero-specificity via :where() so
     *  any text-wrap authored on those elements wins; document-level so the
     *  rules reach the slotted (light DOM) content — shadow styles can't.
     *  data-omelette-injected marks the tag for the host editor to strip
     *  at serialize, so it is never written back as authored source. */
    _ensureTextWrapDefaults() {
      if (document.getElementById('doc-page-text-wrap')) return;
      const tag = document.createElement('style');
      tag.id = 'doc-page-text-wrap';
      tag.setAttribute('data-omelette-injected', '');
      tag.textContent = ':where(h1,h2,h3,h4,h5,h6){text-wrap:balance}' + ':where(p,li,blockquote,figcaption){text-wrap:pretty}';
      document.head.appendChild(tag);
    }

    /** Declares that this document owns its print CSS. The instant-PDF
     *  export checks for the meta by NAME PRESENCE alone (content is
     *  ignored) and skips its automatic print-CSS injections, so the
     *  component's @page geometry is never overridden by a heuristic.
     *  data-omelette-injected keeps it out of serialized source. */
    _ensureOwnsPrintMeta() {
      if (document.getElementById('doc-page-owns-print')) return;
      const tag = document.createElement('meta');
      tag.id = 'doc-page-owns-print';
      tag.name = 'omelette-owns-print';
      tag.content = 'true';
      tag.setAttribute('data-omelette-injected', '');
      document.head.appendChild(tag);
    }

    /** This page's valid true-size page box (explicit width AND height)
     *  as [w, h] px ints, or null when the mode is off. */
    _trueSizePx() {
      if (!safeLen(this.getAttribute('width'), null) || !safeLen(this.getAttribute('height'), null)) return null;
      const w = Math.round(toPx(this.pageWidth));
      const h = Math.round(toPx(this.pageHeight));
      return w > 0 && h > 0 ? [w, h] : null;
    }

    /** True-size pages (explicit width AND height) also declare the page
     *  box as the preview size: the in-app preview reads
     *  meta[name="omelette-fixed-size"] (content "W,H" in px ints) and
     *  scales the sheet into view — without it an 18in poster previews at
     *  true size with scrollbars. Never overrides an author-set meta
     *  (only the component's own id is managed). The meta is page-global
     *  while doc-page instances are not, so every sync recomputes the
     *  page-wide owner — the first connected true-size doc-page — and a
     *  non-true-size sibling's sync can never delete the owner's meta.
     *  Removed when no true-size page remains (the owner's disconnect
     *  re-syncs via any survivor) or when an author-set meta exists. */
    _syncFixedSizeMeta() {
      const id = 'doc-page-fixed-size';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-fixed-size"]:not([data-omelette-injected])');
      // The page-wide owner, not this instance: an upgraded true-size page
      // anywhere in the document keeps the meta alive and sized.
      let box = null;
      for (const el of document.querySelectorAll('doc-page')) {
        box = typeof el._trueSizePx === 'function' ? el._trueSizePx() : null;
        if (box) break;
      }
      if (!box || authored) {
        if (own) own.remove();
        return;
      }
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-fixed-size';
      tag.content = box[0] + ',' + box[1];
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }

    /** This page's print-sizing mode: 'fixed' when an explicit width AND
     *  height are authored (the page is the design's own size), else the
     *  default paper in the authored orientation. */
    _printSizingMode() {
      if (this._trueSizePx()) return 'fixed';
      const landscape = (this.getAttribute('orientation') || '').trim().toLowerCase() === 'landscape';
      return landscape ? 'default-landscape' : 'default-portrait';
    }

    /** Announces the print-sizing mode to the host app:
     *  meta[name="omelette-print-sizing"] with content 'default-portrait',
     *  'default-landscape', or 'fixed' (fixed pages also carry the
     *  omelette-fixed-size meta with the page box in px). The export path
     *  probes it to decide what true paper size to inject at print time —
     *  in the default modes the component emits no paper size of its own.
     *  Same page-global ownership rules as the fixed-size meta above:
     *  first connected doc-page owns it, an authored meta is never
     *  overridden, removed when no doc-page remains. */
    _syncPrintSizingMeta() {
      const id = 'doc-page-print-sizing';
      const own = document.getElementById(id);
      const authored = document.querySelector('meta[name="omelette-print-sizing"]:not([data-omelette-injected])');
      // A fixed page wins outright (mirroring the fixed-size loop above,
      // so the two metas can never contradict each other in a mixed
      // multi-page document); otherwise the first page's mode holds.
      let mode = null;
      for (const el of document.querySelectorAll('doc-page')) {
        if (typeof el._printSizingMode !== 'function') continue;
        const m = el._printSizingMode();
        if (m === 'fixed') {
          mode = m;
          break;
        }
        if (mode === null) mode = m;
      }
      if (!mode || authored) {
        if (own) own.remove();
        return;
      }
      // A deck-stage that connected first injected its own meta and
      // defers to any existing one — take it over, or the document ends
      // up with two conflicting injected metas (a doc-page page is the
      // document; the deck re-ensures its meta if every doc-page leaves).
      const deckMeta = document.getElementById('deck-stage-print-sizing');
      if (deckMeta) deckMeta.remove();
      const tag = own || document.createElement('meta');
      tag.id = id;
      tag.name = 'omelette-print-sizing';
      tag.content = mode;
      tag.setAttribute('data-omelette-injected', '');
      if (!own) document.head.appendChild(tag);
    }
    _scheduleMeasure() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this._measure();
      });
    }

    /** Slot heights feed the print spacers (--doc-hdr-h / --doc-ftr-h), so
     *  they re-measure on content mutation, resize, and font load. The
     *  same pass detects explicit pagination (direct .page children) and
     *  toggles the sheet between the flowing-document card and the
     *  page-per-card stack — content edits can add or remove pages at any
     *  time, so this tracks the same mutations the measurement does. */
    _measure() {
      const hdr = this.querySelector(':scope > [slot="header"]');
      const ftr = this.querySelector(':scope > [slot="footer"]');
      const wasPaginated = this._sheet.classList.contains('paginated');
      this._sheet.classList.toggle('paginated', this.querySelector(':scope > .page') !== null);
      // The WebKit @page margin is flowing-only, so a pagination flip
      // must re-emit the rule (content edits can add or remove .page
      // sections at any time).
      if (this._sheet.classList.contains('paginated') !== wasPaginated) {
        this._syncPrintPageRule();
      }
      this._syncSize(hdr ? hdr.offsetHeight : 0, ftr ? ftr.offsetHeight : 0);
    }
  }
  if (!customElements.get('doc-page')) {
    customElements.define('doc-page', DocPage);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/doc-page.js", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/hero.jsx
try { (() => {
function Hero({
  onContact,
  onWorks,
  onOpenCase
}) {
  const {
    Beam,
    Reveal,
    Display,
    Accent,
    Button,
    CaseCard
  } = window.DesignSystem_e190b3;
  return /*#__PURE__*/React.createElement("section", {
    className: "luch-stage kit-hero",
    id: "top",
    "data-screen-label": "\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u2014 \u0433\u0435\u0440\u043E\u0439"
  }, /*#__PURE__*/React.createElement(Beam, {
    shape: "lamp",
    restX: 0.68,
    restY: 0.32
  }), /*#__PURE__*/React.createElement("div", {
    className: "luch-container kit-hero__in"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kit-hero__main"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Display, {
    as: "h1",
    size: "xl"
  }, "\u0421\u0432\u0435\u0442", /*#__PURE__*/React.createElement("br", null), "\u043F\u043E\u0441\u043B\u0435", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement(Accent, null, "\u0437\u0430\u043A\u0430\u0442\u0430"))), /*#__PURE__*/React.createElement(Reveal, {
    delay: 80
  }, /*#__PURE__*/React.createElement("p", {
    className: "luch-text-lead kit-hero__lead"
  }, "\u0411\u0440\u0435\u043D\u0434\u0438\u043D\u0433, \u043F\u043E\u043B\u0438\u0433\u0440\u0430\u0444\u0438\u044F, \u0431\u0430\u043D\u043D\u0435\u0440\u044B \u0438 SMM, \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432, \u043F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u0438, \u0441\u0430\u0439\u0442\u044B \u0438 \u043C\u043E\u0443\u0448\u043D. \u0420\u0430\u0431\u043E\u0442\u044B \u2014 \u043D\u0438\u0436\u0435.")), /*#__PURE__*/React.createElement("div", {
    className: "kit-actions"
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    href: "#contact",
    onClick: e => {
      e.preventDefault();
      onContact();
    }
  }, "\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary",
    href: "#works",
    onClick: e => {
      e.preventDefault();
      onWorks();
    }
  }, "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u044B"))), /*#__PURE__*/React.createElement(Reveal, {
    className: "kit-hero__card",
    delay: 160
  }, /*#__PURE__*/React.createElement(CaseCard, {
    number: "01",
    category: "\u0411\u0440\u0435\u043D\u0434\u0438\u043D\u0433",
    title: "Nocturne",
    description: "\u0424\u0438\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u0441\u0442\u0438\u043B\u044C \u043C\u0443\u0437\u044B\u043A\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0431\u0430\u0440\u0430: \u043B\u043E\u0433\u043E\u0442\u0438\u043F, \u0432\u044B\u0432\u0435\u0441\u043A\u0430, \u043C\u0435\u043D\u044E, \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0430.",
    href: "#case-nocturne",
    onClick: e => {
      e.preventDefault();
      onOpenCase('nocturne');
    }
  }))));
}
Object.assign(window, {
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/pv-frame.js
try { (() => {
/* Кадр сравнения «Фото в макете»: одна секция варианта A / B / C на ширине своего окна. */
(function () {
  var mm = window.matchMedia ? window.matchMedia.bind(window) : null;
  var still = function (q) {
    return {
      matches: true,
      media: q,
      onchange: null,
      addListener: function () {},
      removeListener: function () {},
      addEventListener: function () {},
      removeEventListener: function () {},
      dispatchEvent: function () {
        return false;
      }
    };
  };
  window.matchMedia = function (q) {
    return String(q).indexOf('prefers-reduced-motion') >= 0 ? still(q) : mm(q);
  };
})();
(function () {
  const h = React.createElement;
  const {
    Beam,
    Display,
    Accent,
    Label,
    Button,
    CaseCard,
    CaseList,
    CaseRow,
    LitImage
  } = window.DesignSystem_e190b3;
  const WORKS = window.LUCH_WORKS;
  const CASES = window.LUCH_CASES;
  const PHOTOS = '../../assets/photos/';
  const params = new URLSearchParams(location.search);
  const V = params.get('v') || 'a';
  const S = params.get('s') || 'hero';
  const FRAME_ID = params.get('id') || '';
  const VH = parseFloat(params.get('vh'));
  if (VH) document.documentElement.style.setProperty('--pv-vh', VH + 'px');
  const stop = e => e.preventDefault();
  const T = {
    lead: 'Брендинг, полиграфия, баннеры и SMM, карточки товаров, презентации, сайты и моушн. Работы — ниже.',
    about: 'Графический и digital-дизайнер. Делаю брендинг, меню и полиграфию, баннеры и SMM, карточки товаров, презентации, сайты и моушн.',
    bar: 'За стойкой «Бездны» — бара, для которого я делал баннеры и меню.',
    barAlt: 'Максим за стойкой бара «Бездна»'
  };
  const SERVICES = ['Брендинг', 'Меню и полиграфия', 'Баннеры и SMM', 'Карточки товаров', 'Презентации', 'Сайты', 'Моушн'];
  const TOOLS = ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'ИИ-инструменты'];
  const NOCTURNE = {
    number: '01',
    category: 'Брендинг',
    title: 'Nocturne',
    description: 'Фирменный стиль музыкального бара: логотип, вывеска, меню, упаковка.',
    href: '#',
    onClick: stop
  };
  function Header() {
    const items = [['works', 'Работы'], ['about', 'Обо мне'], ['contact', 'Контакт']];
    return h('header', {
      className: 'kit-header'
    }, h('div', {
      className: 'luch-container kit-header__in'
    }, h('a', {
      className: 'kit-id',
      href: '#top',
      onClick: stop
    }, h(Label, {
      tone: 'primary'
    }, 'Максим Кирсанов'), h(Label, null, 'Графический и digital-дизайнер')), h('div', {
      className: 'kit-right'
    }, h('nav', {
      className: 'kit-nav',
      'aria-label': 'Разделы'
    }, items.map(([id, label]) => h(Label, {
      key: id,
      as: 'a',
      href: '#' + id,
      onClick: stop,
      tone: id === 'works' ? 'beam' : 'secondary',
      'aria-current': id === 'works' ? 'true' : undefined
    }, label))), h('div', {
      className: 'kit-cta',
      'aria-hidden': 'true'
    }, h('div', null, h(Button, {
      size: 'sm',
      tabIndex: -1
    }, 'Обсудить проект'))))));
  }
  function Portrait({
    className = '',
    lamp = false,
    intensity
  }) {
    return h('div', {
      className: 'pv-portrait ' + className
    }, h('div', {
      className: 'pv-portrait__light'
    }, h(Beam, {
      follow: false,
      shape: lamp ? 'lamp' : 'spot',
      restX: 0.485,
      restY: 0.365,
      intensity
    })), h('img', {
      className: 'pv-portrait__img',
      src: PHOTOS + 'maxim-cutout.png',
      alt: 'Максим Кирсанов',
      draggable: 'false'
    }));
  }
  function BarPhoto({
    ratio,
    position = '50% 0%',
    lit = false
  }) {
    return h(LitImage, {
      src: PHOTOS + 'maxim-bezdna-bar.jpg',
      alt: T.barAlt,
      ratio,
      position,
      lit
    });
  }
  function HeroMain() {
    return h('div', {
      className: 'kit-hero__main'
    }, h(Display, {
      as: 'h1',
      size: 'xl'
    }, 'Свет', h('br'), 'после', h('br'), h(Accent, null, 'заката')), h('p', {
      className: 'luch-text-lead kit-hero__lead'
    }, T.lead), h('div', {
      className: 'kit-actions'
    }, h(Button, {
      size: 'lg'
    }, 'Обсудить проект'), h(Button, {
      size: 'lg',
      variant: 'secondary'
    }, 'Смотреть работы')));
  }
  function Hero() {
    if (V === 'b') {
      return h('section', {
        className: 'luch-stage kit-hero pv-hero-b'
      }, h('div', {
        className: 'luch-container kit-hero__in'
      }, h(HeroMain)), h(Portrait, {
        className: 'pv-portrait--fade pv-hero-b__fig',
        lamp: true
      }));
    }
    return h('section', {
      className: 'luch-stage kit-hero'
    }, h(Beam, {
      shape: 'lamp',
      restX: 0.68,
      restY: 0.32
    }), h('div', {
      className: 'luch-container kit-hero__in'
    }, h(HeroMain), h('div', {
      className: 'kit-hero__card'
    }, h(CaseCard, NOCTURNE))));
  }
  function row(c) {
    return h(CaseRow, {
      key: c.id,
      number: c.number,
      title: c.title,
      category: c.category,
      tags: c.tags,
      image: c.cover ? WORKS + c.cover : undefined,
      imageAlt: c.coverAlt,
      imagePosition: c.coverPos,
      placeholder: c.placeholder,
      href: '#',
      onClick: stop
    });
  }
  function Works() {
    const b = V === 'b';
    const head = b ? h('div', {
      className: 'kit-section__head pv-works-head'
    }, h(Display, {
      size: 'lg'
    }, 'Работы'), h('div', {
      className: 'pv-works-head__card'
    }, h(CaseCard, Object.assign({}, NOCTURNE, {
      size: 'md',
      image: WORKS + 'nocturne-sign.png',
      imageAlt: 'Вывеска Nocturne'
    })))) : h('div', {
      className: 'kit-section__head'
    }, h(Display, {
      size: 'lg'
    }, 'Работы'));
    return h('section', {
      className: 'luch-stage kit-section'
    }, h(Beam, {
      restX: 0.84,
      restY: 0.3,
      intensity: 0.55
    }), h('div', {
      className: 'luch-container'
    }, head, h(CaseList, null, (b ? CASES.slice(1) : CASES).map(row))));
  }
  function AboutBody() {
    return h(React.Fragment, null, h('p', {
      className: 'pv-old-lead'
    }, T.about), h('div', {
      className: 'pv-old-cols'
    }, h('div', null, h(Label, null, 'Что делаю'), h('ul', {
      className: 'kit-list'
    }, SERVICES.map(s => h('li', {
      key: s
    }, s)))), h('div', null, h(Label, null, 'Инструменты'), h('ul', {
      className: 'kit-list'
    }, TOOLS.map(s => h('li', {
      key: s
    }, s))))));
  }
  function About() {
    if (V === 'a') {
      return h('section', {
        className: 'luch-stage kit-section pv-about-a'
      }, h('div', {
        className: 'luch-container pv-about-a__in'
      }, h(Portrait, {
        className: 'pv-portrait--fade pv-about-a__fig',
        intensity: 0.9
      }), h('div', {
        className: 'pv-about-a__title'
      }, h(Display, {
        size: 'lg'
      }, 'Обо мне')), h('div', {
        className: 'pv-about-a__rule',
        'aria-hidden': 'true'
      }), h('div', {
        className: 'pv-about-a__body'
      }, h(AboutBody))));
    }
    if (V === 'b') {
      return h('section', {
        className: 'kit-section'
      }, h('div', {
        className: 'luch-container pv-old-about'
      }, h('div', {
        className: 'pv-old-about__title'
      }, h(Display, {
        size: 'lg'
      }, 'Обо мне'), h('figure', {
        className: 'pv-about-b__media'
      }, h(BarPhoto, {
        ratio: '4 / 5',
        lit: true
      }), h('figcaption', {
        className: 'luch-text-body pv-caption'
      }, T.bar), h('div', {
        className: 'pv-about-b__link'
      }, h(Button, {
        variant: 'link',
        icon: 'arrow-right'
      }, 'Смотреть кейс')))), h('div', {
        className: 'pv-old-about__body'
      }, h(AboutBody))));
    }
    return h('section', {
      className: 'kit-section'
    }, h('div', {
      className: 'luch-container pv-about-c__in'
    }, h('figure', {
      className: 'pv-about-c__media'
    }, h(BarPhoto, {
      ratio: '941 / 1672',
      lit: true
    }), h('figcaption', {
      className: 'luch-text-body pv-caption'
    }, T.bar)), h('div', {
      className: 'pv-about-c__text'
    }, h(Display, {
      size: 'lg'
    }, 'Обо мне'), h(AboutBody))));
  }
  function ContactText() {
    return h(React.Fragment, null, h(Display, {
      size: 'xl'
    }, 'Есть', h('br'), h(Accent, null, 'задача'), '?'), h('p', {
      className: 'luch-text-lead kit-contact__lead'
    }, 'Напишите, что нужно сделать и к какому сроку.'), h('div', {
      className: 'kit-actions'
    }, h(Button, {
      size: 'lg',
      icon: 'arrow-up-right'
    }, 'Обсудить проект')), h('div', null, h('p', {
      className: 'kit-note'
    }, 'Ссылка для связи не указана — добавьте мессенджер или почту')));
  }
  function Footer() {
    return h('footer', {
      className: 'kit-footer'
    }, h(Label, {
      tone: 'primary'
    }, 'Максим Кирсанов'), h(Button, {
      variant: 'link',
      icon: 'arrow-up'
    }, 'Наверх'));
  }
  function Contact() {
    if (V === 'c') {
      return h('section', {
        className: 'luch-stage kit-section kit-contact pv-contact-c'
      }, h('div', {
        className: 'luch-container kit-contact__in'
      }, h('div', {
        className: 'pv-contact-c__text'
      }, h(ContactText)), h(Footer)), h(Portrait, {
        className: 'pv-contact-c__fig',
        intensity: 0.85
      }));
    }
    return h('section', {
      className: 'luch-stage kit-section kit-contact'
    }, h(Beam, {
      restX: 0.5,
      restY: 0.42,
      intensity: 0.85
    }), h('div', {
      className: 'luch-container kit-contact__in'
    }, h(ContactText), h(Footer)));
  }
  function CaseBezdna() {
    const c = CASES.find(x => x.id === 'bezdna');
    return h('main', null, h('section', {
      className: 'luch-stage kit-case-hero'
    }, h(Beam, {
      restX: 0.76,
      restY: 0.3
    }), h('div', {
      className: 'luch-container'
    }, h(Button, {
      variant: 'link',
      icon: 'arrow-left'
    }, 'Все работы'), h(Label, {
      tone: 'beam',
      className: 'kit-case-hero__label'
    }, c.number + ' — ' + c.category), h(Display, {
      as: 'h1',
      size: 'lg',
      className: 'kit-case-hero__title'
    }, c.title), h('div', {
      className: 'kit-case-hero__grid'
    }, h('p', {
      className: 'luch-text-lead kit-case-hero__lead'
    }, c.description), h('div', {
      className: 'kit-case-hero__meta'
    }, h(Label, {
      size: 'sm'
    }, 'Что сделано'), h(Label, {
      tone: 'primary'
    }, 'Баннер · Меню'))))), h('section', {
      className: 'luch-container'
    }, h('div', {
      className: 'kit-gallery'
    }, c.gallery.map(g => h('div', {
      key: g.src,
      className: 'kit-gallery__item'
    }, h(LitImage, {
      src: WORKS + g.src,
      alt: g.alt,
      ratio: g.ratio
    }))))), h('section', {
      className: 'luch-container pv-insert'
    }, h('div', {
      className: 'pv-insert__in'
    }, h('div', {
      className: 'pv-insert__media'
    }, h(BarPhoto, {
      ratio: '3 / 4'
    })), h('p', {
      className: 'luch-text-lead pv-insert__caption'
    }, T.bar))), h('div', {
      className: 'pv-end',
      'aria-hidden': 'true'
    }));
  }
  const VIEWS = {
    hero: () => h(React.Fragment, null, h(Header), h(Hero), h(Works)),
    about: () => h(About),
    bezdna: () => h(CaseBezdna),
    contact: () => h(Contact)
  };
  const rootEl = document.getElementById('root');
  ReactDOM.createRoot(rootEl).render(h(VIEWS[S] || VIEWS.hero));
  const report = () => {
    if (window.parent !== window) window.parent.postMessage({
      type: 'pv-h',
      id: FRAME_ID,
      h: rootEl.offsetHeight
    }, '*');
  };
  new ResizeObserver(report).observe(rootEl);
  window.addEventListener('load', report);
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/pv-frame.js", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/site-header.jsx
try { (() => {
function SiteHeader({
  active,
  scrolled,
  showCta,
  onNav,
  onHome,
  onContact
}) {
  const {
    Button,
    Label
  } = window.DesignSystem_e190b3;
  const items = [['works', 'Работы'], ['about', 'Обо мне'], ['contact', 'Контакт']];
  const cls = ['kit-header', scrolled && 'is-scrolled', showCta && 'show-cta'].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("header", {
    className: cls
  }, /*#__PURE__*/React.createElement("div", {
    className: "luch-container kit-header__in"
  }, /*#__PURE__*/React.createElement("a", {
    className: "kit-id",
    href: "#top",
    onClick: e => {
      e.preventDefault();
      onHome();
    }
  }, /*#__PURE__*/React.createElement(Label, {
    tone: "primary"
  }, "\u041C\u0430\u043A\u0441\u0438\u043C \u041A\u0438\u0440\u0441\u0430\u043D\u043E\u0432"), /*#__PURE__*/React.createElement(Label, null, "\u0413\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0438 digital-\u0434\u0438\u0437\u0430\u0439\u043D\u0435\u0440")), /*#__PURE__*/React.createElement("div", {
    className: "kit-right"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "kit-nav",
    "aria-label": "\u0420\u0430\u0437\u0434\u0435\u043B\u044B"
  }, items.map(([id, label]) => /*#__PURE__*/React.createElement(Label, {
    key: id,
    as: "a",
    href: '#' + id,
    tone: active === id ? 'beam' : 'secondary',
    "aria-current": active === id ? 'true' : undefined,
    onClick: e => {
      e.preventDefault();
      onNav(id);
    }
  }, label))), /*#__PURE__*/React.createElement("div", {
    className: "kit-cta",
    "aria-hidden": !showCta
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    href: "#contact",
    onClick: e => {
      e.preventDefault();
      onContact();
    },
    tabIndex: showCta ? 0 : -1
  }, "\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442"))))));
}
Object.assign(window, {
  SiteHeader
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/site-header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/works.jsx
try { (() => {
function Works({
  cases,
  onOpenCase
}) {
  const {
    Beam,
    Reveal,
    Display,
    CaseList,
    CaseRow
  } = window.DesignSystem_e190b3;
  const W = window.LUCH_WORKS;
  return /*#__PURE__*/React.createElement("section", {
    className: "luch-stage kit-section",
    id: "works",
    "data-screen-label": "\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u2014 \u0440\u0430\u0431\u043E\u0442\u044B"
  }, /*#__PURE__*/React.createElement(Beam, {
    restX: 0.84,
    restY: 0.3,
    intensity: 0.55
  }), /*#__PURE__*/React.createElement("div", {
    className: "luch-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kit-section__head"
  }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Display, {
    size: "lg"
  }, "\u0420\u0430\u0431\u043E\u0442\u044B"))), /*#__PURE__*/React.createElement(CaseList, null, cases.map((c, i) => /*#__PURE__*/React.createElement(Reveal, {
    key: c.id,
    delay: Math.min(i, 3) * 80
  }, /*#__PURE__*/React.createElement(CaseRow, {
    number: c.number,
    title: c.title,
    category: c.category,
    tags: c.tags,
    image: c.cover ? W + c.cover : undefined,
    imageAlt: c.coverAlt,
    imagePosition: c.coverPos,
    placeholder: c.placeholder,
    href: '#case-' + c.id,
    onClick: e => {
      e.preventDefault();
      onOpenCase(c.id);
    }
  }))))));
}
Object.assign(window, {
  Works
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/works.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.CaseCard = __ds_scope.CaseCard;

__ds_ns.CaseList = __ds_scope.CaseList;

__ds_ns.CaseRow = __ds_scope.CaseRow;

__ds_ns.Beam = __ds_scope.Beam;

__ds_ns.LitImage = __ds_scope.LitImage;

__ds_ns.Reveal = __ds_scope.Reveal;

__ds_ns.Accent = __ds_scope.Accent;

__ds_ns.Display = __ds_scope.Display;

__ds_ns.Label = __ds_scope.Label;

})();
