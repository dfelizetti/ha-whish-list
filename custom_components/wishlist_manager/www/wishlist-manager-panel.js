/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const q = globalThis, Z = q.ShadowRoot && (q.ShadyCSS === void 0 || q.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, J = Symbol(), at = /* @__PURE__ */ new WeakMap();
let $t = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== J) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Z && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = at.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && at.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const St = (i) => new $t(typeof i == "string" ? i : i + "", void 0, J), At = (i, ...t) => {
  const e = i.length === 1 ? i[0] : t.reduce((s, r, a) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[a + 1], i[0]);
  return new $t(e, i, J);
}, kt = (i, t) => {
  if (Z) i.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), r = q.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = e.cssText, i.appendChild(s);
  }
}, ot = Z ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return St(e);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: It, defineProperty: Ct, getOwnPropertyDescriptor: Ot, getOwnPropertyNames: Tt, getOwnPropertySymbols: Dt, getPrototypeOf: Pt } = Object, x = globalThis, nt = x.trustedTypes, Mt = nt ? nt.emptyScript : "", G = x.reactiveElementPolyfillSupport, M = (i, t) => i, F = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? Mt : null;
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
} }, X = (i, t) => !It(i, t), lt = { attribute: !0, type: String, converter: F, reflect: !1, useDefault: !1, hasChanged: X };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), x.litPropertyMetadata ?? (x.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let O = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = lt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(t, s, e);
      r !== void 0 && Ct(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: r, set: a } = Ot(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: r, set(o) {
      const l = r == null ? void 0 : r.call(this);
      a == null || a.call(this, o), this.requestUpdate(t, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? lt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(M("elementProperties"))) return;
    const t = Pt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(M("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(M("properties"))) {
      const e = this.properties, s = [...Tt(e), ...Dt(e)];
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
      for (const r of s) e.unshift(ot(r));
    } else t !== void 0 && e.push(ot(t));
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
    return kt(t, this.constructor.elementStyles), t;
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
    var a;
    const s = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, s);
    if (r !== void 0 && s.reflect === !0) {
      const o = (((a = s.converter) == null ? void 0 : a.toAttribute) !== void 0 ? s.converter : F).toAttribute(e, s.type);
      this._$Em = t, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var a, o;
    const s = this.constructor, r = s._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const l = s.getPropertyOptions(r), n = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((a = l.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? l.converter : F;
      this._$Em = r;
      const d = n.fromAttribute(e, l.type);
      this[r] = d ?? ((o = this._$Ej) == null ? void 0 : o.get(r)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, r = !1, a) {
    var o;
    if (t !== void 0) {
      const l = this.constructor;
      if (r === !1 && (a = this[t]), s ?? (s = l.getPropertyOptions(t)), !((s.hasChanged ?? X)(a, e) || s.useDefault && s.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(l._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: r, wrapped: a }, o) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), a !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), r === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
        for (const [a, o] of this._$Ep) this[a] = o;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [a, o] of r) {
        const { wrapped: l } = o, n = this[a];
        l !== !0 || this._$AL.has(a) || n === void 0 || this.C(a, void 0, o, n);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (s = this._$EO) == null || s.forEach((r) => {
        var a;
        return (a = r.hostUpdate) == null ? void 0 : a.call(r);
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
O.elementStyles = [], O.shadowRootOptions = { mode: "open" }, O[M("elementProperties")] = /* @__PURE__ */ new Map(), O[M("finalized")] = /* @__PURE__ */ new Map(), G == null || G({ ReactiveElement: O }), (x.reactiveElementVersions ?? (x.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const U = globalThis, ht = (i) => i, V = U.trustedTypes, dt = V ? V.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, yt = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, wt = "?" + w, Ut = `<${wt}>`, I = document, N = () => I.createComment(""), R = (i) => i === null || typeof i != "object" && typeof i != "function", tt = Array.isArray, Wt = (i) => tt(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", K = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ct = /-->/g, pt = />/g, S = RegExp(`>|${K}(?:([^\\s"'>=/]+)(${K}*=${K}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ut = /'/g, mt = /"/g, xt = /^(?:script|style|textarea|title)$/i, Nt = (i) => (t, ...e) => ({ _$litType$: i, strings: t, values: e }), p = Nt(1), T = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), _t = /* @__PURE__ */ new WeakMap(), A = I.createTreeWalker(I, 129);
function Et(i, t) {
  if (!tt(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return dt !== void 0 ? dt.createHTML(t) : t;
}
const Rt = (i, t) => {
  const e = i.length - 1, s = [];
  let r, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = P;
  for (let l = 0; l < e; l++) {
    const n = i[l];
    let d, u, c = -1, g = 0;
    for (; g < n.length && (o.lastIndex = g, u = o.exec(n), u !== null); ) g = o.lastIndex, o === P ? u[1] === "!--" ? o = ct : u[1] !== void 0 ? o = pt : u[2] !== void 0 ? (xt.test(u[2]) && (r = RegExp("</" + u[2], "g")), o = S) : u[3] !== void 0 && (o = S) : o === S ? u[0] === ">" ? (o = r ?? P, c = -1) : u[1] === void 0 ? c = -2 : (c = o.lastIndex - u[2].length, d = u[1], o = u[3] === void 0 ? S : u[3] === '"' ? mt : ut) : o === mt || o === ut ? o = S : o === ct || o === pt ? o = P : (o = S, r = void 0);
    const y = o === S && i[l + 1].startsWith("/>") ? " " : "";
    a += o === P ? n + Ut : c >= 0 ? (s.push(d), n.slice(0, c) + yt + n.slice(c) + w + y) : n + w + (c === -2 ? l : y);
  }
  return [Et(i, a + (i[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class L {
  constructor({ strings: t, _$litType$: e }, s) {
    let r;
    this.parts = [];
    let a = 0, o = 0;
    const l = t.length - 1, n = this.parts, [d, u] = Rt(t, e);
    if (this.el = L.createElement(d, s), A.currentNode = this.el.content, e === 2 || e === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (r = A.nextNode()) !== null && n.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const c of r.getAttributeNames()) if (c.endsWith(yt)) {
          const g = u[o++], y = r.getAttribute(c).split(w), E = /([.?@])?(.*)/.exec(g);
          n.push({ type: 1, index: a, name: E[2], strings: y, ctor: E[1] === "." ? zt : E[1] === "?" ? Ht : E[1] === "@" ? jt : B }), r.removeAttribute(c);
        } else c.startsWith(w) && (n.push({ type: 6, index: a }), r.removeAttribute(c));
        if (xt.test(r.tagName)) {
          const c = r.textContent.split(w), g = c.length - 1;
          if (g > 0) {
            r.textContent = V ? V.emptyScript : "";
            for (let y = 0; y < g; y++) r.append(c[y], N()), A.nextNode(), n.push({ type: 2, index: ++a });
            r.append(c[g], N());
          }
        }
      } else if (r.nodeType === 8) if (r.data === wt) n.push({ type: 2, index: a });
      else {
        let c = -1;
        for (; (c = r.data.indexOf(w, c + 1)) !== -1; ) n.push({ type: 7, index: a }), c += w.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const s = I.createElement("template");
    return s.innerHTML = t, s;
  }
}
function D(i, t, e = i, s) {
  var o, l;
  if (t === T) return t;
  let r = s !== void 0 ? (o = e._$Co) == null ? void 0 : o[s] : e._$Cl;
  const a = R(t) ? void 0 : t._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== a && ((l = r == null ? void 0 : r._$AO) == null || l.call(r, !1), a === void 0 ? r = void 0 : (r = new a(i), r._$AT(i, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = r : e._$Cl = r), r !== void 0 && (t = D(i, r._$AS(i, t.values), r, s)), t;
}
class Lt {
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
    const { el: { content: e }, parts: s } = this._$AD, r = ((t == null ? void 0 : t.creationScope) ?? I).importNode(e, !0);
    A.currentNode = r;
    let a = A.nextNode(), o = 0, l = 0, n = s[0];
    for (; n !== void 0; ) {
      if (o === n.index) {
        let d;
        n.type === 2 ? d = new z(a, a.nextSibling, this, t) : n.type === 1 ? d = new n.ctor(a, n.name, n.strings, this, t) : n.type === 6 && (d = new qt(a, this, t)), this._$AV.push(d), n = s[++l];
      }
      o !== (n == null ? void 0 : n.index) && (a = A.nextNode(), o++);
    }
    return A.currentNode = I, r;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class z {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, r) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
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
    t = D(this, t, e), R(t) ? t === h || t == null || t === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : t !== this._$AH && t !== T && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Wt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== h && R(this._$AH) ? this._$AA.nextSibling.data = t : this.T(I.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: e, _$litType$: s } = t, r = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = L.createElement(Et(s.h, s.h[0]), this.options)), s);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === r) this._$AH.p(e);
    else {
      const o = new Lt(r, this), l = o.u(this.options);
      o.p(e), this.T(l), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = _t.get(t.strings);
    return e === void 0 && _t.set(t.strings, e = new L(t)), e;
  }
  k(t) {
    tt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, r = 0;
    for (const a of t) r === e.length ? e.push(s = new z(this.O(N()), this.O(N()), this, this.options)) : s = e[r], s._$AI(a), r++;
    r < e.length && (this._$AR(s && s._$AB.nextSibling, r), e.length = r);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const r = ht(t).nextSibling;
      ht(t).remove(), t = r;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class B {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, r, a) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = a, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = h;
  }
  _$AI(t, e = this, s, r) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) t = D(this, t, e, 0), o = !R(t) || t !== this._$AH && t !== T, o && (this._$AH = t);
    else {
      const l = t;
      let n, d;
      for (t = a[0], n = 0; n < a.length - 1; n++) d = D(this, l[s + n], e, n), d === T && (d = this._$AH[n]), o || (o = !R(d) || d !== this._$AH[n]), d === h ? t = h : t !== h && (t += (d ?? "") + a[n + 1]), this._$AH[n] = d;
    }
    o && !r && this.j(t);
  }
  j(t) {
    t === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class zt extends B {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === h ? void 0 : t;
  }
}
class Ht extends B {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== h);
  }
}
class jt extends B {
  constructor(t, e, s, r, a) {
    super(t, e, s, r, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = D(this, t, e, 0) ?? h) === T) return;
    const s = this._$AH, r = t === h && s !== h || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, a = t !== h && (s === h || r);
    r && this.element.removeEventListener(this.name, this, s), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class qt {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    D(this, t);
  }
}
const Y = U.litHtmlPolyfillSupport;
Y == null || Y(L, z), (U.litHtmlVersions ?? (U.litHtmlVersions = [])).push("3.3.2");
const Ft = (i, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let r = s._$litPart$;
  if (r === void 0) {
    const a = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = r = new z(t.insertBefore(N(), a), a, void 0, e ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k = globalThis;
class W extends O {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Ft(e, this.renderRoot, this.renderOptions);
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
    return T;
  }
}
var vt;
W._$litElement$ = !0, W.finalized = !0, (vt = k.litElementHydrateSupport) == null || vt.call(k, { LitElement: W });
const Q = k.litElementPolyfillSupport;
Q == null || Q({ LitElement: W });
(k.litElementVersions ?? (k.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Vt = (i) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(i, t);
  }) : customElements.define(i, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Bt = { attribute: !0, type: String, converter: F, reflect: !1, hasChanged: X }, Gt = (i = Bt, t, e) => {
  const { kind: s, metadata: r } = e;
  let a = globalThis.litPropertyMetadata.get(r);
  if (a === void 0 && globalThis.litPropertyMetadata.set(r, a = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), a.set(e.name, i), s === "accessor") {
    const { name: o } = e;
    return { set(l) {
      const n = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(o, n, i, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, i, l), l;
    } };
  }
  if (s === "setter") {
    const { name: o } = e;
    return function(l) {
      const n = this[o];
      t.call(this, l), this.requestUpdate(o, n, i, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function H(i) {
  return (t, e) => typeof e == "object" ? Gt(i, t, e) : ((s, r, a) => {
    const o = r.hasOwnProperty(a);
    return r.constructor.createProperty(a, s), o ? Object.getOwnPropertyDescriptor(r, a) : void 0;
  })(i, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function b(i) {
  return H({ ...i, state: !0, attribute: !1 });
}
const Kt = "wishlist_manager";
function Yt(i, t, e, s) {
  if (!i) return ft(e, s);
  const r = `component.${Kt}.panel.${t}`;
  let a = e;
  if (typeof i.localize == "function")
    try {
      const o = i.localize(r);
      typeof o == "string" && o.trim() !== "" && o !== r && (a = o);
    } catch {
    }
  return ft(a, s);
}
function ft(i, t) {
  if (!t) return i;
  let e = i;
  for (const [s, r] of Object.entries(t))
    e = e.replaceAll(`{${s}}`, String(r));
  return e;
}
var Qt = Object.defineProperty, Zt = Object.getOwnPropertyDescriptor, f = (i, t, e, s) => {
  for (var r = s > 1 ? void 0 : s ? Zt(t, e) : t, a = i.length - 1, o; a >= 0; a--)
    (o = i[a]) && (r = (s ? o(t, e, r) : o(r)) || r);
  return s && r && Qt(t, e, r), r;
};
const v = {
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
  FETCH_META: "wishlist_manager/metadata/fetch"
};
async function $(i, t) {
  return typeof i.callWS == "function" ? i.callWS(t) : i.connection.sendMessagePromise(t);
}
function gt(i) {
  const t = i.user;
  return !!(t != null && t.is_admin || t != null && t.is_owner);
}
function bt(i) {
  return i === "desired" ? 0 : i === "maybe" ? 1 : 2;
}
function j(i) {
  const t = { total: 0, desired: 0, maybe: 0, purchased: 0 };
  for (const e of i)
    for (const s of e.items)
      s.archived || (t.total += 1, s.status === "purchased" ? t.purchased += 1 : s.status === "maybe" ? t.maybe += 1 : t.desired += 1);
  return t;
}
let _ = class extends W {
  constructor() {
    super(...arguments), this.narrow = !1, this._snapshot = null, this._loading = !0, this._error = null, this._selectedWishlistId = "all", this._filterStatus = "all", this._search = "", this._sort = "manual", this._editorOpen = !1, this._editingWishlistId = null, this._editingItem = null, this._isNewItem = !1, this._shareUrl = null, this._dialog = null, this._listMenuOpen = !1, this._onKeyDown = (i) => {
      i.key === "Escape" && (this._dialog ? this._closeDialog(null) : this._listMenuOpen ? this._listMenuOpen = !1 : this._editorOpen && this._closeEditor());
    }, this._onVisibilityChange = () => {
      document.visibilityState === "visible" && this._refresh();
    }, this._refreshing = !1, this._refreshQueued = !1;
  }
  _t(i, t, e) {
    return Yt(this.hass, i, t, e);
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
        const i = await $(this.hass, { type: v.LIST });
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
    const s = (l, n) => l.title.localeCompare(n.title), r = (l, n) => n.created_at.localeCompare(l.created_at), a = (l, n) => l.created_at.localeCompare(n.created_at), o = (l, n) => bt(l.status) - bt(n.status) || l.title.localeCompare(n.title);
    if (this._sort === "manual") {
      const l = new Map(t.map((n, d) => [n.id, d]));
      return e.sort(
        (n, d) => l.get(n.wl.id) - l.get(d.wl.id) || n.item.sort_order - d.item.sort_order || a(n.item, d.item)
      ), e.map((n) => n.item);
    }
    return e.sort((l, n) => this._sort === "alpha" ? s(l.item, n.item) : this._sort === "oldest" ? a(l.item, n.item) : this._sort === "status" ? o(l.item, n.item) : r(l.item, n.item)), e.map((l) => l.item);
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
    this._editingWishlistId = i, this._editingItem = null, this._isNewItem = !0, this._editorOpen = !0;
  }
  _openEditItem(i, t) {
    this._editingWishlistId = i, this._editingItem = { ...t }, this._isNewItem = !1, this._editorOpen = !0;
  }
  _closeEditor() {
    this._editorOpen = !1, this._editingItem = null, this._editingWishlistId = null;
  }
  async _saveEditor(i) {
    if (i.preventDefault(), !this.hass || !this._editingWishlistId) return;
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
        const o = Number(a);
        return Number.isFinite(o) ? o : null;
      })(),
      tags: String(e.get("tags") || "").split(",").map((a) => a.trim()).filter(Boolean),
      favorite: e.get("favorite") === "on",
      archived: e.get("archived") === "on"
    };
    if (this._isNewItem) {
      const a = String(e.get("wishlist_id") || this._editingWishlistId);
      await this._mutate(
        () => $(this.hass, {
          type: v.CREATE_ITEM,
          wishlist_id: a,
          ...r
        })
      );
    } else this._editingItem && await this._mutate(
      () => $(this.hass, {
        type: v.UPDATE_ITEM,
        wishlist_id: this._editingWishlistId,
        item_id: this._editingItem.id,
        ...r
      })
    );
    this._closeEditor();
  }
  async _deleteCurrentItem() {
    !this.hass || !this._editingWishlistId || !this._editingItem || this._isNewItem || await this._openDialog({
      title: this._t("delete_item_title", "Delete item?"),
      message: this._t("confirm_delete_item", "Delete this item permanently?"),
      confirmLabel: this._t("delete", "Delete"),
      danger: !0
    }) === null || (await this._mutate(
      () => $(this.hass, {
        type: v.DELETE_ITEM,
        wishlist_id: this._editingWishlistId,
        item_id: this._editingItem.id
      })
    ), this._closeEditor());
  }
  async _quickSetStatus(i, t, e) {
    !this.hass || t.status === e || await this._mutateOptimistic(
      (s) => {
        var a;
        const r = (a = s.wishlists.find((o) => o.id === i)) == null ? void 0 : a.items.find((o) => o.id === t.id);
        r && (r.status = e);
      },
      () => $(this.hass, {
        type: v.SET_STATUS,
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
      const t = await $(this.hass, {
        type: v.CREATE_WL,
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
      () => $(this.hass, {
        type: v.UPDATE_WL,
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
      () => $(this.hass, {
        type: v.DELETE_WL,
        wishlist_id: i.id
      })
    ), this._selectedWishlistId === i.id && (this._selectedWishlistId = "all"));
  }
  async _onDropWishlist(i, t) {
    var o;
    i.preventDefault();
    const e = (o = i.dataTransfer) == null ? void 0 : o.getData("text/wishlist-id");
    if (!e || e === t || !this.hass || !this._snapshot || !gt(this.hass))
      return;
    const s = this._wishlistsSorted().map((l) => l.id), r = s.indexOf(e), a = s.indexOf(t);
    r < 0 || a < 0 || (s.splice(r, 1), s.splice(a, 0, e), await this._mutate(
      () => $(this.hass, { type: v.REORDER_WL, wishlist_ids: s })
    ));
  }
  async _onDropItem(i, t, e) {
    var n, d;
    i.preventDefault();
    const s = (n = i.dataTransfer) == null ? void 0 : n.getData("text/item-id");
    if (!s || s === e || !this.hass) return;
    const r = (d = this._snapshot) == null ? void 0 : d.wishlists.find((u) => u.id === t);
    if (!r) return;
    const a = [...r.items].sort(
      (u, c) => u.sort_order - c.sort_order || u.created_at.localeCompare(c.created_at)
    ).map((u) => u.id), o = a.indexOf(s), l = a.indexOf(e);
    o < 0 || l < 0 || (a.splice(o, 1), a.splice(l, 0, s), await this._mutateOptimistic(
      (u) => {
        const c = u.wishlists.find((g) => g.id === t);
        for (const g of (c == null ? void 0 : c.items) ?? [])
          g.sort_order = a.indexOf(g.id);
      },
      () => $(this.hass, {
        type: v.REORDER_ITEMS,
        wishlist_id: t,
        item_ids: a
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
        var a;
        const r = (a = s.wishlists.find((o) => o.id === i)) == null ? void 0 : a.items.find((o) => o.id === t.id);
        r && (r.favorite = e);
      },
      () => $(this.hass, {
        type: v.UPDATE_ITEM,
        wishlist_id: i,
        item_id: t.id,
        favorite: e
      })
    );
  }
  _renderItemCard(i, t, e, s) {
    const r = i.external_url.trim(), a = /^https?:\/\//i.test(r) ? r : "", o = (n) => n.stopPropagation(), l = [
      { value: "desired", label: this._t("action_desired", "Desired") },
      { value: "maybe", label: this._t("action_maybe", "Maybe") },
      { value: "purchased", label: this._t("action_got_it", "Got it") }
    ];
    return p`
      <article
        class="item-card status-${i.status} ${e ? "reorderable" : ""}"
        draggable=${e ? "true" : "false"}
        @dragstart=${(n) => {
      var d;
      (d = n.dataTransfer) == null || d.setData("text/item-id", i.id);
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
          ${i.image_url ? p`<img src=${i.image_url} alt="" loading="lazy" />` : p`<div class="hero-placeholder" aria-hidden="true">
                ${i.title.trim().charAt(0).toUpperCase()}
              </div>`}
          <button
            type="button"
            class="hero-btn fav-toggle ${i.favorite ? "on" : ""}"
            aria-pressed=${i.favorite ? "true" : "false"}
            aria-label=${this._t("favorite", "Favorite")}
            title=${this._t("favorite", "Favorite")}
            @click=${(n) => {
      o(n), this._toggleFavorite(t.id, i);
    }}
          >
            ${i.favorite ? "★" : "☆"}
          </button>
          ${a ? p`<a
                class="hero-btn link-btn"
                href=${a}
                target="_blank"
                rel="noopener noreferrer"
                aria-label=${this._t("open_item_link", "Open product link")}
                title=${this._t("open_item_link", "Open product link")}
                @click=${o}
              >
                ↗
              </a>` : h}
        </div>
        <div class="item-body">
          ${s ? p`<div class="item-list-name">${t.name}</div>` : h}
          <button
            type="button"
            class="item-title"
            aria-label=${this._t("edit_item_named", "Edit {title}", {
      title: i.title
    })}
          >
            ${i.title}
          </button>
          ${i.description ? p`<div class="item-desc">${i.description}</div>` : h}
          ${i.price != null ? p`<div class="item-price">${this._formatPrice(i.price)}</div>` : h}
          ${i.tags.length ? p`<div class="item-meta">
                ${i.tags.map((n) => p`<span class="tag">${n}</span>`)}
              </div>` : h}
          <div
            class="status-seg"
            role="group"
            aria-label=${this._t("label_status", "Status")}
            @click=${o}
          >
            ${l.map(
      (n) => p`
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
    var o, l;
    const t = i.target, e = (o = t.files) == null ? void 0 : o[0];
    if (!e || !this.hass) {
      t.value = "";
      return;
    }
    const s = typeof this.hass.fetchWithAuth == "function" ? this.hass.fetchWithAuth.bind(this.hass) : void 0;
    if (!s) {
      this._error = this._t(
        "upload_no_auth",
        "Upload requires Home Assistant sign-in (admin)."
      ), t.value = "";
      return;
    }
    this._error = null;
    const r = new FormData();
    r.append("file", e);
    const a = "/api/wishlist_manager/upload_image";
    try {
      const n = await s(a, {
        method: "POST",
        body: r
      }), d = await n.json();
      if (!n.ok)
        throw new Error(d.error || n.statusText);
      const u = (l = this.shadowRoot) == null ? void 0 : l.querySelector(
        "form#editor-form"
      ), c = u == null ? void 0 : u.querySelector('[name="image_url"]');
      c && d.image_url && (c.value = d.image_url), this.requestUpdate();
    } catch (n) {
      this._error = n instanceof Error ? n.message : String(n);
    } finally {
      t.value = "";
    }
  }
  async _fetchMetadata() {
    var e, s;
    if (!this.hass) return;
    const i = (e = this.shadowRoot) == null ? void 0 : e.querySelector(
      "form#editor-form"
    ), t = String(((s = i == null ? void 0 : i.querySelector('[name="external_url"]')) == null ? void 0 : s.value) || "").trim();
    if (!t) {
      this._error = this._t("error_add_link_first", "Add a link first.");
      return;
    }
    try {
      const r = await $(this.hass, {
        type: v.FETCH_META,
        url: t
      });
      if (!i) return;
      const a = i.querySelector('[name="title"]'), o = i.querySelector('[name="image_url"]'), l = i.querySelector(
        '[name="description"]'
      );
      r.title && a && !a.value && (a.value = r.title), r.image && o && !o.value && (o.value = r.image), r.description && l && !l.value && (l.value = r.description), this.requestUpdate();
    } catch (r) {
      this._error = r instanceof Error ? r.message : String(r);
    }
  }
  async _enableShare(i) {
    if (this._listMenuOpen = !1, !!this.hass)
      try {
        const t = await $(this.hass, {
          type: v.REGEN_SHARE,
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
    return p`
      <button
        type="button"
        role="tab"
        class="tab ${r ? "active" : ""}"
        aria-selected=${r ? "true" : "false"}
        draggable=${s ? "true" : "false"}
        @dragstart=${(a) => {
      var o;
      (o = a.dataTransfer) == null || o.setData("text/wishlist-id", i);
    }}
        @dragover=${(a) => {
      s && a.preventDefault();
    }}
        @drop=${(a) => {
      s && this._onDropWishlist(a, i);
    }}
        @click=${() => this._selectWishlist(i)}
      >
        <span class="tab-label">${t}</span>
        <span class="tab-count">${e}</span>
      </button>
    `;
  }
  _renderListMenu(i) {
    return p`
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
        ${this._listMenuOpen ? p`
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
            ` : h}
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
    return p`
      <div class="segmented" role="group">
        ${i.map(
      (t) => p`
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
      return p`
        <div class="empty">
          <p>${this._t("empty_no_lists", "No wishlists yet.")}</p>
          ${i ? p`<button class="btn btn-primary" @click=${this._createWishlist}>
                ${this._t("new_wishlist", "New wishlist")}
              </button>` : h}
        </div>
      `;
    const e = j(this._scopeLists()).total === 0, s = this._filterStatus === "all" && !this._search.trim();
    return p`
      <div class="empty">
        ${e && s ? this._t("empty_list", "Nothing here yet. Add your first item.") : this._t("no_items_filter", "No items match your filters.")}
      </div>
    `;
  }
  _renderDialog() {
    const i = this._dialog;
    return i ? p`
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
          ${i.message ? p`<p class="dialog-message">${i.message}</p>` : h}
          ${i.inputValue !== void 0 ? p`<div class="field">
                <input
                  name="value"
                  required
                  aria-label=${i.title}
                  .value=${i.inputValue}
                />
              </div>` : h}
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
    ` : h;
  }
  render() {
    var o, l, n, d, u, c, g, y, E, et, it, st;
    if (!this.hass)
      return p`<div class="empty">
        ${this._t("waiting_ha", "Waiting for Home Assistant…")}
      </div>`;
    if (this._loading && !this._snapshot)
      return p`<div class="empty">${this._t("loading", "Loading wishlists…")}</div>`;
    const i = gt(this.hass), t = this._sort === "manual", e = this._wishlistsSorted(), s = e.find((m) => m.id === this._selectedWishlistId), r = j(this._scopeLists()), a = this._filteredItems();
    return p`
      ${this.narrow ? p`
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
          ` : h}

      ${this._error ? p`<div class="error" role="alert">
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
          </div>` : h}

      <header class="header">
        <nav class="tabs" role="tablist">
          ${this._renderTab(
      "all",
      this._t("tab_all", "All"),
      j(e).total,
      !1
    )}
          ${e.map(
      (m) => this._renderTab(m.id, m.name, j([m]).total, i)
    )}
          ${i ? p`<button
                type="button"
                class="tab tab-add"
                @click=${this._createWishlist}
              >
                + ${this._t("new_wishlist", "New wishlist")}
              </button>` : h}
        </nav>
        ${i && s ? this._renderListMenu(s) : h}
      </header>

      ${this._shareUrl ? p`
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
          ` : h}

      <div class="filters">
        <input
          type="search"
          placeholder=${this._t("search_placeholder", "Search title, notes, tags…")}
          .value=${this._search}
          @input=${(m) => {
      this._search = m.target.value;
    }}
        />
        ${this._renderStatusChips()}
        <select
          class="sort"
          aria-label=${this._t("label_sort", "Sort")}
          @change=${(m) => {
      this._sort = m.target.value;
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

      ${e.length > 0 ? p`<div class="counters">
            ${this._t(
      "counters",
      "{total} items · {desired} desired · {maybe} maybe · {purchased} purchased",
      r
    )}
          </div>` : h}
      <div class="grid">
        ${a.map((m) => {
      const C = this._contextForItem(m.id);
      return C ? this._renderItemCard(
        m,
        C.wishlist,
        t,
        this._selectedWishlistId === "all"
      ) : h;
    })}
      </div>

      ${a.length === 0 ? this._renderEmptyState(i, e.length > 0) : h}

      ${e.length > 0 ? p`<button
            type="button"
            class="fab"
            aria-label=${this._t("add_item", "Add item")}
            @click=${() => this._openCreateItemForSelection()}
          >
            <span class="fab-plus">+</span>
            ${this.narrow ? h : p`<span>${this._t("add_item", "Add item")}</span>`}
          </button>` : h}

      ${this._editorOpen ? p`
            <div
              class="modal-backdrop"
              @click=${(m) => {
      m.target === m.currentTarget && this._closeEditor();
    }}
            >
              <div class="modal" @click=${(m) => m.stopPropagation()}>
                <h2>
                  ${this._isNewItem ? this._t("editor_new", "New item") : this._t("editor_edit", "Edit item")}
                </h2>
                <form id="editor-form" @submit=${this._saveEditor}>
                  ${this._isNewItem ? p`<div class="field">
                        <label>${this._t("label_wishlist", "List")}</label>
                        <select name="wishlist_id">
                          ${e.map(
      (m) => p`<option
                              value=${m.id}
                              ?selected=${m.id === this._editingWishlistId}
                            >
                              ${m.name}
                            </option>`
    )}
                        </select>
                      </div>` : h}
                  <div class="field">
                    <label>${this._t("label_title", "Title")}</label>
                    <input
                      name="title"
                      required
                      .value=${((o = this._editingItem) == null ? void 0 : o.title) ?? ""}
                    />
                  </div>
                  <div class="field">
                    <label>${this._t("label_description", "Description")}</label>
                    <textarea name="description">
${((l = this._editingItem) == null ? void 0 : l.description) ?? ""}</textarea>
                  </div>
                  <div class="field">
                    <label>${this._t("label_image_url", "Image URL")}</label>
                    <input
                      name="image_url"
                      .value=${((n = this._editingItem) == null ? void 0 : n.image_url) ?? ""}
                    />
                  </div>
                  ${i ? p`
                        <div class="field">
                          <span class="field-label-like"
                            >${this._t(
      "label_upload_image",
      "Upload image"
    )}</span
                          >
                          <div class="wm-file-upload">
                            <button
                              type="button"
                              class="btn btn-ghost"
                              @click=${(m) => {
      var rt;
      const C = (rt = m.currentTarget.closest(".wm-file-upload")) == null ? void 0 : rt.querySelector(
        'input[type="file"]'
      );
      C == null || C.click();
    }}
                            >
                              ${this._t(
      "choose_image_file",
      "Choose image file"
    )}
                            </button>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/gif,image/webp"
                              @change=${(m) => this._uploadItemImage(m)}
                            />
                          </div>
                          <div
                            style="font-size:0.8rem;color:var(--wm-muted);margin-top:4px"
                          >
                            ${this._t(
      "upload_hint",
      "JPEG, PNG, GIF or WebP, max 5 MB. Files are stored under /config/www/wishlist_manager/ and shown as /local/…"
    )}
                          </div>
                        </div>
                      ` : h}
                  <div class="field">
                    <label>${this._t("label_external_link", "External link")}</label>
                    <input
                      name="external_url"
                      .value=${((d = this._editingItem) == null ? void 0 : d.external_url) ?? ""}
                    />
                  </div>
                  <div class="row">
                    <button
                      type="button"
                      class="btn btn-ghost"
                      @click=${() => this._fetchMetadata()}
                    >
                      ${this._t("fill_from_link", "Fill from link")}
                    </button>
                  </div>
                  <div class="field">
                    <label>${this._t("label_notes", "Notes")}</label>
                    <textarea name="notes">
${((u = this._editingItem) == null ? void 0 : u.notes) ?? ""}</textarea>
                  </div>
                  <div class="field">
                    <label>${this._t("label_status", "Status")}</label>
                    <select name="status">
                      <option
                        value="desired"
                        ?selected=${(((c = this._editingItem) == null ? void 0 : c.status) ?? "desired") === "desired"}
                      >
                        ${this._t("filter_desired", "Desired")}
                      </option>
                      <option
                        value="maybe"
                        ?selected=${((g = this._editingItem) == null ? void 0 : g.status) === "maybe"}
                      >
                        ${this._t("filter_maybe", "Maybe")}
                      </option>
                      <option
                        value="purchased"
                        ?selected=${((y = this._editingItem) == null ? void 0 : y.status) === "purchased"}
                      >
                        ${this._t("filter_purchased", "Purchased")}
                      </option>
                    </select>
                  </div>
                  <div class="field">
                    <label>${this._t("label_price", "Price (optional)")}</label>
                    <input
                      name="price"
                      type="number"
                      step="0.01"
                      .value=${((E = this._editingItem) == null ? void 0 : E.price) != null ? String(this._editingItem.price) : ""}
                    />
                  </div>
                  <div class="field">
                    <label>${this._t("label_tags", "Tags (comma separated)")}</label>
                    <input
                      name="tags"
                      .value=${(((et = this._editingItem) == null ? void 0 : et.tags) ?? []).join(", ")}
                    />
                  </div>
                  <div class="row">
                    <label
                      ><input
                        type="checkbox"
                        name="favorite"
                        ?checked=${(it = this._editingItem) == null ? void 0 : it.favorite}
                      />
                      ${this._t("favorite", "Favorite")}</label
                    >
                    <label
                      ><input
                        type="checkbox"
                        name="archived"
                        ?checked=${(st = this._editingItem) == null ? void 0 : st.archived}
                      />
                      ${this._t("archived", "Archived")}</label
                    >
                  </div>
                  <div class="row" style="margin-top:16px">
                    <button class="btn btn-primary" type="submit">
                      ${this._t("save", "Save")}
                    </button>
                    <button
                      type="button"
                      class="btn btn-ghost"
                      @click=${this._closeEditor}
                    >
                      ${this._t("cancel", "Cancel")}
                    </button>
                    ${this._isNewItem ? h : p`
                          <button
                            type="button"
                            class="btn"
                            style="margin-left:auto;color:var(--error-color)"
                            @click=${() => this._deleteCurrentItem()}
                          >
                            ${this._t("delete", "Delete")}
                          </button>
                        `}
                  </div>
                </form>
              </div>
            </div>
          ` : h}

      ${this._renderDialog()}
    `;
  }
};
_.styles = At`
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
f([
  H({ attribute: !1 })
], _.prototype, "hass", 2);
f([
  H({ type: Boolean, reflect: !0 })
], _.prototype, "narrow", 2);
f([
  H({ attribute: !1 })
], _.prototype, "route", 2);
f([
  H({ attribute: !1 })
], _.prototype, "panel", 2);
f([
  b()
], _.prototype, "_snapshot", 2);
f([
  b()
], _.prototype, "_loading", 2);
f([
  b()
], _.prototype, "_error", 2);
f([
  b()
], _.prototype, "_selectedWishlistId", 2);
f([
  b()
], _.prototype, "_filterStatus", 2);
f([
  b()
], _.prototype, "_search", 2);
f([
  b()
], _.prototype, "_sort", 2);
f([
  b()
], _.prototype, "_editorOpen", 2);
f([
  b()
], _.prototype, "_editingWishlistId", 2);
f([
  b()
], _.prototype, "_editingItem", 2);
f([
  b()
], _.prototype, "_isNewItem", 2);
f([
  b()
], _.prototype, "_shareUrl", 2);
f([
  b()
], _.prototype, "_dialog", 2);
f([
  b()
], _.prototype, "_listMenuOpen", 2);
_ = f([
  Vt("wishlist-manager-panel")
], _);
export {
  _ as WishlistManagerPanel
};
