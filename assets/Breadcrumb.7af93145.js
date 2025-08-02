var X = Object.defineProperty,
  Y = Object.defineProperties;
var Z = Object.getOwnPropertyDescriptors;
var w = Object.getOwnPropertySymbols;
var ee = Object.prototype.hasOwnProperty,
  re = Object.prototype.propertyIsEnumerable;
var V = (r, e, s) =>
    e in r
      ? X(r, e, { enumerable: !0, configurable: !0, writable: !0, value: s })
      : (r[e] = s),
  N = (r, e) => {
    for (var s in e || (e = {})) ee.call(e, s) && V(r, s, e[s]);
    if (w) for (var s of w(e)) re.call(e, s) && V(r, s, e[s]);
    return r;
  },
  M = (r, e) => Y(r, Z(e));
var F = (r, e, s) =>
  new Promise((i, l) => {
    var h = (m) => {
        try {
          v(s.next(m));
        } catch (c) {
          l(c);
        }
      },
      f = (m) => {
        try {
          v(s.throw(m));
        } catch (c) {
          l(c);
        }
      },
      v = (m) => (m.done ? i(m.value) : Promise.resolve(m.value).then(h, f));
    v((s = s.apply(r, e)).next());
  });
import {
  a as E,
  u as O,
  b8 as k,
  a$ as Q,
  c as g,
  _ as D,
  P as S,
  cU as ae,
  cT as te,
  cC as q,
  c3 as ne,
  bI as se,
  bM as oe,
  f as U,
  a5 as L,
  bH as ce,
  s as ue,
  a4 as le,
  K as ie,
  r as me,
  R as de,
  n as pe,
  W as fe,
  k as ve,
  m as he,
  ak as be,
  af as ge,
  aI as _e,
  ab as Ce,
  cV as ye,
  v as $,
  x as A,
  G as W,
  z,
  y as G,
  V as Re,
  H,
  F as Be,
  Q as ke,
  cW as Pe,
} from "./index.d1971cae.js";
var Ie = ["class", "style"],
  Ae = function () {
    return {
      prefixCls: String,
      href: String,
      separator: S.any,
      overlay: S.any,
      onClick: Function,
    };
  },
  x = E({
    compatConfig: { MODE: 3 },
    name: "ABreadcrumbItem",
    inheritAttrs: !1,
    __ANT_BREADCRUMB_ITEM: !0,
    props: Ae(),
    slots: ["separator", "overlay"],
    setup: function (e, s) {
      var i = s.slots,
        l = s.attrs,
        h = O("breadcrumb", e),
        f = h.prefixCls,
        v = function (c, d) {
          var a = k(i, e, "overlay");
          return a
            ? g(
                te,
                { overlay: a, placement: "bottom" },
                {
                  default: function () {
                    return [
                      g("span", { class: "".concat(d, "-overlay-link") }, [
                        c,
                        g(ae, null, null),
                      ]),
                    ];
                  },
                }
              )
            : c;
        };
      return function () {
        var m,
          c = (m = k(i, e, "separator")) !== null && m !== void 0 ? m : "/",
          d = k(i, e),
          a = l.class,
          n = l.style,
          t = Q(l, Ie),
          o;
        return (
          e.href !== void 0
            ? (o = g(
                "a",
                D(
                  { class: "".concat(f.value, "-link"), onClick: e.onClick },
                  t
                ),
                [d]
              ))
            : (o = g(
                "span",
                D(
                  { class: "".concat(f.value, "-link"), onClick: e.onClick },
                  t
                ),
                [d]
              )),
          (o = v(o, f.value)),
          d
            ? g("span", { class: a, style: n }, [
                o,
                c &&
                  g("span", { class: "".concat(f.value, "-separator") }, [c]),
              ])
            : null
        );
      };
    },
  }),
  Se = function () {
    return {
      prefixCls: String,
      routes: { type: Array },
      params: S.any,
      separator: S.any,
      itemRender: { type: Function },
    };
  };
function xe(r, e) {
  if (!r.breadcrumbName) return null;
  var s = Object.keys(e).join("|"),
    i = r.breadcrumbName.replace(
      new RegExp(":(".concat(s, ")"), "g"),
      function (l, h) {
        return e[h] || l;
      }
    );
  return i;
}
function K(r) {
  var e = r.route,
    s = r.params,
    i = r.routes,
    l = r.paths,
    h = i.indexOf(e) === i.length - 1,
    f = xe(e, s);
  return h
    ? g("span", null, [f])
    : g("a", { href: "#/".concat(l.join("/")) }, [f]);
}
var B = E({
    compatConfig: { MODE: 3 },
    name: "ABreadcrumb",
    props: Se(),
    slots: ["separator", "itemRender"],
    setup: function (e, s) {
      var i = s.slots,
        l = O("breadcrumb", e),
        h = l.prefixCls,
        f = l.direction,
        v = function (a, n) {
          return (
            (a = (a || "").replace(/^\//, "")),
            Object.keys(n).forEach(function (t) {
              a = a.replace(":".concat(t), n[t]);
            }),
            a
          );
        },
        m = function (a, n, t) {
          var o = ce(a),
            u = v(n || "", t);
          return u && o.push(u), o;
        },
        c = function (a) {
          var n = a.routes,
            t = n === void 0 ? [] : n,
            o = a.params,
            u = o === void 0 ? {} : o,
            b = a.separator,
            p = a.itemRender,
            C = p === void 0 ? K : p,
            y = [];
          return t.map(function (_) {
            var R = v(_.path, u);
            R && y.push(R);
            var P = [].concat(y),
              j = null;
            return (
              _.children &&
                _.children.length &&
                (j = g(L, null, {
                  default: function () {
                    return [
                      _.children.map(function (I) {
                        return g(
                          L.Item,
                          { key: I.path || I.breadcrumbName },
                          {
                            default: function () {
                              return [
                                C({
                                  route: I,
                                  params: u,
                                  routes: t,
                                  paths: m(P, I.path, u),
                                }),
                              ];
                            },
                          }
                        );
                      }),
                    ];
                  },
                })),
              g(
                x,
                { overlay: j, separator: b, key: R || _.breadcrumbName },
                {
                  default: function () {
                    return [C({ route: _, params: u, routes: t, paths: P })];
                  },
                }
              )
            );
          });
        };
      return function () {
        var d,
          a,
          n,
          t = e.routes,
          o = e.params,
          u = o === void 0 ? {} : o,
          b = q(k(i, e)),
          p = (d = k(i, e, "separator")) !== null && d !== void 0 ? d : "/",
          C = e.itemRender || i.itemRender || K;
        t && t.length > 0
          ? (n = c({ routes: t, params: u, separator: p, itemRender: C }))
          : b.length &&
            (n = b.map(function (_, R) {
              return (
                ne(
                  se(_.type) === "object" &&
                    (_.type.__ANT_BREADCRUMB_ITEM ||
                      _.type.__ANT_BREADCRUMB_SEPARATOR),
                  "Breadcrumb",
                  "Only accepts Breadcrumb.Item and Breadcrumb.Separator as it's children"
                ),
                oe(_, { separator: p, key: R })
              );
            }));
        var y =
          ((a = {}),
          U(a, h.value, !0),
          U(a, "".concat(h.value, "-rtl"), f.value === "rtl"),
          a);
        return g("div", { class: y }, [n]);
      };
    },
  }),
  Ee = ["separator", "class"],
  Ne = function () {
    return { prefixCls: String };
  },
  T = E({
    compatConfig: { MODE: 3 },
    name: "ABreadcrumbSeparator",
    __ANT_BREADCRUMB_SEPARATOR: !0,
    inheritAttrs: !1,
    props: Ne(),
    setup: function (e, s) {
      var i = s.slots,
        l = s.attrs,
        h = O("breadcrumb", e),
        f = h.prefixCls;
      return function () {
        var v;
        l.separator;
        var m = l.class,
          c = Q(l, Ee),
          d = q((v = i.default) === null || v === void 0 ? void 0 : v.call(i));
        return g(
          "span",
          D({ class: ["".concat(f.value, "-separator"), m] }, c),
          [d.length > 0 ? d : "/"]
        );
      };
    },
  });
B.Item = x;
B.Separator = T;
B.install = function (r) {
  return (
    r.component(B.name, B), r.component(x.name, x), r.component(T.name, T), r
  );
};
const Me = E({
    name: "LayoutBreadcrumb",
    components: { Icon: le, [B.name]: B },
    props: { theme: ie.oneOf(["dark", "light"]) },
    setup() {
      const r = me([]),
        { currentRoute: e } = de(),
        { prefixCls: s } = pe("layout-breadcrumb"),
        { getShowBreadCrumbIcon: i } = fe(),
        l = ve(),
        { t: h } = he();
      be(() =>
        F(this, null, function* () {
          var y, _, R;
          if (e.value.name === ge) return;
          const a = yield _e(),
            n = e.value.matched,
            t = n == null ? void 0 : n[n.length - 1];
          let o = e.value.path;
          t &&
            ((y = t == null ? void 0 : t.meta) == null
              ? void 0
              : y.currentActiveMenu) &&
            (o = t.meta.currentActiveMenu);
          const u = Ce(a, o),
            b = a.filter((P) => P.path === u[0]),
            p = f(b, u);
          if (!p || p.length === 0) return;
          const C = v(p);
          (_ = e.value.meta) != null &&
            _.currentActiveMenu &&
            C.push(
              M(N({}, e.value), {
                name:
                  ((R = e.value.meta) == null ? void 0 : R.title) ||
                  e.value.name,
              })
            ),
            (r.value = C);
        })
      );
      function f(a, n) {
        const t = [];
        return (
          a.forEach((o) => {
            var u, b;
            n.includes(o.path) &&
              t.push(
                M(N({}, o), {
                  name: ((u = o.meta) == null ? void 0 : u.title) || o.name,
                })
              ),
              (b = o.children) != null &&
                b.length &&
                t.push(...f(o.children, n));
          }),
          t
        );
      }
      function v(a) {
        return ye(a, (n) => {
          const { meta: t, name: o } = n;
          if (!t) return !!o;
          const { title: u, hideBreadcrumb: b, hideMenu: p } = t;
          return !(!u || b || p);
        }).filter((n) => {
          var t;
          return !((t = n.meta) != null && t.hideBreadcrumb);
        });
      }
      function m(a, n, t) {
        t == null || t.preventDefault();
        const { children: o, redirect: u, meta: b } = a;
        if ((o == null ? void 0 : o.length) && !u) {
          t == null || t.stopPropagation();
          return;
        }
        if (!(b != null && b.carryParam))
          if (u && Pe(u)) l(u);
          else {
            let p = "";
            n.length === 1 ? (p = n[0]) : (p = `${n.slice(1).pop() || ""}`),
              (p = /^\//.test(p) ? p : `/${p}`),
              l(p);
          }
      }
      function c(a, n) {
        return a.indexOf(n) !== a.length - 1;
      }
      function d(a) {
        var n;
        return a.icon || ((n = a.meta) == null ? void 0 : n.icon);
      }
      return {
        routes: r,
        t: h,
        prefixCls: s,
        getIcon: d,
        getShowBreadCrumbIcon: i,
        handleClick: m,
        hasRedirect: c,
      };
    },
  }),
  $e = { key: 1, class: "text-white font-semibold text-[28px]" };
function De(r, e, s, i, l, h) {
  const f = $("Icon"),
    v = $("router-link"),
    m = $("a-breadcrumb");
  return (
    A(),
    W(
      "div",
      { class: ke([r.prefixCls, `${r.prefixCls}--${r.theme}`]) },
      [
        g(
          m,
          { routes: r.routes },
          {
            itemRender: z(({ route: c, routes: d, paths: a }) => [
              r.getShowBreadCrumbIcon && r.getIcon(c)
                ? (A(), G(f, { key: 0, icon: r.getIcon(c) }, null, 8, ["icon"]))
                : Re("", !0),
              r.hasRedirect(d, c)
                ? (A(),
                  G(
                    v,
                    {
                      key: 2,
                      class: "text-[28px]",
                      to: "",
                      onClick: (n) => r.handleClick(c, a, n),
                    },
                    {
                      default: z(() => [Be(H(r.t(c.name || c.meta.title)), 1)]),
                      _: 2,
                    },
                    1032,
                    ["onClick"]
                  ))
                : (A(), W("span", $e, H(r.t(c.name || c.meta.title)), 1)),
            ]),
            _: 1,
          },
          8,
          ["routes"]
        ),
      ],
      2
    )
  );
}
var we = ue(Me, [["render", De]]);
export { we as default };
