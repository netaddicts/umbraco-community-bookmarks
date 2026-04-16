import { UmbControllerBase as N } from "@umbraco-cms/backoffice/class-api";
import { umbHttpClient as Q } from "@umbraco-cms/backoffice/http-client";
const K = [
  {
    name: "Umbraco Community Bookmarks Entrypoint",
    alias: "Umbraco.Community.Bookmarks.Entrypoint",
    type: "backofficeEntryPoint",
    js: () => import("./entrypoint-Plg-Ftdh.js")
  }
], X = [
  {
    type: "workspaceAction",
    alias: "Umbraco.Community.Bookmarks.WorkspaceAction.Bookmark.Document",
    name: "Bookmark Document Workspace Action",
    api: () => import("./bookmark-workspace-action-C57Vych7.js"),
    element: () => import("./bookmark-workspace-action.element-HVQmazbZ.js"),
    weight: 1100,
    meta: {
      label: "#ucbBookmarks_addBookmarkLabel",
      look: "secondary"
    },
    conditions: [
      {
        alias: "Umb.Condition.WorkspaceAlias",
        match: "Umb.Workspace.Document"
      }
    ]
  },
  {
    type: "workspaceAction",
    alias: "Umbraco.Community.Bookmarks.WorkspaceAction.Bookmark.Media",
    name: "Bookmark Media Workspace Action",
    api: () => import("./bookmark-workspace-action-C57Vych7.js"),
    element: () => import("./bookmark-workspace-action.element-HVQmazbZ.js"),
    weight: 1100,
    meta: {
      label: "#ucbBookmarks_addBookmarkLabel",
      look: "secondary"
    },
    conditions: [
      {
        alias: "Umb.Condition.WorkspaceAlias",
        match: "Umb.Workspace.Media"
      }
    ]
  }
], Y = {
  bodySerializer: (r) => JSON.stringify(
    r,
    (e, t) => typeof t == "bigint" ? t.toString() : t
  )
}, Z = ({
  onRequest: r,
  onSseError: e,
  onSseEvent: t,
  responseTransformer: n,
  responseValidator: o,
  sseDefaultRetryDelay: l,
  sseMaxRetryAttempts: c,
  sseMaxRetryDelay: s,
  sseSleepFn: i,
  url: d,
  ...a
}) => {
  let f;
  const C = i ?? ((u) => new Promise((p) => setTimeout(p, u)));
  return { stream: async function* () {
    let u = l ?? 3e3, p = 0;
    const g = a.signal ?? new AbortController().signal;
    for (; !g.aborted; ) {
      p++;
      const A = a.headers instanceof Headers ? a.headers : new Headers(a.headers);
      f !== void 0 && A.set("Last-Event-ID", f);
      try {
        const S = {
          redirect: "follow",
          ...a,
          body: a.serializedBody,
          headers: A,
          signal: g
        };
        let b = new Request(d, S);
        r && (b = await r(d, S));
        const h = await (a.fetch ?? globalThis.fetch)(b);
        if (!h.ok)
          throw new Error(
            `SSE failed: ${h.status} ${h.statusText}`
          );
        if (!h.body) throw new Error("No body in SSE response");
        const k = h.body.pipeThrough(new TextDecoderStream()).getReader();
        let O = "";
        const T = () => {
          try {
            k.cancel();
          } catch {
          }
        };
        g.addEventListener("abort", T);
        try {
          for (; ; ) {
            const { done: _, value: J } = await k.read();
            if (_) break;
            O += J;
            const q = O.split(`

`);
            O = q.pop() ?? "";
            for (const F of q) {
              const G = F.split(`
`), E = [];
              let I;
              for (const y of G)
                if (y.startsWith("data:"))
                  E.push(y.replace(/^data:\s*/, ""));
                else if (y.startsWith("event:"))
                  I = y.replace(/^event:\s*/, "");
                else if (y.startsWith("id:"))
                  f = y.replace(/^id:\s*/, "");
                else if (y.startsWith("retry:")) {
                  const v = Number.parseInt(
                    y.replace(/^retry:\s*/, ""),
                    10
                  );
                  Number.isNaN(v) || (u = v);
                }
              let B, W = !1;
              if (E.length) {
                const y = E.join(`
`);
                try {
                  B = JSON.parse(y), W = !0;
                } catch {
                  B = y;
                }
              }
              W && (o && await o(B), n && (B = await n(B))), t?.({
                data: B,
                event: I,
                id: f,
                retry: u
              }), E.length && (yield B);
            }
          }
        } finally {
          g.removeEventListener("abort", T), k.releaseLock();
        }
        break;
      } catch (S) {
        if (e?.(S), c !== void 0 && p >= c)
          break;
        const b = Math.min(
          u * 2 ** (p - 1),
          s ?? 3e4
        );
        await C(b);
      }
    }
  }() };
}, ee = (r) => {
  switch (r) {
    case "label":
      return ".";
    case "matrix":
      return ";";
    case "simple":
      return ",";
    default:
      return "&";
  }
}, te = (r) => {
  switch (r) {
    case "form":
      return ",";
    case "pipeDelimited":
      return "|";
    case "spaceDelimited":
      return "%20";
    default:
      return ",";
  }
}, re = (r) => {
  switch (r) {
    case "label":
      return ".";
    case "matrix":
      return ";";
    case "simple":
      return ",";
    default:
      return "&";
  }
}, H = ({
  allowReserved: r,
  explode: e,
  name: t,
  style: n,
  value: o
}) => {
  if (!e) {
    const s = (r ? o : o.map((i) => encodeURIComponent(i))).join(te(n));
    switch (n) {
      case "label":
        return `.${s}`;
      case "matrix":
        return `;${t}=${s}`;
      case "simple":
        return s;
      default:
        return `${t}=${s}`;
    }
  }
  const l = ee(n), c = o.map((s) => n === "label" || n === "simple" ? r ? s : encodeURIComponent(s) : $({
    allowReserved: r,
    name: t,
    value: s
  })).join(l);
  return n === "label" || n === "matrix" ? l + c : c;
}, $ = ({
  allowReserved: r,
  name: e,
  value: t
}) => {
  if (t == null)
    return "";
  if (typeof t == "object")
    throw new Error(
      "Deeply-nested arrays/objects aren’t supported. Provide your own `querySerializer()` to handle these."
    );
  return `${e}=${r ? t : encodeURIComponent(t)}`;
}, L = ({
  allowReserved: r,
  explode: e,
  name: t,
  style: n,
  value: o,
  valueOnly: l
}) => {
  if (o instanceof Date)
    return l ? o.toISOString() : `${t}=${o.toISOString()}`;
  if (n !== "deepObject" && !e) {
    let i = [];
    Object.entries(o).forEach(([a, f]) => {
      i = [
        ...i,
        a,
        r ? f : encodeURIComponent(f)
      ];
    });
    const d = i.join(",");
    switch (n) {
      case "form":
        return `${t}=${d}`;
      case "label":
        return `.${d}`;
      case "matrix":
        return `;${t}=${d}`;
      default:
        return d;
    }
  }
  const c = re(n), s = Object.entries(o).map(
    ([i, d]) => $({
      allowReserved: r,
      name: n === "deepObject" ? `${t}[${i}]` : i,
      value: d
    })
  ).join(c);
  return n === "label" || n === "matrix" ? c + s : s;
}, ae = /\{[^{}]+\}/g, se = ({ path: r, url: e }) => {
  let t = e;
  const n = e.match(ae);
  if (n)
    for (const o of n) {
      let l = !1, c = o.substring(1, o.length - 1), s = "simple";
      c.endsWith("*") && (l = !0, c = c.substring(0, c.length - 1)), c.startsWith(".") ? (c = c.substring(1), s = "label") : c.startsWith(";") && (c = c.substring(1), s = "matrix");
      const i = r[c];
      if (i == null)
        continue;
      if (Array.isArray(i)) {
        t = t.replace(
          o,
          H({ explode: l, name: c, style: s, value: i })
        );
        continue;
      }
      if (typeof i == "object") {
        t = t.replace(
          o,
          L({
            explode: l,
            name: c,
            style: s,
            value: i,
            valueOnly: !0
          })
        );
        continue;
      }
      if (s === "matrix") {
        t = t.replace(
          o,
          `;${$({
            name: c,
            value: i
          })}`
        );
        continue;
      }
      const d = encodeURIComponent(
        s === "label" ? `.${i}` : i
      );
      t = t.replace(o, d);
    }
  return t;
}, oe = ({
  baseUrl: r,
  path: e,
  query: t,
  querySerializer: n,
  url: o
}) => {
  const l = o.startsWith("/") ? o : `/${o}`;
  let c = (r ?? "") + l;
  e && (c = se({ path: e, url: c }));
  let s = t ? n(t) : "";
  return s.startsWith("?") && (s = s.substring(1)), s && (c += `?${s}`), c;
};
function ne(r) {
  const e = r.body !== void 0;
  if (e && r.bodySerializer)
    return "serializedBody" in r ? r.serializedBody !== void 0 && r.serializedBody !== "" ? r.serializedBody : null : r.body !== "" ? r.body : null;
  if (e)
    return r.body;
}
const ie = async (r, e) => {
  const t = typeof e == "function" ? await e(r) : e;
  if (t)
    return r.scheme === "bearer" ? `Bearer ${t}` : r.scheme === "basic" ? `Basic ${btoa(t)}` : t;
}, R = ({
  allowReserved: r,
  array: e,
  object: t
} = {}) => (o) => {
  const l = [];
  if (o && typeof o == "object")
    for (const c in o) {
      const s = o[c];
      if (s != null)
        if (Array.isArray(s)) {
          const i = H({
            allowReserved: r,
            explode: !0,
            name: c,
            style: "form",
            value: s,
            ...e
          });
          i && l.push(i);
        } else if (typeof s == "object") {
          const i = L({
            allowReserved: r,
            explode: !0,
            name: c,
            style: "deepObject",
            value: s,
            ...t
          });
          i && l.push(i);
        } else {
          const i = $({
            allowReserved: r,
            name: c,
            value: s
          });
          i && l.push(i);
        }
    }
  return l.join("&");
}, ce = (r) => {
  if (!r)
    return "stream";
  const e = r.split(";")[0]?.trim();
  if (e) {
    if (e.startsWith("application/json") || e.endsWith("+json"))
      return "json";
    if (e === "multipart/form-data")
      return "formData";
    if (["application/", "audio/", "image/", "video/"].some(
      (t) => e.startsWith(t)
    ))
      return "blob";
    if (e.startsWith("text/"))
      return "text";
  }
}, le = (r, e) => e ? !!(r.headers.has(e) || r.query?.[e] || r.headers.get("Cookie")?.includes(`${e}=`)) : !1, ue = async ({
  security: r,
  ...e
}) => {
  for (const t of r) {
    if (le(e, t.name))
      continue;
    const n = await ie(t, e.auth);
    if (!n)
      continue;
    const o = t.name ?? "Authorization";
    switch (t.in) {
      case "query":
        e.query || (e.query = {}), e.query[o] = n;
        break;
      case "cookie":
        e.headers.append("Cookie", `${o}=${n}`);
        break;
      default:
        e.headers.set(o, n);
        break;
    }
  }
}, D = (r) => oe({
  baseUrl: r.baseUrl,
  path: r.path,
  query: r.query,
  querySerializer: typeof r.querySerializer == "function" ? r.querySerializer : R(r.querySerializer),
  url: r.url
}), P = (r, e) => {
  const t = { ...r, ...e };
  return t.baseUrl?.endsWith("/") && (t.baseUrl = t.baseUrl.substring(0, t.baseUrl.length - 1)), t.headers = V(r.headers, e.headers), t;
}, de = (r) => {
  const e = [];
  return r.forEach((t, n) => {
    e.push([n, t]);
  }), e;
}, V = (...r) => {
  const e = new Headers();
  for (const t of r) {
    if (!t)
      continue;
    const n = t instanceof Headers ? de(t) : Object.entries(t);
    for (const [o, l] of n)
      if (l === null)
        e.delete(o);
      else if (Array.isArray(l))
        for (const c of l)
          e.append(o, c);
      else l !== void 0 && e.set(
        o,
        typeof l == "object" ? JSON.stringify(l) : l
      );
  }
  return e;
};
class U {
  constructor() {
    this.fns = [];
  }
  clear() {
    this.fns = [];
  }
  eject(e) {
    const t = this.getInterceptorIndex(e);
    this.fns[t] && (this.fns[t] = null);
  }
  exists(e) {
    const t = this.getInterceptorIndex(e);
    return !!this.fns[t];
  }
  getInterceptorIndex(e) {
    return typeof e == "number" ? this.fns[e] ? e : -1 : this.fns.indexOf(e);
  }
  update(e, t) {
    const n = this.getInterceptorIndex(e);
    return this.fns[n] ? (this.fns[n] = t, e) : !1;
  }
  use(e) {
    return this.fns.push(e), this.fns.length - 1;
  }
}
const fe = () => ({
  error: new U(),
  request: new U(),
  response: new U()
}), me = R({
  allowReserved: !1,
  array: {
    explode: !0,
    style: "form"
  },
  object: {
    explode: !0,
    style: "deepObject"
  }
}), pe = {
  "Content-Type": "application/json"
}, M = (r = {}) => ({
  ...Y,
  headers: pe,
  parseAs: "auto",
  querySerializer: me,
  ...r
}), he = (r = {}) => {
  let e = P(M(), r);
  const t = () => ({ ...e }), n = (d) => (e = P(e, d), t()), o = fe(), l = async (d) => {
    const a = {
      ...e,
      ...d,
      fetch: d.fetch ?? e.fetch ?? globalThis.fetch,
      headers: V(e.headers, d.headers),
      serializedBody: void 0
    };
    a.security && await ue({
      ...a,
      security: a.security
    }), a.requestValidator && await a.requestValidator(a), a.body !== void 0 && a.bodySerializer && (a.serializedBody = a.bodySerializer(a.body)), (a.body === void 0 || a.serializedBody === "") && a.headers.delete("Content-Type");
    const f = D(a);
    return { opts: a, url: f };
  }, c = async (d) => {
    const { opts: a, url: f } = await l(d), C = {
      redirect: "follow",
      ...a,
      body: ne(a)
    };
    let w = new Request(f, C);
    for (const m of o.request.fns)
      m && (w = await m(w, a));
    const j = a.fetch;
    let u = await j(w);
    for (const m of o.response.fns)
      m && (u = await m(u, w, a));
    const p = {
      request: w,
      response: u
    };
    if (u.ok) {
      const m = (a.parseAs === "auto" ? ce(u.headers.get("Content-Type")) : a.parseAs) ?? "json";
      if (u.status === 204 || u.headers.get("Content-Length") === "0") {
        let k;
        switch (m) {
          case "arrayBuffer":
          case "blob":
          case "text":
            k = await u[m]();
            break;
          case "formData":
            k = new FormData();
            break;
          case "stream":
            k = u.body;
            break;
          default:
            k = {};
            break;
        }
        return a.responseStyle === "data" ? k : {
          data: k,
          ...p
        };
      }
      let h;
      switch (m) {
        case "arrayBuffer":
        case "blob":
        case "formData":
        case "json":
        case "text":
          h = await u[m]();
          break;
        case "stream":
          return a.responseStyle === "data" ? u.body : {
            data: u.body,
            ...p
          };
      }
      return m === "json" && (a.responseValidator && await a.responseValidator(h), a.responseTransformer && (h = await a.responseTransformer(h))), a.responseStyle === "data" ? h : {
        data: h,
        ...p
      };
    }
    const g = await u.text();
    let A;
    try {
      A = JSON.parse(g);
    } catch {
    }
    const S = A ?? g;
    let b = S;
    for (const m of o.error.fns)
      m && (b = await m(S, u, w, a));
    if (b = b || {}, a.throwOnError)
      throw b;
    return a.responseStyle === "data" ? void 0 : {
      error: b,
      ...p
    };
  }, s = (d) => (a) => c({ ...a, method: d }), i = (d) => async (a) => {
    const { opts: f, url: C } = await l(a);
    return Z({
      ...f,
      body: f.body,
      headers: f.headers,
      method: d,
      onRequest: async (w, j) => {
        let u = new Request(w, j);
        for (const p of o.request.fns)
          p && (u = await p(u, f));
        return u;
      },
      url: C
    });
  };
  return {
    buildUrl: D,
    connect: s("CONNECT"),
    delete: s("DELETE"),
    get: s("GET"),
    getConfig: t,
    head: s("HEAD"),
    interceptors: o,
    options: s("OPTIONS"),
    patch: s("PATCH"),
    post: s("POST"),
    put: s("PUT"),
    request: c,
    setConfig: n,
    sse: {
      connect: i("CONNECT"),
      delete: i("DELETE"),
      get: i("GET"),
      head: i("HEAD"),
      options: i("OPTIONS"),
      patch: i("PATCH"),
      post: i("POST"),
      put: i("PUT"),
      trace: i("TRACE")
    },
    trace: s("TRACE")
  };
}, ye = (r) => ({
  ...r,
  ...Q.getConfig()
}), z = he(ye(M({
  baseUrl: "https://localhost:44316"
})));
class x {
  static getAll(e) {
    return (e?.client ?? z).get({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/umbracocommunitybookmarks/api/v1/bookmarks",
      ...e
    });
  }
  static add(e) {
    return (e?.client ?? z).post({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/umbracocommunitybookmarks/api/v1/bookmarks",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e?.headers
      }
    });
  }
  static delete(e) {
    return (e.client ?? z).delete({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/umbracocommunitybookmarks/api/v1/bookmarks/{id}",
      ...e
    });
  }
  static updateSortOrder(e) {
    return (e?.client ?? z).put({
      security: [
        {
          scheme: "bearer",
          type: "http"
        }
      ],
      url: "/umbraco/umbracocommunitybookmarks/api/v1/bookmarks/sort",
      ...e,
      headers: {
        "Content-Type": "application/json",
        ...e?.headers
      }
    });
  }
}
class be extends N {
  constructor(e) {
    super(e);
  }
  async getAll() {
    return (await x.getAll()).data ?? [];
  }
  async add(e, t) {
    return (await x.add({
      body: { contentKey: e, entityType: t }
    })).data;
  }
  async delete(e) {
    await x.delete({ path: { id: e } });
  }
  async updateSortOrder(e) {
    await x.updateSortOrder({
      body: { orderedIds: e }
    });
  }
}
class ke extends N {
  #e;
  constructor(e) {
    super(e), this.#e = new be(this);
  }
  async getAll() {
    return await this.#e.getAll();
  }
  async add(e, t) {
    return await this.#e.add(e, t);
  }
  async delete(e) {
    await this.#e.delete(e);
  }
  async updateSortOrder(e) {
    await this.#e.updateSortOrder(e);
  }
}
const we = {
  type: "repository",
  alias: "Umbraco.Community.Bookmarks.Repository",
  name: "Bookmark Repository",
  api: ke
}, ge = [we], Se = [
  {
    type: "icons",
    name: "Bookmark Icon Library",
    alias: "Umbraco.Community.Bookmarks.IconLibrary",
    js: () => import("./bookmark-icons-DyAy7D51.js")
  }
], Be = [
  {
    type: "headerApp",
    alias: "Umbraco.Community.Bookmarks.HeaderApp",
    name: "Bookmarks Header App",
    element: () => import("./bookmarks-header-app.element-Dq7wGuJm.js"),
    weight: 1e4,
    meta: {
      label: "#ucbBookmarks_headerAppLabel",
      icon: "bookmarks-hearts"
    }
  },
  {
    type: "modal",
    alias: "Umbraco.Community.Bookmarks.BookmarksModal",
    name: "Bookmarks Modal",
    element: () => import("./bookmarks-modal.element-VfM8xqOh.js")
  }
], Ce = [
  {
    type: "localization",
    alias: "Ucb.Bookmarks.Localization.En",
    name: "Bookmarks English Localization",
    meta: {
      culture: "en"
    },
    js: () => import("./en-ZDzbxfKF.js")
  }
], Ee = [
  ...K,
  ...X,
  ...ge,
  ...Se,
  ...Be,
  ...Ce
];
export {
  ke as B,
  Ee as m
};
//# sourceMappingURL=bundle.manifests-B17rwWiu.js.map
