/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const H = globalThis, Y = H.ShadowRoot && (H.ShadyCSS === void 0 || H.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Q = Symbol(), X = /* @__PURE__ */ new WeakMap();
let mt = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== Q) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Y && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = X.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && X.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const vt = (i) => new mt(typeof i == "string" ? i : i + "", void 0, Q), $t = (i, ...t) => {
  const e = i.length === 1 ? i[0] : t.reduce((s, r, o) => s + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[o + 1], i[0]);
  return new mt(e, i, Q);
}, yt = (i, t) => {
  if (Y) i.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), r = H.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = e.cssText, i.appendChild(s);
  }
}, tt = Y ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return vt(e);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: wt, defineProperty: xt, getOwnPropertyDescriptor: Et, getOwnPropertyNames: At, getOwnPropertySymbols: St, getPrototypeOf: kt } = Object, w = globalThis, et = w.trustedTypes, It = et ? et.emptyScript : "", F = w.reactiveElementPolyfillSupport, T = (i, t) => i, j = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? It : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, t) {
  let e = i;
  switch (t) {
    case Boolean:
      e = i !== null;
      break;
    case Number:
      e = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(i);
      } catch {
        e = null;
      }
  }
  return e;
} }, Z = (i, t) => !wt(i, t), it = { attribute: !0, type: String, converter: j, reflect: !1, useDefault: !1, hasChanged: Z };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), w.litPropertyMetadata ?? (w.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let k = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = it) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(t, s, e);
      r !== void 0 && xt(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: r, set: o } = Et(this.prototype, t) ?? { get() {
      return this[e];
    }, set(a) {
      this[e] = a;
    } };
    return { get: r, set(a) {
      const l = r == null ? void 0 : r.call(this);
      o == null || o.call(this, a), this.requestUpdate(t, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? it;
  }
  static _$Ei() {
    if (this.hasOwnProperty(T("elementProperties"))) return;
    const t = kt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(T("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(T("properties"))) {
      const e = this.properties, s = [...At(e), ...St(e)];
      for (const r of s) this.createProperty(r, e[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, r] of e) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const r = this._$Eu(e, s);
      r !== void 0 && this._$Eh.set(r, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const r of s) e.unshift(tt(r));
    } else t !== void 0 && e.push(tt(t));
    return e;
  }
  static _$Eu(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const s of e.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return yt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostConnected) == null ? void 0 : s.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostDisconnected) == null ? void 0 : s.call(e);
    });
  }
  attributeChangedCallback(t, e, s) {
    this._$AK(t, s);
  }
  _$ET(t, e) {
    var o;
    const s = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, s);
    if (r !== void 0 && s.reflect === !0) {
      const a = (((o = s.converter) == null ? void 0 : o.toAttribute) !== void 0 ? s.converter : j).toAttribute(e, s.type);
      this._$Em = t, a == null ? this.removeAttribute(r) : this.setAttribute(r, a), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var o, a;
    const s = this.constructor, r = s._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const l = s.getPropertyOptions(r), n = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((o = l.converter) == null ? void 0 : o.fromAttribute) !== void 0 ? l.converter : j;
      this._$Em = r;
      const c = n.fromAttribute(e, l.type);
      this[r] = c ?? ((a = this._$Ej) == null ? void 0 : a.get(r)) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, r = !1, o) {
    var a;
    if (t !== void 0) {
      const l = this.constructor;
      if (r === !1 && (o = this[t]), s ?? (s = l.getPropertyOptions(t)), !((s.hasChanged ?? Z)(o, e) || s.useDefault && s.reflect && o === ((a = this._$Ej) == null ? void 0 : a.get(t)) && !this.hasAttribute(l._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: r, wrapped: o }, a) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, a ?? e ?? this[t]), o !== !0 || a !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), r === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [o, a] of this._$Ep) this[o] = a;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [o, a] of r) {
        const { wrapped: l } = a, n = this[o];
        l !== !0 || this._$AL.has(o) || n === void 0 || this.C(o, void 0, a, n);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (s = this._$EO) == null || s.forEach((r) => {
        var o;
        return (o = r.hostUpdate) == null ? void 0 : o.call(r);
      }), this.update(e)) : this._$EM();
    } catch (r) {
      throw t = !1, this._$EM(), r;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var r;
      return (r = s.hostUpdated) == null ? void 0 : r.call(s);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
k.elementStyles = [], k.shadowRootOptions = { mode: "open" }, k[T("elementProperties")] = /* @__PURE__ */ new Map(), k[T("finalized")] = /* @__PURE__ */ new Map(), F == null || F({ ReactiveElement: k }), (w.reactiveElementVersions ?? (w.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const D = globalThis, st = (i) => i, B = D.trustedTypes, rt = B ? B.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, _t = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, ft = "?" + y, Ct = `<${ft}>`, S = document, P = () => S.createComment(""), U = (i) => i === null || typeof i != "object" && typeof i != "function", J = Array.isArray, Ot = (i) => J(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", V = `[ 	
\f\r]`, O = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, at = /-->/g, ot = />/g, x = RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), nt = /'/g, lt = /"/g, gt = /^(?:script|style|textarea|title)$/i, Tt = (i) => (t, ...e) => ({ _$litType$: i, strings: t, values: e }), h = Tt(1), I = Symbol.for("lit-noChange"), d = Symbol.for("lit-nothing"), dt = /* @__PURE__ */ new WeakMap(), E = S.createTreeWalker(S, 129);
function bt(i, t) {
  if (!J(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return rt !== void 0 ? rt.createHTML(t) : t;
}
const Dt = (i, t) => {
  const e = i.length - 1, s = [];
  let r, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", a = O;
  for (let l = 0; l < e; l++) {
    const n = i[l];
    let c, u, p = -1, g = 0;
    for (; g < n.length && (a.lastIndex = g, u = a.exec(n), u !== null); ) g = a.lastIndex, a === O ? u[1] === "!--" ? a = at : u[1] !== void 0 ? a = ot : u[2] !== void 0 ? (gt.test(u[2]) && (r = RegExp("</" + u[2], "g")), a = x) : u[3] !== void 0 && (a = x) : a === x ? u[0] === ">" ? (a = r ?? O, p = -1) : u[1] === void 0 ? p = -2 : (p = a.lastIndex - u[2].length, c = u[1], a = u[3] === void 0 ? x : u[3] === '"' ? lt : nt) : a === lt || a === nt ? a = x : a === at || a === ot ? a = O : (a = x, r = void 0);
    const $ = a === x && i[l + 1].startsWith("/>") ? " " : "";
    o += a === O ? n + Ct : p >= 0 ? (s.push(c), n.slice(0, p) + _t + n.slice(p) + y + $) : n + y + (p === -2 ? l : $);
  }
  return [bt(i, o + (i[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class W {
  constructor({ strings: t, _$litType$: e }, s) {
    let r;
    this.parts = [];
    let o = 0, a = 0;
    const l = t.length - 1, n = this.parts, [c, u] = Dt(t, e);
    if (this.el = W.createElement(c, s), E.currentNode = this.el.content, e === 2 || e === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (r = E.nextNode()) !== null && n.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const p of r.getAttributeNames()) if (p.endsWith(_t)) {
          const g = u[a++], $ = r.getAttribute(p).split(y), L = /([.?@])?(.*)/.exec(g);
          n.push({ type: 1, index: o, name: L[2], strings: $, ctor: L[1] === "." ? Pt : L[1] === "?" ? Ut : L[1] === "@" ? Wt : q }), r.removeAttribute(p);
        } else p.startsWith(y) && (n.push({ type: 6, index: o }), r.removeAttribute(p));
        if (gt.test(r.tagName)) {
          const p = r.textContent.split(y), g = p.length - 1;
          if (g > 0) {
            r.textContent = B ? B.emptyScript : "";
            for (let $ = 0; $ < g; $++) r.append(p[$], P()), E.nextNode(), n.push({ type: 2, index: ++o });
            r.append(p[g], P());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ft) n.push({ type: 2, index: o });
      else {
        let p = -1;
        for (; (p = r.data.indexOf(y, p + 1)) !== -1; ) n.push({ type: 7, index: o }), p += y.length - 1;
      }
      o++;
    }
  }
  static createElement(t, e) {
    const s = S.createElement("template");
    return s.innerHTML = t, s;
  }
}
function C(i, t, e = i, s) {
  var a, l;
  if (t === I) return t;
  let r = s !== void 0 ? (a = e._$Co) == null ? void 0 : a[s] : e._$Cl;
  const o = U(t) ? void 0 : t._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== o && ((l = r == null ? void 0 : r._$AO) == null || l.call(r, !1), o === void 0 ? r = void 0 : (r = new o(i), r._$AT(i, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = r : e._$Cl = r), r !== void 0 && (t = C(i, r._$AS(i, t.values), r, s)), t;
}
class Mt {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: s } = this._$AD, r = ((t == null ? void 0 : t.creationScope) ?? S).importNode(e, !0);
    E.currentNode = r;
    let o = E.nextNode(), a = 0, l = 0, n = s[0];
    for (; n !== void 0; ) {
      if (a === n.index) {
        let c;
        n.type === 2 ? c = new N(o, o.nextSibling, this, t) : n.type === 1 ? c = new n.ctor(o, n.name, n.strings, this, t) : n.type === 6 && (c = new Nt(o, this, t)), this._$AV.push(c), n = s[++l];
      }
      a !== (n == null ? void 0 : n.index) && (o = E.nextNode(), a++);
    }
    return E.currentNode = S, r;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class N {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, r) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = C(this, t, e), U(t) ? t === d || t == null || t === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : t !== this._$AH && t !== I && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ot(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== d && U(this._$AH) ? this._$AA.nextSibling.data = t : this.T(S.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var o;
    const { values: e, _$litType$: s } = t, r = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = W.createElement(bt(s.h, s.h[0]), this.options)), s);
    if (((o = this._$AH) == null ? void 0 : o._$AD) === r) this._$AH.p(e);
    else {
      const a = new Mt(r, this), l = a.u(this.options);
      a.p(e), this.T(l), this._$AH = a;
    }
  }
  _$AC(t) {
    let e = dt.get(t.strings);
    return e === void 0 && dt.set(t.strings, e = new W(t)), e;
  }
  k(t) {
    J(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, r = 0;
    for (const o of t) r === e.length ? e.push(s = new N(this.O(P()), this.O(P()), this, this.options)) : s = e[r], s._$AI(o), r++;
    r < e.length && (this._$AR(s && s._$AB.nextSibling, r), e.length = r);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const r = st(t).nextSibling;
      st(t).remove(), t = r;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class q {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, r, o) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = o, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = d;
  }
  _$AI(t, e = this, s, r) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) t = C(this, t, e, 0), a = !U(t) || t !== this._$AH && t !== I, a && (this._$AH = t);
    else {
      const l = t;
      let n, c;
      for (t = o[0], n = 0; n < o.length - 1; n++) c = C(this, l[s + n], e, n), c === I && (c = this._$AH[n]), a || (a = !U(c) || c !== this._$AH[n]), c === d ? t = d : t !== d && (t += (c ?? "") + o[n + 1]), this._$AH[n] = c;
    }
    a && !r && this.j(t);
  }
  j(t) {
    t === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Pt extends q {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === d ? void 0 : t;
  }
}
class Ut extends q {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== d);
  }
}
class Wt extends q {
  constructor(t, e, s, r, o) {
    super(t, e, s, r, o), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = C(this, t, e, 0) ?? d) === I) return;
    const s = this._$AH, r = t === d && s !== d || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, o = t !== d && (s === d || r);
    r && this.element.removeEventListener(this.name, this, s), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Nt {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    C(this, t);
  }
}
const G = D.litHtmlPolyfillSupport;
G == null || G(W, N), (D.litHtmlVersions ?? (D.litHtmlVersions = [])).push("3.3.2");
const Rt = (i, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let r = s._$litPart$;
  if (r === void 0) {
    const o = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = r = new N(t.insertBefore(P(), o), o, void 0, e ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const A = globalThis;
class M extends k {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Rt(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return I;
  }
}
var ut;
M._$litElement$ = !0, M.finalized = !0, (ut = A.litElementHydrateSupport) == null || ut.call(A, { LitElement: M });
const K = A.litElementPolyfillSupport;
K == null || K({ LitElement: M });
(A.litElementVersions ?? (A.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Lt = (i) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(i, t);
  }) : customElements.define(i, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const zt = { attribute: !0, type: String, converter: j, reflect: !1, hasChanged: Z }, Ht = (i = zt, t, e) => {
  const { kind: s, metadata: r } = e;
  let o = globalThis.litPropertyMetadata.get(r);
  if (o === void 0 && globalThis.litPropertyMetadata.set(r, o = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), o.set(e.name, i), s === "accessor") {
    const { name: a } = e;
    return { set(l) {
      const n = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(a, n, i, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(a, void 0, i, l), l;
    } };
  }
  if (s === "setter") {
    const { name: a } = e;
    return function(l) {
      const n = this[a];
      t.call(this, l), this.requestUpdate(a, n, i, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function R(i) {
  return (t, e) => typeof e == "object" ? Ht(i, t, e) : ((s, r, o) => {
    const a = r.hasOwnProperty(o);
    return r.constructor.createProperty(o, s), a ? Object.getOwnPropertyDescriptor(r, o) : void 0;
  })(i, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function f(i) {
  return R({ ...i, state: !0, attribute: !1 });
}
const jt = "wishlist_manager";
function Bt(i, t, e, s) {
  if (!i) return ht(e, s);
  const r = `component.${jt}.panel.${t}`;
  let o = e;
  if (typeof i.localize == "function")
    try {
      const a = i.localize(r);
      typeof a == "string" && a.trim() !== "" && a !== r && (o = a);
    } catch {
    }
  return ht(o, s);
}
function ht(i, t) {
  if (!t) return i;
  let e = i;
  for (const [s, r] of Object.entries(t))
    e = e.replaceAll(`{${s}}`, String(r));
  return e;
}
var qt = Object.defineProperty, Ft = Object.getOwnPropertyDescriptor, _ = (i, t, e, s) => {
  for (var r = s > 1 ? void 0 : s ? Ft(t, e) : t, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (r = (s ? a(t, e, r) : a(r)) || r);
  return s && r && qt(t, e, r), r;
};
const b = {
  LIST: "wishlist_manager/wishlists/list",
  CREATE_WL: "wishlist_manager/wishlists/create",
  UPDATE_WL: "wishlist_manager/wishlists/update",
  DELETE_WL: "wishlist_manager/wishlists/delete",
  REORDER_WL: "wishlist_manager/wishlists/reorder",
  REGEN_SHARE: "wishlist_manager/wishlists/regenerate_share",
  CREATE_ITEM: "wishlist_manager/items/create",
  UPDATE_ITEM: "wishlist_manager/items/update",
  DELETE_ITEM: "wishlist_manager/items/delete",
  REORDER_ITEMS: "wishlist_manager/items/reorder",
  SET_STATUS: "wishlist_manager/items/set_status",
  MOVE_ITEM: "wishlist_manager/items/move",
  FETCH_META: "wishlist_manager/metadata/fetch"
};
async function v(i, t) {
  return typeof i.callWS == "function" ? i.callWS(t) : i.connection.sendMessagePromise(t);
}
function ct(i) {
  const t = i.user;
  return !!(t != null && t.is_admin || t != null && t.is_owner);
}
function pt(i) {
  return i === "desired" ? 0 : i === "maybe" ? 1 : 2;
}
function z(i) {
  const t = { total: 0, desired: 0, maybe: 0, purchased: 0 };
  for (const e of i)
    for (const s of e.items)
      s.archived || (t.total += 1, s.status === "purchased" ? t.purchased += 1 : s.status === "maybe" ? t.maybe += 1 : t.desired += 1);
  return t;
}
let m = class extends M {
  constructor() {
    super(...arguments), this.narrow = !1, this._snapshot = null, this._loading = !0, this._error = null, this._selectedWishlistId = "all", this._filterStatus = "all", this._search = "", this._sort = "manual", this._editorOpen = !1, this._editingWishlistId = null, this._editingItem = null, this._isNewItem = !1, this._shareUrl = null, this._dialog = null, this._listMenuOpen = !1, this._editorImageUrl = "", this._editorImageBroken = !1, this._editorBusy = null, this._editorError = null, this._onKeyDown = (i) => {
      i.key === "Escape" && (this._dialog ? this._closeDialog(null) : this._listMenuOpen ? this._listMenuOpen = !1 : this._editorOpen && this._closeEditor());
    }, this._onVisibilityChange = () => {
      document.visibilityState === "visible" && this._refresh();
    }, this._refreshing = !1, this._refreshQueued = !1;
  }
  _t(i, t, e) {
    return Bt(this.hass, i, t, e);
  }
  /**
   * HA hides the default hamburger on some custom-panel routes on mobile.
   * `ha-menu-button` uses the same event to open the drawer.
   */
  _toggleHaSidebar() {
    this.dispatchEvent(
      new Event("hass-toggle-menu", { bubbles: !0, composed: !0 })
    );
  }
  _mobileBack() {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.assign("/");
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("visibilitychange", this._onVisibilityChange), document.addEventListener("keydown", this._onKeyDown), this._refresh();
  }
  disconnectedCallback() {
    document.removeEventListener("visibilitychange", this._onVisibilityChange), document.removeEventListener("keydown", this._onKeyDown), super.disconnectedCallback();
  }
  updated(i) {
    var t, e;
    super.updated(i), i.has("_dialog") && this._dialog && ((e = (t = this.shadowRoot) == null ? void 0 : t.querySelector(".dialog input, .dialog .btn-primary")) == null || e.focus()), !(!i.has("hass") || !this.hass) && (!this._snapshot && !this._refreshing && this._refresh(), queueMicrotask(() => {
      this.isConnected && this.requestUpdate();
    }));
  }
  async _refresh() {
    if (this.hass) {
      if (this._refreshing) {
        this._refreshQueued = !0;
        return;
      }
      this._refreshing = !0, this._loading = !0, this._error = null;
      try {
        const i = await v(this.hass, { type: b.LIST });
        this._snapshot = i, i.wishlists.some(
          (e) => e.id === this._selectedWishlistId
        ) || (this._selectedWishlistId = "all");
      } catch (i) {
        this._error = i instanceof Error ? i.message : String(i);
      } finally {
        this._loading = !1, this._refreshing = !1, this._refreshQueued && (this._refreshQueued = !1, this._refresh());
      }
    }
  }
  _wishlistsSorted() {
    return this._snapshot ? [...this._snapshot.wishlists].sort(
      (i, t) => i.sort_order - t.sort_order
    ) : [];
  }
  _filteredItems() {
    if (!this._snapshot) return [];
    const i = this._search.trim().toLowerCase();
    let t = this._selectedWishlistId === "all" ? this._wishlistsSorted() : this._snapshot.wishlists.filter(
      (l) => l.id === this._selectedWishlistId
    ), e = [];
    for (const l of t)
      for (const n of l.items) {
        if (this._filterStatus === "archived") {
          if (!n.archived) continue;
        } else if (n.archived)
          continue;
        this._filterStatus !== "all" && this._filterStatus !== "archived" && n.status !== this._filterStatus || i && !`${n.title} ${n.description} ${n.notes} ${n.tags.join(" ")}`.toLowerCase().includes(i) || e.push({ wl: l, item: n });
      }
    const s = (l, n) => l.title.localeCompare(n.title), r = (l, n) => n.created_at.localeCompare(l.created_at), o = (l, n) => l.created_at.localeCompare(n.created_at), a = (l, n) => pt(l.status) - pt(n.status) || l.title.localeCompare(n.title);
    if (this._sort === "manual") {
      const l = new Map(t.map((n, c) => [n.id, c]));
      return e.sort(
        (n, c) => l.get(n.wl.id) - l.get(c.wl.id) || n.item.sort_order - c.item.sort_order || o(n.item, c.item)
      ), e.map((n) => n.item);
    }
    return e.sort((l, n) => this._sort === "alpha" ? s(l.item, n.item) : this._sort === "oldest" ? o(l.item, n.item) : this._sort === "status" ? a(l.item, n.item) : r(l.item, n.item)), e.map((l) => l.item);
  }
  _contextForItem(i) {
    if (!this._snapshot) return null;
    for (const t of this._snapshot.wishlists) {
      const e = t.items.find((s) => s.id === i);
      if (e) return { wishlist: t, item: e };
    }
    return null;
  }
  async _mutate(i, t = !0) {
    try {
      await i(), t && await this._refresh();
    } catch (e) {
      this._error = e instanceof Error ? e.message : String(e);
    }
  }
  /**
   * Applies `applyLocal` to a copy of the snapshot right away, then sends the
   * change. On failure the server state is reloaded, which undoes the local edit.
   */
  async _mutateOptimistic(i, t) {
    if (this._snapshot) {
      const e = structuredClone(this._snapshot);
      i(e), this._snapshot = e;
    }
    try {
      await t();
    } catch (e) {
      await this._refresh(), this._error = e instanceof Error ? e.message : String(e);
    }
  }
  _openCreateItem(i) {
    this._openEditor(i, null);
  }
  _openEditItem(i, t) {
    this._openEditor(i, { ...t });
  }
  _openEditor(i, t) {
    this._editingWishlistId = i, this._editingItem = t, this._isNewItem = t === null, this._setEditorImage((t == null ? void 0 : t.image_url) ?? ""), this._editorError = null, this._editorBusy = null, this._editorOpen = !0;
  }
  _closeEditor() {
    this._editorOpen = !1, this._editingItem = null, this._editingWishlistId = null, this._editorError = null;
  }
  _setEditorImage(i) {
    this._editorImageUrl = i, this._editorImageBroken = !1;
  }
  async _saveEditor(i) {
    if (i.preventDefault(), !this.hass || !this._editingWishlistId || this._editorBusy) return;
    const t = i.target, e = new FormData(t), s = String(e.get("title") || "").trim();
    if (!s) return;
    const r = {
      title: s,
      description: String(e.get("description") || ""),
      image_url: String(e.get("image_url") || ""),
      external_url: String(e.get("external_url") || ""),
      notes: String(e.get("notes") || ""),
      status: String(e.get("status") || "desired"),
      price: (() => {
        const a = String(e.get("price") || "").trim();
        if (!a) return null;
        const l = Number(a);
        return Number.isFinite(l) ? l : null;
      })(),
      tags: String(e.get("tags") || "").split(",").map((a) => a.trim()).filter(Boolean),
      favorite: e.get("favorite") === "on",
      archived: e.get("archived") === "on"
    }, o = String(e.get("wishlist_id") || this._editingWishlistId);
    this._editorBusy = "save", this._editorError = null;
    try {
      this._isNewItem ? await v(this.hass, {
        type: b.CREATE_ITEM,
        wishlist_id: o,
        ...r
      }) : this._editingItem && (await v(this.hass, {
        type: b.UPDATE_ITEM,
        wishlist_id: this._editingWishlistId,
        item_id: this._editingItem.id,
        ...r
      }), o !== this._editingWishlistId && await v(this.hass, {
        type: b.MOVE_ITEM,
        wishlist_id: this._editingWishlistId,
        item_id: this._editingItem.id,
        target_wishlist_id: o
      })), this._closeEditor(), await this._refresh();
    } catch (a) {
      this._editorError = a instanceof Error ? a.message : String(a);
    } finally {
      this._editorBusy = null;
    }
  }
  async _deleteCurrentItem() {
    !this.hass || !this._editingWishlistId || !this._editingItem || this._isNewItem || await this._openDialog({
      title: this._t("delete_item_title", "Delete item?"),
      message: this._t("confirm_delete_item", "Delete this item permanently?"),
      confirmLabel: this._t("delete", "Delete"),
      danger: !0
    }) === null || (await this._mutate(
      () => v(this.hass, {
        type: b.DELETE_ITEM,
        wishlist_id: this._editingWishlistId,
        item_id: this._editingItem.id
      })
    ), this._closeEditor());
  }
  async _quickSetStatus(i, t, e) {
    !this.hass || t.status === e || await this._mutateOptimistic(
      (s) => {
        var o;
        const r = (o = s.wishlists.find((a) => a.id === i)) == null ? void 0 : o.items.find((a) => a.id === t.id);
        r && (r.status = e);
      },
      () => v(this.hass, {
        type: b.SET_STATUS,
        wishlist_id: i,
        item_id: t.id,
        status: e
      })
    );
  }
  _openDialog(i) {
    var t;
    return (t = this._dialog) == null || t.resolve(null), new Promise((e) => {
      this._dialog = { ...i, resolve: e };
    });
  }
  _closeDialog(i) {
    const t = this._dialog;
    this._dialog = null, t == null || t.resolve(i);
  }
  _submitDialog(i) {
    if (i.preventDefault(), !this._dialog) return;
    if (this._dialog.inputValue === void 0) {
      this._closeDialog("");
      return;
    }
    const t = i.target, e = String(new FormData(t).get("value") || "").trim();
    e && this._closeDialog(e);
  }
  async _createWishlist() {
    if (!this.hass) return;
    const i = await this._openDialog({
      title: this._t("new_wishlist", "New wishlist"),
      inputValue: "",
      confirmLabel: this._t("create", "Create")
    });
    i && await this._mutate(async () => {
      const t = await v(this.hass, {
        type: b.CREATE_WL,
        name: i,
        icon: "mdi:gift-outline"
      });
      t.wishlist && (this._selectedWishlistId = t.wishlist.id);
    });
  }
  async _renameWishlist(i) {
    if (this._listMenuOpen = !1, !this.hass) return;
    const t = await this._openDialog({
      title: this._t("prompt_rename_wishlist", "Rename wishlist"),
      inputValue: i.name,
      confirmLabel: this._t("save", "Save")
    });
    !t || t === i.name || await this._mutate(
      () => v(this.hass, {
        type: b.UPDATE_WL,
        wishlist_id: i.id,
        name: t
      })
    );
  }
  async _deleteWishlist(i) {
    this._listMenuOpen = !1, !(!this.hass || await this._openDialog({
      title: this._t("delete_wishlist_title", "Delete wishlist?"),
      message: this._t(
        "confirm_delete_wishlist",
        'Delete wishlist "{name}" and all items?',
        { name: i.name }
      ),
      confirmLabel: this._t("delete", "Delete"),
      danger: !0
    }) === null) && (await this._mutate(
      () => v(this.hass, {
        type: b.DELETE_WL,
        wishlist_id: i.id
      })
    ), this._selectedWishlistId === i.id && (this._selectedWishlistId = "all"));
  }
  async _onDropWishlist(i, t) {
    var a;
    i.preventDefault();
    const e = (a = i.dataTransfer) == null ? void 0 : a.getData("text/wishlist-id");
    if (!e || e === t || !this.hass || !this._snapshot || !ct(this.hass))
      return;
    const s = this._wishlistsSorted().map((l) => l.id), r = s.indexOf(e), o = s.indexOf(t);
    r < 0 || o < 0 || (s.splice(r, 1), s.splice(o, 0, e), await this._mutate(
      () => v(this.hass, { type: b.REORDER_WL, wishlist_ids: s })
    ));
  }
  async _onDropItem(i, t, e) {
    var n, c;
    i.preventDefault();
    const s = (n = i.dataTransfer) == null ? void 0 : n.getData("text/item-id");
    if (!s || s === e || !this.hass) return;
    const r = (c = this._snapshot) == null ? void 0 : c.wishlists.find((u) => u.id === t);
    if (!r) return;
    const o = [...r.items].sort(
      (u, p) => u.sort_order - p.sort_order || u.created_at.localeCompare(p.created_at)
    ).map((u) => u.id), a = o.indexOf(s), l = o.indexOf(e);
    a < 0 || l < 0 || (o.splice(a, 1), o.splice(l, 0, s), await this._mutateOptimistic(
      (u) => {
        const p = u.wishlists.find((g) => g.id === t);
        for (const g of (p == null ? void 0 : p.items) ?? [])
          g.sort_order = o.indexOf(g.id);
      },
      () => v(this.hass, {
        type: b.REORDER_ITEMS,
        wishlist_id: t,
        item_ids: o
      })
    ));
  }
  /** Formats with the currency configured in Home Assistant, in the user's language. */
  _formatPrice(i) {
    var e, s, r;
    const t = (s = (e = this.hass) == null ? void 0 : e.config) == null ? void 0 : s.currency;
    if (!t) return String(i);
    try {
      return new Intl.NumberFormat((r = this.hass.locale) == null ? void 0 : r.language, {
        style: "currency",
        currency: t
      }).format(i);
    } catch {
      return `${i} ${t}`;
    }
  }
  async _toggleFavorite(i, t) {
    if (!this.hass) return;
    const e = !t.favorite;
    await this._mutateOptimistic(
      (s) => {
        var o;
        const r = (o = s.wishlists.find((a) => a.id === i)) == null ? void 0 : o.items.find((a) => a.id === t.id);
        r && (r.favorite = e);
      },
      () => v(this.hass, {
        type: b.UPDATE_ITEM,
        wishlist_id: i,
        item_id: t.id,
        favorite: e
      })
    );
  }
  _renderItemCard(i, t, e, s) {
    const r = i.external_url.trim(), o = /^https?:\/\//i.test(r) ? r : "", a = (n) => n.stopPropagation(), l = [
      { value: "desired", label: this._t("action_desired", "Desired") },
      { value: "maybe", label: this._t("action_maybe", "Maybe") },
      { value: "purchased", label: this._t("action_got_it", "Got it") }
    ];
    return h`
      <article
        class="item-card status-${i.status} ${e ? "reorderable" : ""}"
        draggable=${e ? "true" : "false"}
        @dragstart=${(n) => {
      var c;
      (c = n.dataTransfer) == null || c.setData("text/item-id", i.id);
    }}
        @dragover=${(n) => {
      e && n.preventDefault();
    }}
        @drop=${(n) => {
      e && this._onDropItem(n, t.id, i.id);
    }}
        @click=${() => this._openEditItem(t.id, i)}
      >
        <div class="hero">
          ${i.image_url ? h`<img src=${i.image_url} alt="" loading="lazy" />` : h`<div class="hero-placeholder" aria-hidden="true">
                ${i.title.trim().charAt(0).toUpperCase()}
              </div>`}
          <button
            type="button"
            class="hero-btn fav-toggle ${i.favorite ? "on" : ""}"
            aria-pressed=${i.favorite ? "true" : "false"}
            aria-label=${this._t("favorite", "Favorite")}
            title=${this._t("favorite", "Favorite")}
            @click=${(n) => {
      a(n), this._toggleFavorite(t.id, i);
    }}
          >
            ${i.favorite ? "★" : "☆"}
          </button>
          ${o ? h`<a
                class="hero-btn link-btn"
                href=${o}
                target="_blank"
                rel="noopener noreferrer"
                aria-label=${this._t("open_item_link", "Open product link")}
                title=${this._t("open_item_link", "Open product link")}
                @click=${a}
              >
                ↗
              </a>` : d}
        </div>
        <div class="item-body">
          ${s ? h`<div class="item-list-name">${t.name}</div>` : d}
          <button
            type="button"
            class="item-title"
            aria-label=${this._t("edit_item_named", "Edit {title}", {
      title: i.title
    })}
          >
            ${i.title}
          </button>
          ${i.description ? h`<div class="item-desc">${i.description}</div>` : d}
          ${i.price != null ? h`<div class="item-price">${this._formatPrice(i.price)}</div>` : d}
          ${i.tags.length ? h`<div class="item-meta">
                ${i.tags.map((n) => h`<span class="tag">${n}</span>`)}
              </div>` : d}
          <div
            class="status-seg"
            role="group"
            aria-label=${this._t("label_status", "Status")}
            @click=${a}
          >
            ${l.map(
      (n) => h`
                <button
                  type="button"
                  class="status-opt ${n.value} ${i.status === n.value ? "active" : ""}"
                  aria-pressed=${i.status === n.value ? "true" : "false"}
                  @click=${() => this._quickSetStatus(t.id, i, n.value)}
                >
                  ${n.label}
                </button>
              `
    )}
          </div>
        </div>
      </article>
    `;
  }
  async _uploadItemImage(i) {
    var a;
    const t = i.target, e = (a = t.files) == null ? void 0 : a[0];
    if (!e || !this.hass) {
      t.value = "";
      return;
    }
    const s = typeof this.hass.fetchWithAuth == "function" ? this.hass.fetchWithAuth.bind(this.hass) : void 0;
    if (!s) {
      this._editorError = this._t(
        "upload_no_auth",
        "Upload requires Home Assistant sign-in (admin)."
      ), t.value = "";
      return;
    }
    this._editorError = null, this._editorBusy = "upload";
    const r = new FormData();
    r.append("file", e);
    const o = "/api/wishlist_manager/upload_image";
    try {
      const l = await s(o, {
        method: "POST",
        body: r
      }), n = await l.json();
      if (!l.ok)
        throw new Error(n.error || l.statusText);
      n.image_url && this._setEditorImage(n.image_url);
    } catch (l) {
      this._editorError = l instanceof Error ? l.message : String(l);
    } finally {
      this._editorBusy = null, t.value = "";
    }
  }
  async _fetchMetadata() {
    var e, s;
    if (!this.hass) return;
    const i = (e = this.shadowRoot) == null ? void 0 : e.querySelector(
      "form#editor-form"
    ), t = String(((s = i == null ? void 0 : i.querySelector('[name="external_url"]')) == null ? void 0 : s.value) || "").trim();
    if (!t) {
      this._editorError = this._t("error_add_link_first", "Add a link first.");
      return;
    }
    this._editorError = null, this._editorBusy = "meta";
    try {
      const r = await v(this.hass, {
        type: b.FETCH_META,
        url: t
      });
      if (!i) return;
      const o = i.querySelector('[name="title"]'), a = i.querySelector(
        '[name="description"]'
      );
      r.title && o && !o.value && (o.value = r.title), r.image && !this._editorImageUrl && this._setEditorImage(r.image), r.description && a && !a.value && (a.value = r.description);
    } catch (r) {
      this._editorError = r instanceof Error ? r.message : String(r);
    } finally {
      this._editorBusy = null;
    }
  }
  async _enableShare(i) {
    if (this._listMenuOpen = !1, !!this.hass)
      try {
        const t = await v(this.hass, {
          type: b.REGEN_SHARE,
          wishlist_id: i.id
        }), e = window.location.origin;
        this._shareUrl = `${e}/api/wishlist_manager/public/${t.share_token}`, await this._refresh();
      } catch (t) {
        this._error = t instanceof Error ? t.message : String(t);
      }
  }
  _copyShare() {
    this._shareUrl && navigator.clipboard.writeText(this._shareUrl);
  }
  _selectWishlist(i) {
    this._selectedWishlistId = i, this._listMenuOpen = !1, this._shareUrl = null;
  }
  _scopeLists() {
    return this._snapshot ? this._selectedWishlistId === "all" ? this._snapshot.wishlists : this._snapshot.wishlists.filter(
      (i) => i.id === this._selectedWishlistId
    ) : [];
  }
  _openCreateItemForSelection() {
    const i = this._wishlistsSorted()[0], t = this._selectedWishlistId === "all" ? i == null ? void 0 : i.id : this._selectedWishlistId;
    t && this._openCreateItem(t);
  }
  _renderTab(i, t, e, s) {
    const r = this._selectedWishlistId === i;
    return h`
      <button
        type="button"
        role="tab"
        class="tab ${r ? "active" : ""}"
        aria-selected=${r ? "true" : "false"}
        draggable=${s ? "true" : "false"}
        @dragstart=${(o) => {
      var a;
      (a = o.dataTransfer) == null || a.setData("text/wishlist-id", i);
    }}
        @dragover=${(o) => {
      s && o.preventDefault();
    }}
        @drop=${(o) => {
      s && this._onDropWishlist(o, i);
    }}
        @click=${() => this._selectWishlist(i)}
      >
        <span class="tab-label">${t}</span>
        <span class="tab-count">${e}</span>
      </button>
    `;
  }
  _renderListMenu(i) {
    return h`
      <div class="menu-wrap">
        <button
          type="button"
          class="btn-icon"
          aria-label=${this._t("list_menu", "List options")}
          aria-haspopup="menu"
          aria-expanded=${this._listMenuOpen ? "true" : "false"}
          @click=${() => {
      this._listMenuOpen = !this._listMenuOpen;
    }}
        >
          ⋮
        </button>
        ${this._listMenuOpen ? h`
              <div
                class="menu-scrim"
                @click=${() => {
      this._listMenuOpen = !1;
    }}
              ></div>
              <div class="menu" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  @click=${() => this._renameWishlist(i)}
                >
                  ${this._t("rename", "Rename")}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  @click=${() => this._enableShare(i)}
                >
                  ${this._t("share_link", "Share link")}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  class="danger"
                  @click=${() => this._deleteWishlist(i)}
                >
                  ${this._t("delete", "Delete")}
                </button>
              </div>
            ` : d}
      </div>
    `;
  }
  _renderStatusChips() {
    const i = [
      { value: "all", label: this._t("chip_all", "All") },
      { value: "desired", label: this._t("stat_desired", "Desired") },
      { value: "maybe", label: this._t("filter_maybe", "Maybe") },
      { value: "purchased", label: this._t("stat_purchased", "Purchased") },
      { value: "archived", label: this._t("chip_archived", "Archived") }
    ];
    return h`
      <div class="segmented" role="group">
        ${i.map(
      (t) => h`
            <button
              type="button"
              class="seg ${this._filterStatus === t.value ? "active" : ""}"
              aria-pressed=${this._filterStatus === t.value ? "true" : "false"}
              @click=${() => {
        this._filterStatus = t.value;
      }}
            >
              ${t.label}
            </button>
          `
    )}
      </div>
    `;
  }
  _renderEmptyState(i, t) {
    if (!t)
      return h`
        <div class="empty">
          <p>${this._t("empty_no_lists", "No wishlists yet.")}</p>
          ${i ? h`<button class="btn btn-primary" @click=${this._createWishlist}>
                ${this._t("new_wishlist", "New wishlist")}
              </button>` : d}
        </div>
      `;
    const e = z(this._scopeLists()).total === 0, s = this._filterStatus === "all" && !this._search.trim();
    return h`
      <div class="empty">
        ${e && s ? this._t("empty_list", "Nothing here yet. Add your first item.") : this._t("no_items_filter", "No items match your filters.")}
      </div>
    `;
  }
  _renderEditor(i, t) {
    const e = this._editingItem, s = this._editorBusy, r = this._editorImageUrl.trim(), o = !!(e && (e.notes || e.tags.length || e.favorite || e.archived)), a = (e == null ? void 0 : e.status) ?? "desired";
    return h`
      <div
        class="modal-backdrop"
        @click=${(l) => {
      l.target === l.currentTarget && this._closeEditor();
    }}
      >
        <form
          id="editor-form"
          class="modal editor"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editor-title"
          @submit=${this._saveEditor}
        >
          <div class="editor-header">
            <h2 id="editor-title">
              ${this._isNewItem ? this._t("editor_new", "New item") : this._t("editor_edit", "Edit item")}
            </h2>
            <button
              type="button"
              class="btn-icon btn-icon-small"
              aria-label=${this._t("close", "Close")}
              @click=${this._closeEditor}
            >
              ✕
            </button>
          </div>

          <div class="editor-body">
            ${this._editorError ? h`<div class="error" role="alert">
                  <span>${this._editorError}</span>
                </div>` : d}

            ${i.length > 1 || this._isNewItem ? h`<div class="field">
                  <label for="f-list">${this._t("label_wishlist", "List")}</label>
                  <select id="f-list" name="wishlist_id">
                    ${i.map(
      (l) => h`<option
                        value=${l.id}
                        ?selected=${l.id === this._editingWishlistId}
                      >
                        ${l.name}
                      </option>`
    )}
                  </select>
                </div>` : d}

            <div class="field">
              <label for="f-link">
                ${this._t("label_external_link", "External link")}
              </label>
              <div class="input-with-action">
                <input
                  id="f-link"
                  name="external_url"
                  inputmode="url"
                  placeholder="https://…"
                  .value=${(e == null ? void 0 : e.external_url) ?? ""}
                />
                <button
                  type="button"
                  class="btn btn-ghost"
                  ?disabled=${s !== null}
                  @click=${() => this._fetchMetadata()}
                >
                  ${s === "meta" ? this._t("fetching", "Fetching…") : this._t("fill_from_link", "Fill from link")}
                </button>
              </div>
              <span class="hint">
                ${this._t(
      "fill_hint",
      "Paste a store link to fill in title, image and description."
    )}
              </span>
            </div>

            <div class="field">
              <label for="f-title">${this._t("label_title", "Title")}</label>
              <input id="f-title" name="title" required .value=${(e == null ? void 0 : e.title) ?? ""} />
            </div>

            <div class="field">
              <span class="field-label-like">${this._t("label_image", "Image")}</span>
              <div class="image-row">
                <div class="image-preview">
                  ${r && !this._editorImageBroken ? h`<img
                        src=${r}
                        alt=""
                        @error=${() => {
      this._editorImageBroken = !0;
    }}
                      />` : h`<span>${this._t("no_image", "No image")}</span>`}
                </div>
                <div class="image-inputs">
                  <input
                    name="image_url"
                    aria-label=${this._t("label_image_url", "Image URL")}
                    placeholder=${this._t("label_image_url", "Image URL")}
                    .value=${this._editorImageUrl}
                    @input=${(l) => this._setEditorImage(l.target.value)}
                  />
                  <div class="row">
                    ${t ? h`<div class="wm-file-upload">
                          <button
                            type="button"
                            class="btn btn-ghost"
                            ?disabled=${s !== null}
                            @click=${(l) => {
      var n, c;
      (c = (n = l.currentTarget.closest(".wm-file-upload")) == null ? void 0 : n.querySelector('input[type="file"]')) == null || c.click();
    }}
                          >
                            ${s === "upload" ? this._t("uploading", "Uploading…") : this._t("choose_image_file", "Choose image file")}
                          </button>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/gif,image/webp"
                            @change=${(l) => this._uploadItemImage(l)}
                          />
                        </div>` : d}
                    ${r ? h`<button
                          type="button"
                          class="btn btn-ghost"
                          @click=${() => this._setEditorImage("")}
                        >
                          ${this._t("remove_image", "Remove image")}
                        </button>` : d}
                  </div>
                </div>
              </div>
              ${t ? h`<span class="hint">
                    ${this._t(
      "upload_hint",
      "JPEG, PNG, GIF or WebP, max 5 MB. Files are stored under /config/www/wishlist_manager/ and shown as /local/…"
    )}
                  </span>` : d}
            </div>

            <div class="field-pair">
              <div class="field">
                <label for="f-price">${this._t("label_price", "Price (optional)")}</label>
                <input
                  id="f-price"
                  name="price"
                  type="number"
                  step="0.01"
                  inputmode="decimal"
                  .value=${(e == null ? void 0 : e.price) != null ? String(e.price) : ""}
                />
              </div>
              <div class="field">
                <label for="f-status">${this._t("label_status", "Status")}</label>
                <select id="f-status" name="status">
                  <option value="desired" ?selected=${a === "desired"}>
                    ${this._t("filter_desired", "Desired")}
                  </option>
                  <option value="maybe" ?selected=${a === "maybe"}>
                    ${this._t("filter_maybe", "Maybe")}
                  </option>
                  <option value="purchased" ?selected=${a === "purchased"}>
                    ${this._t("filter_purchased", "Purchased")}
                  </option>
                </select>
              </div>
            </div>

            <div class="field">
              <label for="f-desc">${this._t("label_description", "Description")}</label>
              <textarea id="f-desc" name="description" .value=${(e == null ? void 0 : e.description) ?? ""}></textarea>
            </div>

            <details class="more" ?open=${o}>
              <summary>${this._t("more_details", "More details")}</summary>
              <div class="field">
                <label for="f-notes">${this._t("label_notes", "Notes")}</label>
                <textarea id="f-notes" name="notes" .value=${(e == null ? void 0 : e.notes) ?? ""}></textarea>
              </div>
              <div class="field">
                <label for="f-tags">${this._t("label_tags", "Tags (comma separated)")}</label>
                <input id="f-tags" name="tags" .value=${((e == null ? void 0 : e.tags) ?? []).join(", ")} />
              </div>
              <div class="row checks">
                <label>
                  <input type="checkbox" name="favorite" ?checked=${e == null ? void 0 : e.favorite} />
                  ${this._t("favorite", "Favorite")}
                </label>
                <label>
                  <input type="checkbox" name="archived" ?checked=${e == null ? void 0 : e.archived} />
                  ${this._t("archived", "Archived")}
                </label>
              </div>
            </details>
          </div>

          <div class="editor-footer">
            ${this._isNewItem ? d : h`<button
                  type="button"
                  class="btn btn-ghost btn-delete"
                  ?disabled=${s !== null}
                  @click=${() => this._deleteCurrentItem()}
                >
                  ${this._t("delete", "Delete")}
                </button>`}
            <span class="spacer"></span>
            <button type="button" class="btn btn-ghost" @click=${this._closeEditor}>
              ${this._t("cancel", "Cancel")}
            </button>
            <button class="btn btn-primary" type="submit" ?disabled=${s !== null}>
              ${this._t("save", "Save")}
            </button>
          </div>
        </form>
      </div>
    `;
  }
  _renderDialog() {
    const i = this._dialog;
    return i ? h`
      <div
        class="modal-backdrop dialog-backdrop"
        @click=${(t) => {
      t.target === t.currentTarget && this._closeDialog(null);
    }}
      >
        <form
          class="modal dialog"
          role="dialog"
          aria-modal="true"
          @submit=${this._submitDialog}
        >
          <h2>${i.title}</h2>
          ${i.message ? h`<p class="dialog-message">${i.message}</p>` : d}
          ${i.inputValue !== void 0 ? h`<div class="field">
                <input
                  name="value"
                  required
                  aria-label=${i.title}
                  .value=${i.inputValue}
                />
              </div>` : d}
          <div class="row dialog-actions">
            <button
              type="button"
              class="btn btn-ghost"
              @click=${() => this._closeDialog(null)}
            >
              ${this._t("cancel", "Cancel")}
            </button>
            <button
              type="submit"
              class="btn btn-primary ${i.danger ? "btn-danger" : ""}"
            >
              ${i.confirmLabel}
            </button>
          </div>
        </form>
      </div>
    ` : d;
  }
  render() {
    if (!this.hass)
      return h`<div class="empty">
        ${this._t("waiting_ha", "Waiting for Home Assistant…")}
      </div>`;
    if (this._loading && !this._snapshot)
      return h`<div class="empty">${this._t("loading", "Loading wishlists…")}</div>`;
    const i = ct(this.hass), t = this._sort === "manual", e = this._wishlistsSorted(), s = e.find((a) => a.id === this._selectedWishlistId), r = z(this._scopeLists()), o = this._filteredItems();
    return h`
      ${this.narrow ? h`
            <div class="mobile-topbar">
              <button
                type="button"
                class="btn-icon"
                aria-label=${this._t("open_sidebar", "Open menu")}
                @click=${this._toggleHaSidebar}
              >
                ☰
              </button>
              <span class="mobile-title">
                ${this._t("mobile_header_title", "Wishlist Manager")}
              </span>
              <button
                type="button"
                class="btn btn-ghost btn-back"
                @click=${this._mobileBack}
              >
                ${this._t("back", "Back")}
              </button>
            </div>
          ` : d}

      ${this._error ? h`<div class="error" role="alert">
            <span>${this._error}</span>
            <button
              type="button"
              class="btn-icon btn-icon-small"
              aria-label=${this._t("close", "Close")}
              @click=${() => {
      this._error = null;
    }}
            >
              ✕
            </button>
          </div>` : d}

      <header class="header">
        <nav class="tabs" role="tablist">
          ${this._renderTab(
      "all",
      this._t("tab_all", "All"),
      z(e).total,
      !1
    )}
          ${e.map(
      (a) => this._renderTab(a.id, a.name, z([a]).total, i)
    )}
          ${i ? h`<button
                type="button"
                class="tab tab-add"
                @click=${this._createWishlist}
              >
                + ${this._t("new_wishlist", "New wishlist")}
              </button>` : d}
        </nav>
        ${i && s ? this._renderListMenu(s) : d}
      </header>

      ${this._shareUrl ? h`
            <div class="share-box field">
              <label>${this._t("share_public_label", "Public link (read-only)")}</label>
              <div class="row">
                <input readonly style="flex:1" .value=${this._shareUrl} />
                <button type="button" class="btn" @click=${this._copyShare}>
                  ${this._t("copy", "Copy")}
                </button>
                <button
                  type="button"
                  class="btn btn-ghost"
                  @click=${() => {
      this._shareUrl = null;
    }}
                >
                  ${this._t("close", "Close")}
                </button>
              </div>
            </div>
          ` : d}

      <div class="filters">
        <input
          type="search"
          placeholder=${this._t("search_placeholder", "Search title, notes, tags…")}
          .value=${this._search}
          @input=${(a) => {
      this._search = a.target.value;
    }}
        />
        ${this._renderStatusChips()}
        <select
          class="sort"
          aria-label=${this._t("label_sort", "Sort")}
          @change=${(a) => {
      this._sort = a.target.value;
    }}
        >
          <option value="manual" ?selected=${this._sort === "manual"}>
            ${this._t("sort_manual", "My order")}
          </option>
          <option value="newest" ?selected=${this._sort === "newest"}>
            ${this._t("sort_newest", "Newest")}
          </option>
          <option value="oldest" ?selected=${this._sort === "oldest"}>
            ${this._t("sort_oldest", "Oldest")}
          </option>
          <option value="alpha" ?selected=${this._sort === "alpha"}>
            ${this._t("sort_alpha", "A–Z")}
          </option>
          <option value="status" ?selected=${this._sort === "status"}>
            ${this._t("sort_status", "Status")}
          </option>
        </select>
        <button
          type="button"
          class="btn-icon"
          aria-label=${this._t("refresh", "Refresh")}
          title=${this._t("refresh", "Refresh")}
          @click=${() => this._refresh()}
        >
          ⟳
        </button>
      </div>

      ${e.length > 0 ? h`<div class="counters">
            ${this._t(
      "counters",
      "{total} items · {desired} desired · {maybe} maybe · {purchased} purchased",
      r
    )}
          </div>` : d}
      <div class="grid">
        ${o.map((a) => {
      const l = this._contextForItem(a.id);
      return l ? this._renderItemCard(
        a,
        l.wishlist,
        t,
        this._selectedWishlistId === "all"
      ) : d;
    })}
      </div>

      ${o.length === 0 ? this._renderEmptyState(i, e.length > 0) : d}

      ${e.length > 0 ? h`<button
            type="button"
            class="fab"
            aria-label=${this._t("add_item", "Add item")}
            @click=${() => this._openCreateItemForSelection()}
          >
            <span class="fab-plus">+</span>
            ${this.narrow ? d : h`<span>${this._t("add_item", "Add item")}</span>`}
          </button>` : d}

      ${this._editorOpen ? this._renderEditor(e, i) : d}

      ${this._renderDialog()}
    `;
  }
};
m.styles = $t`
    :host {
      display: block;
      min-height: 100%;
      padding: 16px 16px 96px;
      box-sizing: border-box;
      background: var(--lovelace-background, var(--primary-background-color));
      color: var(--primary-text-color);
      --wm-radius: 16px;
      --wm-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
      --wm-card-bg: var(--card-background-color, rgba(255, 255, 255, 0.06));
      --wm-muted: var(--secondary-text-color);
      --wm-accent: var(--primary-color);
      --wm-border: var(--divider-color, rgba(127, 127, 127, 0.2));
      transition: background 0.25s ease, color 0.2s ease;
    }

    .btn {
      border: none;
      border-radius: 12px;
      padding: 10px 16px;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      background: color-mix(in srgb, var(--wm-accent) 18%, transparent);
      color: var(--wm-accent);
      transition: transform 0.15s ease, box-shadow 0.2s ease,
        background 0.2s ease;
    }

    .btn:hover {
      transform: translateY(-1px);
      box-shadow: var(--wm-shadow);
    }

    .btn-primary {
      background: var(--wm-accent);
      color: var(--text-primary-color, #fff);
    }

    .btn-ghost {
      background: transparent;
      border: 1px solid var(--wm-border);
      color: inherit;
    }

    @keyframes fadeUp {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 16px;
    }

    .item-card {
      background: var(--wm-card-bg);
      border-radius: var(--wm-radius);
      border: 1px solid var(--wm-border);
      box-shadow: var(--wm-shadow);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.25s ease;
      animation: fadeUp 0.45s ease both;
    }

    .item-card.reorderable {
      cursor: grab;
    }

    .item-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
    }

    .item-card .hero {
      position: relative;
      height: 160px;
      background: linear-gradient(
        145deg,
        color-mix(in srgb, var(--wm-accent) 25%, transparent),
        transparent
      );
    }

    .item-card .hero img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .hero-placeholder {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3.5rem;
      font-weight: 700;
      color: color-mix(in srgb, var(--wm-accent) 55%, transparent);
      user-select: none;
    }

    .item-card.status-purchased .hero {
      opacity: 0.55;
    }

    .hero-btn {
      position: absolute;
      top: 10px;
      width: 36px;
      height: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: none;
      border-radius: 999px;
      background: rgba(0, 0, 0, 0.45);
      color: #fff;
      font: inherit;
      font-size: 1.15rem;
      line-height: 1;
      text-decoration: none;
      cursor: pointer;
      backdrop-filter: blur(6px);
    }

    .hero-btn:hover {
      background: rgba(0, 0, 0, 0.65);
    }

    .fav-toggle {
      left: 10px;
    }

    .fav-toggle.on {
      color: #ffc107;
    }

    .link-btn {
      right: 10px;
    }

    .item-body {
      padding: 12px 16px 16px;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .item-list-name {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--wm-muted);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .item-title {
      padding: 0;
      border: none;
      background: none;
      color: inherit;
      text-align: left;
      font: inherit;
      font-weight: 700;
      font-size: 1.05rem;
      line-height: 1.3;
      cursor: inherit;
    }

    .item-card.status-purchased .item-title {
      color: var(--wm-muted);
    }

    .item-desc {
      color: var(--wm-muted);
      font-size: 0.88rem;
      line-height: 1.45;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .item-price {
      font-weight: 700;
      font-size: 1.05rem;
    }

    .wm-file-upload {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .wm-file-upload input[type="file"] {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .item-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .tag {
      font-size: 0.72rem;
      padding: 2px 8px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--wm-muted) 18%, transparent);
      color: var(--wm-muted);
    }

    .status-seg {
      display: flex;
      gap: 2px;
      margin-top: auto;
      padding: 3px;
      border-radius: 10px;
      border: 1px solid var(--wm-border);
      cursor: default;
    }

    .status-opt {
      flex: 1;
      padding: 7px 4px;
      border: none;
      border-radius: 7px;
      background: transparent;
      color: var(--wm-muted);
      font: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }

    .status-opt:hover {
      background: color-mix(in srgb, var(--wm-muted) 12%, transparent);
    }

    .status-opt.active {
      color: #fff;
    }

    .status-opt.desired.active {
      background: #43a047;
    }

    .status-opt.maybe.active {
      background: #fb8c00;
    }

    .status-opt.purchased.active {
      background: #1e88e5;
    }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      z-index: 1000;
      padding: 16px;
      box-sizing: border-box;
      animation: fadeIn 0.2s ease;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .modal {
      width: min(520px, 100%);
      max-height: 90vh;
      overflow: auto;
      background: var(--wm-card-bg);
      border-radius: var(--wm-radius) var(--wm-radius) 0 0;
      padding: 20px;
      border: 1px solid var(--wm-border);
      box-shadow: var(--wm-shadow);
      animation: slideUp 0.28s ease;
    }

    @media (min-width: 600px) {
      .modal-backdrop {
        align-items: center;
      }
      .modal {
        border-radius: var(--wm-radius);
      }
    }

    @keyframes slideUp {
      from {
        transform: translateY(24px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .modal h2 {
      margin: 0 0 16px;
      font-size: 1.25rem;
    }

    .field {
      margin-bottom: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .field label,
    .field .field-label-like {
      font-size: 0.82rem;
      color: var(--wm-muted);
      font-weight: 600;
    }

    .field input,
    .field textarea,
    .field select {
      border-radius: 10px;
      border: 1px solid var(--wm-border);
      padding: 10px 12px;
      font: inherit;
      background: var(--primary-background-color);
      color: inherit;
    }

    .field textarea {
      min-height: 72px;
      resize: vertical;
    }

    .row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      align-items: center;
    }

    /* Editor: fixed header and footer, scrolling body. */
    .modal.editor {
      display: flex;
      flex-direction: column;
      padding: 0;
      overflow: hidden;
      background: var(--card-background-color, var(--primary-background-color));
    }

    .editor-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 20px 8px;
    }

    .editor-header h2 {
      margin: 0;
    }

    .editor-body {
      flex: 1;
      overflow-y: auto;
      padding: 8px 20px 12px;
    }

    .editor-footer {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      border-top: 1px solid var(--wm-border);
    }

    .editor-footer .spacer {
      flex: 1;
    }

    .btn-delete {
      color: var(--error-color, #f44336);
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: default;
      transform: none;
      box-shadow: none;
    }

    .hint {
      font-size: 0.78rem;
      color: var(--wm-muted);
      line-height: 1.4;
    }

    .input-with-action {
      display: flex;
      gap: 8px;
    }

    .input-with-action input {
      flex: 1;
      min-width: 0;
    }

    .input-with-action .btn {
      flex: 0 0 auto;
      white-space: nowrap;
    }

    .image-row {
      display: flex;
      gap: 12px;
      align-items: flex-start;
    }

    .image-preview {
      flex: 0 0 96px;
      height: 96px;
      border-radius: 12px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      font-size: 0.75rem;
      color: var(--wm-muted);
      border: 1px dashed var(--wm-border);
      background: color-mix(in srgb, var(--wm-muted) 8%, transparent);
    }

    .image-preview img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .image-inputs {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .image-inputs .btn {
      padding: 8px 12px;
      font-size: 0.85rem;
    }

    .field-pair {
      display: grid;
      /* minmax(0, …) lets the inputs shrink instead of overflowing on phones. */
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 12px;
    }

    .field-pair input,
    .field-pair select {
      min-width: 0;
      width: 100%;
      box-sizing: border-box;
    }

    .more {
      margin-top: 4px;
      border-top: 1px solid var(--wm-border);
      padding-top: 12px;
    }

    .more summary {
      cursor: pointer;
      font-weight: 600;
      color: var(--wm-muted);
      margin-bottom: 12px;
    }

    .checks label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .empty {
      text-align: center;
      padding: 48px 16px;
      color: var(--wm-muted);
    }


    .btn-danger {
      background: var(--error-color, #f44336);
      color: #fff;
    }

    .btn-icon {
      min-width: 40px;
      min-height: 40px;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font: inherit;
      font-size: 1.2rem;
      line-height: 1;
      border-radius: 12px;
      background: transparent;
      color: inherit;
      border: 1px solid var(--wm-border);
      cursor: pointer;
    }

    .btn-icon-small {
      min-width: 28px;
      min-height: 28px;
      font-size: 0.9rem;
      border: none;
    }

    .error {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin: 0 0 12px;
      padding: 8px 8px 8px 14px;
      border-radius: 12px;
      color: var(--error-color, #f44336);
      background: color-mix(in srgb, var(--error-color, #f44336) 10%, transparent);
      font-size: 0.9rem;
    }

    .header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
      border-bottom: 1px solid var(--wm-border);
    }

    .tabs {
      flex: 1;
      display: flex;
      gap: 4px;
      overflow-x: auto;
      scrollbar-width: thin;
    }

    .tab {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      border: none;
      border-bottom: 3px solid transparent;
      background: transparent;
      color: var(--wm-muted);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }

    .tab:hover {
      color: var(--primary-text-color);
    }

    .tab.active {
      color: var(--wm-accent);
      border-bottom-color: var(--wm-accent);
    }

    .tab[draggable="true"] {
      cursor: grab;
    }

    .tab-count {
      font-size: 0.75rem;
      padding: 1px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--wm-muted) 15%, transparent);
    }

    .tab.active .tab-count {
      background: color-mix(in srgb, var(--wm-accent) 15%, transparent);
    }

    .tab-add {
      font-weight: 500;
    }

    .menu-wrap {
      position: relative;
      flex: 0 0 auto;
      margin-bottom: 4px;
    }

    .menu-scrim {
      position: fixed;
      inset: 0;
      z-index: 9;
    }

    .menu {
      position: absolute;
      right: 0;
      top: calc(100% + 4px);
      z-index: 10;
      min-width: 180px;
      display: flex;
      flex-direction: column;
      padding: 6px;
      border-radius: 12px;
      border: 1px solid var(--wm-border);
      background: var(--card-background-color, var(--primary-background-color));
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }

    .menu button {
      text-align: left;
      padding: 10px 12px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .menu button:hover {
      background: color-mix(in srgb, var(--wm-muted) 12%, transparent);
    }

    .menu button.danger {
      color: var(--error-color, #f44336);
    }

    .share-box {
      margin-bottom: 12px;
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-bottom: 8px;
    }

    .filters input[type="search"],
    .filters select {
      border-radius: 12px;
      border: 1px solid var(--wm-border);
      padding: 9px 12px;
      background: var(--wm-card-bg);
      color: inherit;
      font: inherit;
    }

    .filters input[type="search"] {
      flex: 1 1 220px;
      min-width: 0;
    }

    .segmented {
      display: inline-flex;
      max-width: 100%;
      box-sizing: border-box;
      overflow-x: auto;
      scrollbar-width: none;
      gap: 4px;
      padding: 3px;
      border-radius: 12px;
      border: 1px solid var(--wm-border);
      background: var(--wm-card-bg);
    }

    .seg {
      flex: 0 0 auto;
      white-space: nowrap;
      padding: 6px 12px;
      border: none;
      border-radius: 9px;
      background: transparent;
      color: var(--wm-muted);
      font: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
    }

    .seg.active {
      background: var(--wm-accent);
      color: var(--text-primary-color, #fff);
    }

    .counters {
      color: var(--wm-muted);
      font-size: 0.85rem;
      margin: 4px 2px 16px;
    }

    .fab {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 5;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 56px;
      min-width: 56px;
      justify-content: center;
      padding: 0 20px;
      border: none;
      border-radius: 16px;
      background: var(--wm-accent);
      color: var(--text-primary-color, #fff);
      font: inherit;
      font-weight: 700;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
      cursor: pointer;
    }

    .fab-plus {
      font-size: 1.6rem;
      line-height: 1;
    }

    :host([narrow]) .fab {
      right: 16px;
      bottom: 16px;
      padding: 0;
    }

    .dialog-backdrop {
      z-index: 1100;
    }

    .dialog {
      width: min(400px, 100%);
    }

    .dialog-message {
      margin: 0 0 16px;
      color: var(--wm-muted);
      line-height: 1.45;
    }

    .dialog-actions {
      justify-content: flex-end;
      margin-top: 8px;
    }

    .empty p {
      margin: 0 0 16px;
    }

    .mobile-topbar {
      position: sticky;
      top: 0;
      z-index: 6;
      display: flex;
      align-items: center;
      gap: 10px;
      margin: -16px -16px 14px -16px;
      padding: 10px 16px;
      background: var(--app-header-background-color, var(--wm-card-bg));
      color: var(--app-header-text-color, var(--primary-text-color));
      border-bottom: 1px solid var(--wm-border);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
    }

    .mobile-topbar .btn-icon {
      min-width: 44px;
      min-height: 44px;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1.35rem;
      line-height: 1;
      border-radius: 12px;
      background: color-mix(in srgb, var(--wm-accent) 15%, transparent);
      color: inherit;
      border: 1px solid var(--wm-border);
      cursor: pointer;
    }

    .mobile-topbar .mobile-title {
      flex: 1;
      font-weight: 700;
      font-size: 1.05rem;
      letter-spacing: -0.02em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .mobile-topbar .btn-back {
      padding: 8px 12px;
      font-size: 0.88rem;
    }
  `;
_([
  R({ attribute: !1 })
], m.prototype, "hass", 2);
_([
  R({ type: Boolean, reflect: !0 })
], m.prototype, "narrow", 2);
_([
  R({ attribute: !1 })
], m.prototype, "route", 2);
_([
  R({ attribute: !1 })
], m.prototype, "panel", 2);
_([
  f()
], m.prototype, "_snapshot", 2);
_([
  f()
], m.prototype, "_loading", 2);
_([
  f()
], m.prototype, "_error", 2);
_([
  f()
], m.prototype, "_selectedWishlistId", 2);
_([
  f()
], m.prototype, "_filterStatus", 2);
_([
  f()
], m.prototype, "_search", 2);
_([
  f()
], m.prototype, "_sort", 2);
_([
  f()
], m.prototype, "_editorOpen", 2);
_([
  f()
], m.prototype, "_editingWishlistId", 2);
_([
  f()
], m.prototype, "_editingItem", 2);
_([
  f()
], m.prototype, "_isNewItem", 2);
_([
  f()
], m.prototype, "_shareUrl", 2);
_([
  f()
], m.prototype, "_dialog", 2);
_([
  f()
], m.prototype, "_listMenuOpen", 2);
_([
  f()
], m.prototype, "_editorImageUrl", 2);
_([
  f()
], m.prototype, "_editorImageBroken", 2);
_([
  f()
], m.prototype, "_editorBusy", 2);
_([
  f()
], m.prototype, "_editorError", 2);
m = _([
  Lt("wishlist-manager-panel")
], m);
export {
  m as WishlistManagerPanel
};
