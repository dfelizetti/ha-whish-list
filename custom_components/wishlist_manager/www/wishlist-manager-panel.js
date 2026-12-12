/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const F = globalThis, K = F.ShadowRoot && (F.ShadyCSS === void 0 || F.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, X = Symbol(), st = /* @__PURE__ */ new WeakMap();
let bt = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== X) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (K && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = st.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && st.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const xt = (i) => new bt(typeof i == "string" ? i : i + "", void 0, X), Et = (i, ...t) => {
  const e = i.length === 1 ? i[0] : t.reduce((s, r, a) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[a + 1], i[0]);
  return new bt(e, i, X);
}, St = (i, t) => {
  if (K) i.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), r = F.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = e.cssText, i.appendChild(s);
  }
}, rt = K ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return xt(e);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: At, defineProperty: kt, getOwnPropertyDescriptor: It, getOwnPropertyNames: Ct, getOwnPropertySymbols: Pt, getPrototypeOf: Tt } = Object, A = globalThis, at = A.trustedTypes, Ot = at ? at.emptyScript : "", Y = A.reactiveElementPolyfillSupport, W = (i, t) => i, B = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? Ot : null;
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
} }, tt = (i, t) => !At(i, t), ot = { attribute: !0, type: String, converter: B, reflect: !1, useDefault: !1, hasChanged: tt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), A.litPropertyMetadata ?? (A.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let O = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = ot) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(t, s, e);
      r !== void 0 && kt(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: r, set: a } = It(this.prototype, t) ?? { get() {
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
    return this.elementProperties.get(t) ?? ot;
  }
  static _$Ei() {
    if (this.hasOwnProperty(W("elementProperties"))) return;
    const t = Tt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(W("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(W("properties"))) {
      const e = this.properties, s = [...Ct(e), ...Pt(e)];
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
      for (const r of s) e.unshift(rt(r));
    } else t !== void 0 && e.push(rt(t));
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
    return St(t, this.constructor.elementStyles), t;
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
      const o = (((a = s.converter) == null ? void 0 : a.toAttribute) !== void 0 ? s.converter : B).toAttribute(e, s.type);
      this._$Em = t, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var a, o;
    const s = this.constructor, r = s._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const l = s.getPropertyOptions(r), n = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((a = l.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? l.converter : B;
      this._$Em = r;
      const d = n.fromAttribute(e, l.type);
      this[r] = d ?? ((o = this._$Ej) == null ? void 0 : o.get(r)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, r = !1, a) {
    var o;
    if (t !== void 0) {
      const l = this.constructor;
      if (r === !1 && (a = this[t]), s ?? (s = l.getPropertyOptions(t)), !((s.hasChanged ?? tt)(a, e) || s.useDefault && s.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(l._$Eu(t, s)))) return;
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
O.elementStyles = [], O.shadowRootOptions = { mode: "open" }, O[W("elementProperties")] = /* @__PURE__ */ new Map(), O[W("finalized")] = /* @__PURE__ */ new Map(), Y == null || Y({ ReactiveElement: O }), (A.reactiveElementVersions ?? (A.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const R = globalThis, nt = (i) => i, V = R.trustedTypes, lt = V ? V.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, $t = "$lit$", S = `lit$${Math.random().toFixed(9).slice(2)}$`, vt = "?" + S, Ut = `<${vt}>`, T = document, z = () => T.createComment(""), H = (i) => i === null || typeof i != "object" && typeof i != "function", et = Array.isArray, Dt = (i) => et(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", Q = `[ 	
\f\r]`, M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ht = /-->/g, dt = />/g, I = RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ct = /'/g, pt = /"/g, yt = /^(?:script|style|textarea|title)$/i, Mt = (i) => (t, ...e) => ({ _$litType$: i, strings: t, values: e }), _ = Mt(1), U = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), ut = /* @__PURE__ */ new WeakMap(), C = T.createTreeWalker(T, 129);
function wt(i, t) {
  if (!et(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return lt !== void 0 ? lt.createHTML(t) : t;
}
const Wt = (i, t) => {
  const e = i.length - 1, s = [];
  let r, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = M;
  for (let l = 0; l < e; l++) {
    const n = i[l];
    let d, u, c = -1, g = 0;
    for (; g < n.length && (o.lastIndex = g, u = o.exec(n), u !== null); ) g = o.lastIndex, o === M ? u[1] === "!--" ? o = ht : u[1] !== void 0 ? o = dt : u[2] !== void 0 ? (yt.test(u[2]) && (r = RegExp("</" + u[2], "g")), o = I) : u[3] !== void 0 && (o = I) : o === I ? u[0] === ">" ? (o = r ?? M, c = -1) : u[1] === void 0 ? c = -2 : (c = o.lastIndex - u[2].length, d = u[1], o = u[3] === void 0 ? I : u[3] === '"' ? pt : ct) : o === pt || o === ct ? o = I : o === ht || o === dt ? o = M : (o = I, r = void 0);
    const w = o === I && i[l + 1].startsWith("/>") ? " " : "";
    a += o === M ? n + Ut : c >= 0 ? (s.push(d), n.slice(0, c) + $t + n.slice(c) + S + w) : n + S + (c === -2 ? l : w);
  }
  return [wt(i, a + (i[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class L {
  constructor({ strings: t, _$litType$: e }, s) {
    let r;
    this.parts = [];
    let a = 0, o = 0;
    const l = t.length - 1, n = this.parts, [d, u] = Wt(t, e);
    if (this.el = L.createElement(d, s), C.currentNode = this.el.content, e === 2 || e === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (r = C.nextNode()) !== null && n.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const c of r.getAttributeNames()) if (c.endsWith($t)) {
          const g = u[o++], w = r.getAttribute(c).split(S), k = /([.?@])?(.*)/.exec(g);
          n.push({ type: 1, index: a, name: k[2], strings: w, ctor: k[1] === "." ? Nt : k[1] === "?" ? zt : k[1] === "@" ? Ht : G }), r.removeAttribute(c);
        } else c.startsWith(S) && (n.push({ type: 6, index: a }), r.removeAttribute(c));
        if (yt.test(r.tagName)) {
          const c = r.textContent.split(S), g = c.length - 1;
          if (g > 0) {
            r.textContent = V ? V.emptyScript : "";
            for (let w = 0; w < g; w++) r.append(c[w], z()), C.nextNode(), n.push({ type: 2, index: ++a });
            r.append(c[g], z());
          }
        }
      } else if (r.nodeType === 8) if (r.data === vt) n.push({ type: 2, index: a });
      else {
        let c = -1;
        for (; (c = r.data.indexOf(S, c + 1)) !== -1; ) n.push({ type: 7, index: a }), c += S.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const s = T.createElement("template");
    return s.innerHTML = t, s;
  }
}
function D(i, t, e = i, s) {
  var o, l;
  if (t === U) return t;
  let r = s !== void 0 ? (o = e._$Co) == null ? void 0 : o[s] : e._$Cl;
  const a = H(t) ? void 0 : t._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== a && ((l = r == null ? void 0 : r._$AO) == null || l.call(r, !1), a === void 0 ? r = void 0 : (r = new a(i), r._$AT(i, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = r : e._$Cl = r), r !== void 0 && (t = D(i, r._$AS(i, t.values), r, s)), t;
}
class Rt {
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
    const { el: { content: e }, parts: s } = this._$AD, r = ((t == null ? void 0 : t.creationScope) ?? T).importNode(e, !0);
    C.currentNode = r;
    let a = C.nextNode(), o = 0, l = 0, n = s[0];
    for (; n !== void 0; ) {
      if (o === n.index) {
        let d;
        n.type === 2 ? d = new j(a, a.nextSibling, this, t) : n.type === 1 ? d = new n.ctor(a, n.name, n.strings, this, t) : n.type === 6 && (d = new Lt(a, this, t)), this._$AV.push(d), n = s[++l];
      }
      o !== (n == null ? void 0 : n.index) && (a = C.nextNode(), o++);
    }
    return C.currentNode = T, r;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class j {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, r) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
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
    t = D(this, t, e), H(t) ? t === p || t == null || t === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : t !== this._$AH && t !== U && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Dt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== p && H(this._$AH) ? this._$AA.nextSibling.data = t : this.T(T.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: e, _$litType$: s } = t, r = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = L.createElement(wt(s.h, s.h[0]), this.options)), s);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === r) this._$AH.p(e);
    else {
      const o = new Rt(r, this), l = o.u(this.options);
      o.p(e), this.T(l), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = ut.get(t.strings);
    return e === void 0 && ut.set(t.strings, e = new L(t)), e;
  }
  k(t) {
    et(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, r = 0;
    for (const a of t) r === e.length ? e.push(s = new j(this.O(z()), this.O(z()), this, this.options)) : s = e[r], s._$AI(a), r++;
    r < e.length && (this._$AR(s && s._$AB.nextSibling, r), e.length = r);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const r = nt(t).nextSibling;
      nt(t).remove(), t = r;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class G {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, r, a) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = a, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = p;
  }
  _$AI(t, e = this, s, r) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) t = D(this, t, e, 0), o = !H(t) || t !== this._$AH && t !== U, o && (this._$AH = t);
    else {
      const l = t;
      let n, d;
      for (t = a[0], n = 0; n < a.length - 1; n++) d = D(this, l[s + n], e, n), d === U && (d = this._$AH[n]), o || (o = !H(d) || d !== this._$AH[n]), d === p ? t = p : t !== p && (t += (d ?? "") + a[n + 1]), this._$AH[n] = d;
    }
    o && !r && this.j(t);
  }
  j(t) {
    t === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Nt extends G {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === p ? void 0 : t;
  }
}
class zt extends G {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== p);
  }
}
class Ht extends G {
  constructor(t, e, s, r, a) {
    super(t, e, s, r, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = D(this, t, e, 0) ?? p) === U) return;
    const s = this._$AH, r = t === p && s !== p || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, a = t !== p && (s === p || r);
    r && this.element.removeEventListener(this.name, this, s), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Lt {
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
const Z = R.litHtmlPolyfillSupport;
Z == null || Z(L, j), (R.litHtmlVersions ?? (R.litHtmlVersions = [])).push("3.3.2");
const jt = (i, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let r = s._$litPart$;
  if (r === void 0) {
    const a = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = r = new j(t.insertBefore(z(), a), a, void 0, e ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const P = globalThis;
class N extends O {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = jt(e, this.renderRoot, this.renderOptions);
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
    return U;
  }
}
var gt;
N._$litElement$ = !0, N.finalized = !0, (gt = P.litElementHydrateSupport) == null || gt.call(P, { LitElement: N });
const J = P.litElementPolyfillSupport;
J == null || J({ LitElement: N });
(P.litElementVersions ?? (P.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const qt = (i) => (t, e) => {
  e !== void 0 ? e.addInitializer(() => {
    customElements.define(i, t);
  }) : customElements.define(i, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ft = { attribute: !0, type: String, converter: B, reflect: !1, hasChanged: tt }, Bt = (i = Ft, t, e) => {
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
function q(i) {
  return (t, e) => typeof e == "object" ? Bt(i, t, e) : ((s, r, a) => {
    const o = r.hasOwnProperty(a);
    return r.constructor.createProperty(a, s), o ? Object.getOwnPropertyDescriptor(r, a) : void 0;
  })(i, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function y(i) {
  return q({ ...i, state: !0, attribute: !1 });
}
const Vt = "wishlist_manager";
function Gt(i, t, e, s) {
  if (!i) return _t(e, s);
  const r = `component.${Vt}.panel.${t}`;
  let a = e;
  if (typeof i.localize == "function")
    try {
      const o = i.localize(r);
      typeof o == "string" && o.trim() !== "" && o !== r && (a = o);
    } catch {
    }
  return _t(a, s);
}
function _t(i, t) {
  if (!t) return i;
  let e = i;
  for (const [s, r] of Object.entries(t))
    e = e.replaceAll(`{${s}}`, String(r));
  return e;
}
var Yt = Object.defineProperty, Qt = Object.getOwnPropertyDescriptor, b = (i, t, e, s) => {
  for (var r = s > 1 ? void 0 : s ? Qt(t, e) : t, a = i.length - 1, o; a >= 0; a--)
    (o = i[a]) && (r = (s ? o(t, e, r) : o(r)) || r);
  return s && r && Yt(t, e, r), r;
};
const $ = {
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
async function v(i, t) {
  return typeof i.callWS == "function" ? i.callWS(t) : i.connection.sendMessagePromise(t);
}
function mt(i) {
  const t = i.user;
  return !!(t != null && t.is_admin || t != null && t.is_owner);
}
function ft(i) {
  return i === "desired" ? 0 : i === "maybe" ? 1 : 2;
}
function Zt(i) {
  let t = 0, e = 0, s = 0;
  for (const r of i.wishlists)
    for (const a of r.items)
      t += 1, a.status === "purchased" ? e += 1 : a.status !== "maybe" && (s += 1);
  return {
    total_items: t,
    purchased_items: e,
    desired_items: s,
    wishlist_count: i.wishlists.length
  };
}
let f = class extends N {
  constructor() {
    super(...arguments), this.narrow = !1, this._snapshot = null, this._loading = !0, this._error = null, this._selectedWishlistId = "all", this._filterStatus = "all", this._search = "", this._sort = "manual", this._editorOpen = !1, this._editingWishlistId = null, this._editingItem = null, this._isNewItem = !1, this._shareUrl = null, this._onVisibilityChange = () => {
      document.visibilityState === "visible" && this._refresh();
    }, this._refreshing = !1, this._refreshQueued = !1;
  }
  _t(i, t, e) {
    return Gt(this.hass, i, t, e);
  }
  _statusLabel(i) {
    return i === "purchased" ? this._t("status_purchased", "Purchased") : i === "maybe" ? this._t("status_maybe", "Maybe") : this._t("status_desired", "Desired");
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
    super.connectedCallback(), document.addEventListener("visibilitychange", this._onVisibilityChange), this._refresh();
  }
  disconnectedCallback() {
    document.removeEventListener("visibilitychange", this._onVisibilityChange), super.disconnectedCallback();
  }
  updated(i) {
    super.updated(i), !(!i.has("hass") || !this.hass) && (!this._snapshot && !this._refreshing && this._refresh(), queueMicrotask(() => {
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
        const i = await v(this.hass, { type: $.LIST });
        this._snapshot = i;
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
    const s = (l, n) => l.title.localeCompare(n.title), r = (l, n) => n.created_at.localeCompare(l.created_at), a = (l, n) => l.created_at.localeCompare(n.created_at), o = (l, n) => ft(l.status) - ft(n.status) || l.title.localeCompare(n.title);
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
  _recentItems() {
    if (!this._snapshot) return [];
    const i = [];
    for (const t of this._snapshot.wishlists)
      for (const e of t.items)
        e.archived || i.push(e);
    return i.sort((t, e) => e.created_at.localeCompare(t.created_at)).slice(0, 12);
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
    this._isNewItem ? await this._mutate(
      () => v(this.hass, {
        type: $.CREATE_ITEM,
        wishlist_id: this._editingWishlistId,
        ...r
      })
    ) : this._editingItem && await this._mutate(
      () => v(this.hass, {
        type: $.UPDATE_ITEM,
        wishlist_id: this._editingWishlistId,
        item_id: this._editingItem.id,
        ...r
      })
    ), this._closeEditor();
  }
  async _deleteCurrentItem() {
    !this.hass || !this._editingWishlistId || !this._editingItem || this._isNewItem || confirm(this._t("confirm_delete_item", "Delete this item permanently?")) && (await this._mutate(
      () => v(this.hass, {
        type: $.DELETE_ITEM,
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
      () => v(this.hass, {
        type: $.SET_STATUS,
        wishlist_id: i,
        item_id: t.id,
        status: e
      })
    );
  }
  async _createWishlist() {
    const i = prompt(
      this._t("prompt_wishlist_name", "Wishlist name?"),
      this._t("default_new_wishlist", "New wishlist")
    );
    !i || !this.hass || await this._mutate(
      () => v(this.hass, {
        type: $.CREATE_WL,
        name: i.trim(),
        icon: "mdi:gift-outline"
      })
    );
  }
  async _renameWishlist(i) {
    const t = prompt(this._t("prompt_rename_wishlist", "Rename wishlist"), i.name);
    !t || !this.hass || await this._mutate(
      () => v(this.hass, {
        type: $.UPDATE_WL,
        wishlist_id: i.id,
        name: t.trim()
      })
    );
  }
  async _deleteWishlist(i) {
    confirm(
      this._t(
        "confirm_delete_wishlist",
        'Delete wishlist "{name}" and all items?',
        { name: i.name }
      )
    ) && this.hass && (await this._mutate(
      () => v(this.hass, {
        type: $.DELETE_WL,
        wishlist_id: i.id
      })
    ), this._selectedWishlistId === i.id && (this._selectedWishlistId = "all"));
  }
  async _onDropWishlist(i, t) {
    var o;
    i.preventDefault();
    const e = (o = i.dataTransfer) == null ? void 0 : o.getData("text/wishlist-id");
    if (!e || e === t || !this.hass || !this._snapshot || !mt(this.hass))
      return;
    const s = this._wishlistsSorted().map((l) => l.id), r = s.indexOf(e), a = s.indexOf(t);
    r < 0 || a < 0 || (s.splice(r, 1), s.splice(a, 0, e), await this._mutate(
      () => v(this.hass, { type: $.REORDER_WL, wishlist_ids: s })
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
      () => v(this.hass, {
        type: $.REORDER_ITEMS,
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
  _openExternalLink(i) {
    const t = i.trim();
    !t || !/^https?:\/\//i.test(t) || window.open(t, "_blank", "noopener,noreferrer");
  }
  _onItemDescriptionClick(i, t) {
    const e = String(t || "").trim();
    e && (i.preventDefault(), i.stopPropagation(), this._openExternalLink(e));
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
      const r = await v(this.hass, {
        type: $.FETCH_META,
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
    if (this.hass)
      try {
        const t = await v(this.hass, {
          type: $.REGEN_SHARE,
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
  render() {
    var s, r, a, o, l, n, d, u, c, g, w, k;
    if (!this.hass)
      return _`<div class="empty">
        ${this._t("waiting_ha", "Waiting for Home Assistant…")}
      </div>`;
    if (this._loading && !this._snapshot)
      return _`<div class="empty">${this._t("loading", "Loading wishlists…")}</div>`;
    const i = this._snapshot ? Zt(this._snapshot) : null, t = mt(this.hass), e = this._sort === "manual";
    return _`
      ${this._error ? _`<div class="error">${this._error}</div>` : p}

      ${this.narrow ? _`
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
          ` : p}

      <div class="toolbar">
        <input
          type="search"
          placeholder=${this._t(
      "search_placeholder",
      "Search title, notes, tags…"
    )}
          .value=${this._search}
          @input=${(h) => {
      this._search = h.target.value;
    }}
        />
        <select
          @change=${(h) => {
      this._filterStatus = h.target.value;
    }}
        >
          <option value="all" ?selected=${this._filterStatus === "all"}>
            ${this._t("filter_all_status", "All statuses")}
          </option>
          <option value="desired" ?selected=${this._filterStatus === "desired"}>
            ${this._t("filter_desired", "Desired")}
          </option>
          <option value="maybe" ?selected=${this._filterStatus === "maybe"}>
            ${this._t("filter_maybe", "Maybe")}
          </option>
          <option
            value="purchased"
            ?selected=${this._filterStatus === "purchased"}
          >
            ${this._t("filter_purchased", "Purchased")}
          </option>
          <option
            value="archived"
            ?selected=${this._filterStatus === "archived"}
          >
            ${this._t("filter_archived_only", "Archived only")}
          </option>
        </select>
        <select
          @change=${(h) => {
      this._selectedWishlistId = h.target.value;
    }}
        >
          <option value="all" ?selected=${this._selectedWishlistId === "all"}>
            ${this._t("filter_all_lists", "All wishlists")}
          </option>
          ${this._wishlistsSorted().map(
      (h) => _`
              <option value=${h.id} ?selected=${this._selectedWishlistId === h.id}>
                ${h.name}
              </option>
            `
    )}
        </select>
        <select
          @change=${(h) => {
      this._sort = h.target.value;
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
        ${t ? _`<button class="btn btn-primary" @click=${this._createWishlist}>
              ${this._t("new_wishlist", "New wishlist")}
            </button>` : p}
        <button class="btn btn-ghost" @click=${() => this._refresh()}>
          ${this._t("refresh", "Refresh")}
        </button>
      </div>

      ${!this.narrow && i ? _`
            <div class="stats">
              <div class="stat-card" style="animation-delay:0ms">
                <b>${i.total_items}</b
                ><span>${this._t("stat_total", "Total items")}</span>
              </div>
              <div class="stat-card" style="animation-delay:40ms">
                <b>${i.purchased_items}</b
                ><span>${this._t("stat_purchased", "Purchased")}</span>
              </div>
              <div class="stat-card" style="animation-delay:80ms">
                <b>${i.desired_items}</b
                ><span>${this._t("stat_desired", "Desired")}</span>
              </div>
              <div class="stat-card" style="animation-delay:120ms">
                <b>${i.wishlist_count}</b
                ><span>${this._t("stat_wishlists", "Wishlists")}</span>
              </div>
            </div>
          ` : p}

      ${this.narrow ? p : _`
            <div class="section-title">
              ${this._t("recently_added", "Recently added")}
            </div>
            <div class="recent">
              ${this._recentItems().map(
      (h) => _`
                  <div
                    class="recent-card"
                    @click=${() => {
        const m = this._contextForItem(h.id);
        m && this._openEditItem(m.wishlist.id, m.item);
      }}
                  >
                    ${h.image_url ? _`<img src=${h.image_url} alt="" loading="lazy" />` : _`<div
                          style="height:120px;background:var(--divider-color)"
                        ></div>`}
                    <div class="meta">
                      <strong>${h.title}</strong>
                      <div style="font-size:0.8rem;color:var(--wm-muted)">
                        ${this._statusLabel(h.status)}
                      </div>
                    </div>
                  </div>
                `
    )}
            </div>
          `}

      <div class="section-title">
        ${this._t("section_wishlists", "Wishlists")}
      </div>
      <div class="wishlists-row">
        ${this._wishlistsSorted().map(
      (h) => _`
            <div
              class="chip ${this._selectedWishlistId === h.id ? "active" : ""}"
              draggable=${t}
              @dragstart=${(m) => {
        var x;
        (x = m.dataTransfer) == null || x.setData("text/wishlist-id", h.id);
      }}
              @dragover=${(m) => m.preventDefault()}
              @drop=${(m) => this._onDropWishlist(m, h.id)}
              @click=${() => {
        this._selectedWishlistId = h.id;
      }}
            >
              <span>${h.name}</span>
              ${t ? _`
                    <button
                      class="btn btn-ghost"
                      style="padding:2px 8px;font-size:0.7rem"
                      @click=${(m) => {
        m.stopPropagation(), this._renameWishlist(h);
      }}
                    >
                      ${this._t("rename", "Rename")}
                    </button>
                    <button
                      class="btn btn-ghost"
                      style="padding:2px 8px;font-size:0.7rem"
                      @click=${(m) => {
        m.stopPropagation(), this._deleteWishlist(h);
      }}
                    >
                      ${this._t("delete", "Delete")}
                    </button>
                    <button
                      class="btn btn-ghost"
                      style="padding:2px 8px;font-size:0.7rem"
                      @click=${(m) => {
        m.stopPropagation(), this._enableShare(h);
      }}
                    >
                      ${this._t("share_link", "Share link")}
                    </button>
                  ` : p}
            </div>
          `
    )}
      </div>

      ${this._shareUrl ? _`
            <div class="field">
              <label>${this._t("share_public_label", "Public link (read-only)")}</label>
              <div class="row">
                <input
                  readonly
                  style="flex:1"
                  .value=${this._shareUrl}
                />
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
          ` : p}

      <div class="section-title">${this._t("section_items", "Items")}</div>
      <div class="grid">
        ${this._filteredItems().map((h) => {
      const m = this._contextForItem(h.id);
      if (!m) return p;
      const { wishlist: x } = m;
      return _`
            <div
              class="item-card ${e ? "reorderable" : ""}"
              draggable=${e ? "true" : "false"}
              @dragstart=${(E) => {
        var it;
        (it = E.dataTransfer) == null || it.setData("text/item-id", h.id);
      }}
              @dragover=${(E) => {
        e && E.preventDefault();
      }}
              @drop=${(E) => {
        e && this._onDropItem(E, x.id, h.id);
      }}
            >
              <div class="hero">
                ${h.image_url ? _`<img src=${h.image_url} alt="" loading="lazy" />` : p}
                <span class="badge ${h.status}"
                  >${this._statusLabel(h.status)}</span
                >
              </div>
              <div class="item-body">
                <div class="item-title">
                  ${h.favorite ? _`<span class="fav">★</span> ` : p}${h.title}
                </div>
                <div
                  class="item-desc ${h.external_url ? "item-desc-link" : ""}"
                  title=${h.external_url ? this._t("open_item_link", "Open product link") : ""}
                  @click=${(E) => this._onItemDescriptionClick(E, h.external_url)}
                >
                  ${h.description || this._t("dash", "—")}
                </div>
                ${h.price != null ? _`<div style="font-weight:600">
                      ${this._formatPrice(h.price)}
                    </div>` : p}
                <div class="item-meta">
                  ${h.tags.map((E) => _`<span class="tag">${E}</span>`)}
                </div>
                <div class="actions">
                  <button
                    class="btn"
                    @click=${() => this._openEditItem(x.id, h)}
                  >
                    ${this._t("edit", "Edit")}
                  </button>
                  <button
                    class="btn btn-ghost"
                    @click=${() => this._quickSetStatus(x.id, h, "desired")}
                  >
                    ${this._t("action_desired", "Desired")}
                  </button>
                  <button
                    class="btn btn-ghost"
                    @click=${() => this._quickSetStatus(x.id, h, "maybe")}
                  >
                    ${this._t("action_maybe", "Maybe")}
                  </button>
                  <button
                    class="btn btn-ghost"
                    @click=${() => this._quickSetStatus(x.id, h, "purchased")}
                  >
                    ${this._t("action_got_it", "Got it")}
                  </button>
                </div>
              </div>
            </div>
          `;
    })}
      </div>

      ${this._filteredItems().length === 0 ? _`<div class="empty">
            ${this._t("no_items_filter", "No items match your filters.")}
          </div>` : p}

      ${this._selectedWishlistId !== "all" ? _`
            <div style="margin-top:20px">
              <button
                class="btn btn-primary"
                @click=${() => this._openCreateItem(this._selectedWishlistId)}
              >
                ${this._t("add_item_this_list", "Add item to this list")}
              </button>
            </div>
          ` : _`
            <div class="empty">
              ${this._t(
      "pick_wishlist_hint",
      "Select a specific wishlist to add items, or use the wishlist chips above."
    )}
            </div>
          `}

      ${this._editorOpen ? _`
            <div
              class="modal-backdrop"
              @click=${(h) => {
      h.target === h.currentTarget && this._closeEditor();
    }}
            >
              <div class="modal" @click=${(h) => h.stopPropagation()}>
                <h2>
                  ${this._isNewItem ? this._t("editor_new", "New item") : this._t("editor_edit", "Edit item")}
                </h2>
                <form id="editor-form" @submit=${this._saveEditor}>
                  <div class="field">
                    <label>${this._t("label_title", "Title")}</label>
                    <input
                      name="title"
                      required
                      .value=${((s = this._editingItem) == null ? void 0 : s.title) ?? ""}
                    />
                  </div>
                  <div class="field">
                    <label>${this._t("label_description", "Description")}</label>
                    <textarea name="description">
${((r = this._editingItem) == null ? void 0 : r.description) ?? ""}</textarea>
                  </div>
                  <div class="field">
                    <label>${this._t("label_image_url", "Image URL")}</label>
                    <input
                      name="image_url"
                      .value=${((a = this._editingItem) == null ? void 0 : a.image_url) ?? ""}
                    />
                  </div>
                  ${t ? _`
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
                              @click=${(h) => {
      var x;
      const m = (x = h.currentTarget.closest(".wm-file-upload")) == null ? void 0 : x.querySelector(
        'input[type="file"]'
      );
      m == null || m.click();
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
                              @change=${(h) => this._uploadItemImage(h)}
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
                      ` : p}
                  <div class="field">
                    <label>${this._t("label_external_link", "External link")}</label>
                    <input
                      name="external_url"
                      .value=${((o = this._editingItem) == null ? void 0 : o.external_url) ?? ""}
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
${((l = this._editingItem) == null ? void 0 : l.notes) ?? ""}</textarea>
                  </div>
                  <div class="field">
                    <label>${this._t("label_status", "Status")}</label>
                    <select name="status">
                      <option
                        value="desired"
                        ?selected=${(((n = this._editingItem) == null ? void 0 : n.status) ?? "desired") === "desired"}
                      >
                        ${this._t("filter_desired", "Desired")}
                      </option>
                      <option
                        value="maybe"
                        ?selected=${((d = this._editingItem) == null ? void 0 : d.status) === "maybe"}
                      >
                        ${this._t("filter_maybe", "Maybe")}
                      </option>
                      <option
                        value="purchased"
                        ?selected=${((u = this._editingItem) == null ? void 0 : u.status) === "purchased"}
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
                      .value=${((c = this._editingItem) == null ? void 0 : c.price) != null ? String(this._editingItem.price) : ""}
                    />
                  </div>
                  <div class="field">
                    <label>${this._t("label_tags", "Tags (comma separated)")}</label>
                    <input
                      name="tags"
                      .value=${(((g = this._editingItem) == null ? void 0 : g.tags) ?? []).join(", ")}
                    />
                  </div>
                  <div class="row">
                    <label
                      ><input
                        type="checkbox"
                        name="favorite"
                        ?checked=${(w = this._editingItem) == null ? void 0 : w.favorite}
                      />
                      ${this._t("favorite", "Favorite")}</label
                    >
                    <label
                      ><input
                        type="checkbox"
                        name="archived"
                        ?checked=${(k = this._editingItem) == null ? void 0 : k.archived}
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
                    ${this._isNewItem ? p : _`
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
          ` : p}
    `;
  }
};
f.styles = Et`
    :host {
      display: block;
      min-height: 100%;
      padding: 16px;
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

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      margin-bottom: 20px;
    }

    .toolbar input[type="search"],
    .toolbar select {
      border-radius: 12px;
      border: 1px solid var(--wm-border);
      padding: 10px 14px;
      background: var(--wm-card-bg);
      color: inherit;
      font: inherit;
      min-width: 140px;
    }

    .toolbar input[type="search"] {
      flex: 1 1 200px;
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

    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 12px;
      margin-bottom: 24px;
    }

    .stat-card {
      background: var(--wm-card-bg);
      border-radius: var(--wm-radius);
      padding: 16px;
      box-shadow: var(--wm-shadow);
      border: 1px solid var(--wm-border);
      animation: fadeUp 0.4s ease both;
    }

    .stat-card b {
      display: block;
      font-size: 1.75rem;
      letter-spacing: -0.02em;
    }

    .stat-card span {
      color: var(--wm-muted);
      font-size: 0.85rem;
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

    .section-title {
      font-size: 1.1rem;
      font-weight: 700;
      margin: 8px 0 12px;
      letter-spacing: -0.01em;
    }

    .recent {
      display: flex;
      gap: 12px;
      overflow-x: auto;
      padding-bottom: 8px;
      margin-bottom: 24px;
      scroll-snap-type: x mandatory;
    }

    .recent-card {
      flex: 0 0 220px;
      scroll-snap-align: start;
      background: var(--wm-card-bg);
      border-radius: var(--wm-radius);
      overflow: hidden;
      border: 1px solid var(--wm-border);
      box-shadow: var(--wm-shadow);
      cursor: pointer;
      transition: transform 0.2s ease;
    }

    .recent-card:hover {
      transform: scale(1.02);
    }

    .recent-card img {
      width: 100%;
      height: 120px;
      object-fit: cover;
      background: color-mix(in srgb, var(--wm-muted) 12%, transparent);
    }

    .recent-card .meta {
      padding: 10px 12px 12px;
    }

    .wishlists-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 999px;
      background: var(--wm-card-bg);
      border: 1px solid var(--wm-border);
      cursor: grab;
      user-select: none;
      transition: background 0.2s ease, border-color 0.2s ease;
    }

    .chip.active {
      border-color: var(--wm-accent);
      background: color-mix(in srgb, var(--wm-accent) 12%, transparent);
    }

    .chip ha-icon,
    .chip mwc-icon {
      --mdc-icon-size: 18px;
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
      min-height: 280px;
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
    }

    .badge {
      position: absolute;
      top: 10px;
      right: 10px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      backdrop-filter: blur(6px);
    }

    .badge.desired {
      background: rgba(76, 175, 80, 0.9);
    }

    .badge.maybe {
      background: rgba(255, 152, 0, 0.95);
    }

    .badge.purchased {
      background: rgba(33, 150, 243, 0.95);
    }

    .item-body {
      padding: 14px 16px 16px;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .item-title {
      font-weight: 700;
      font-size: 1.05rem;
      line-height: 1.3;
    }

    .item-desc {
      color: var(--wm-muted);
      font-size: 0.88rem;
      line-height: 1.45;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .item-desc.item-desc-link {
      color: var(--wm-accent);
      cursor: pointer;
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 2px;
    }

    .item-desc.item-desc-link:hover {
      filter: brightness(1.08);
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
      margin-top: auto;
    }

    .tag {
      font-size: 0.72rem;
      padding: 2px 8px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--wm-muted) 18%, transparent);
      color: var(--wm-muted);
    }

    .actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .actions .btn {
      padding: 6px 12px;
      font-size: 0.82rem;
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

    .error {
      color: var(--error-color, #f44336);
      margin: 8px 0;
      font-size: 0.9rem;
    }

    .empty {
      text-align: center;
      padding: 48px 16px;
      color: var(--wm-muted);
    }

    .fav {
      color: #ffc107;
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
b([
  q({ attribute: !1 })
], f.prototype, "hass", 2);
b([
  q({ type: Boolean, reflect: !0 })
], f.prototype, "narrow", 2);
b([
  q({ attribute: !1 })
], f.prototype, "route", 2);
b([
  q({ attribute: !1 })
], f.prototype, "panel", 2);
b([
  y()
], f.prototype, "_snapshot", 2);
b([
  y()
], f.prototype, "_loading", 2);
b([
  y()
], f.prototype, "_error", 2);
b([
  y()
], f.prototype, "_selectedWishlistId", 2);
b([
  y()
], f.prototype, "_filterStatus", 2);
b([
  y()
], f.prototype, "_search", 2);
b([
  y()
], f.prototype, "_sort", 2);
b([
  y()
], f.prototype, "_editorOpen", 2);
b([
  y()
], f.prototype, "_editingWishlistId", 2);
b([
  y()
], f.prototype, "_editingItem", 2);
b([
  y()
], f.prototype, "_isNewItem", 2);
b([
  y()
], f.prototype, "_shareUrl", 2);
f = b([
  qt("wishlist-manager-panel")
], f);
export {
  f as WishlistManagerPanel
};
