export const __rspack_esm_ids = [848904];
export const __webpack_modules__ = {
    mQnY: (function(a, b, c) {
        c.d(b, {}, {
            a: {
                $type: "protobuf_analytics_events.v1.ChatgptSharePostDownloadClicked"
            },
            b: {
                $type: "protobuf_analytics_events.v1.ChatgptSharePostPageViewed"
            }
        })
    }),
    zy7P: (function(a, b, c) {
        var d = c("nB3p"),
            e = c("Q840"),
            f = c("OWtl"),
            g = c("rvFo"),
            h = c("Kwur");
        let i = (0, e.q)(f.a, a => {
            let {
                accountId: b,
                userId: c,
                url: e
            } = a, f = null == e ? null : (0, d.c)(e), i = f?.workspaceDocument == null ? null : `external-gdrive:file:${f.nativeFileId}`;
            return {
                enabled: null != b && null != c && null != i,
                queryKey: ["google-file-title", b, c, i],
                staleTime: g.b.FIVE_MINUTES,
                retry: !1,
                queryFn: async a => {
                    let {
                        signal: d
                    } = a;
                    if (null == b || null == c || null == i) return null;
                    try {
                        let a = await h.Request.safePost("/files/library/mounted/{provider_key}/file_metadata", {
                            additionalHeaders: {
                                "ChatGPT-Account-ID": b
                            },
                            expectedIdentity: {
                                accountId: b,
                                userId: c
                            },
                            expectedErrorStatuses: [400, 401, 403, 404, 409, 429, 502, 503, 504],
                            parameters: {
                                path: {
                                    provider_key: "google_drive"
                                }
                            },
                            requestBody: {
                                file_id: i
                            },
                            retry: !1,
                            signal: d
                        });
                        return d.throwIfAborted(), a.file_id === i && a.name.trim() || null
                    } catch {
                        return d.throwIfAborted(), null
                    }
                }
            }
        });
        c.d(b, {}, {
            a: i
        })
    }),
    ahg9: (function(a, b, c) {
        var d = c("rKAs"),
            e = c("zSQm");
        c.d(b, {}, {
            a: function(a) {
                let b = (0, d.p)(a);
                return null == b ? null : (0, e.a)(b) ?? null
            }
        })
    }),
    J6ZU: (function(a, b, c) {
        c.d(b, {
            ChatGptFileReference: () => aw
        });
        var d = c("ABep"),
            e = c("QosV"),
            f = c("Rzcw"),
            g = c("nB3p"),
            h = c("ZDhX"),
            i = c("gIcl"),
            j = c("on57"),
            k = c("Q840"),
            l = c("zd8w"),
            m = c("v7qY"),
            n = c("Wf1j"),
            o = c("oyxz"),
            p = c("mG2A"),
            q = c("w7Qu"),
            r = c("bmU4"),
            s = c("O0M0");
        c("Cslg");
        var t = c("w9uH"),
            u = c("NkEl"),
            v = c("Sm6l"),
            w = c("bf6R"),
            x = c("MyoZ"),
            y = c("CmMp");

        function z(a) {
            let b, c, f, g, h = (0, e.c)(9),
                {
                    children: i,
                    actionLabel: j
                } = a;
            return h[0] !== i ? (b = (0, d.jsx)("span", {
                className: "group-focus-within/resource-row:hidden group-hover/resource-row:hidden",
                children: i
            }), h[0] = i, h[1] = b) : b = h[1], h[2] !== j ? (c = j ?? (0, d.jsx)(o.a, {
                id: "chatgpt.artifacts.resource_row.open_file.label",
                defaultMessage: "Open file"
            }), h[2] = j, h[3] = c) : c = h[3], h[4] !== c ? (f = (0, d.jsx)("span", {
                className: "hidden group-focus-within/resource-row:inline group-hover/resource-row:inline",
                "data-markdown-copy": "exclude",
                children: c
            }), h[4] = c, h[5] = f) : f = h[5], h[6] !== b || h[7] !== f ? (g = (0, d.jsxs)(d.Fragment, {
                children: [b, f]
            }), h[6] = b, h[7] = f, h[8] = g) : g = h[8], g
        }

        function A(a) {
            let b, c, f, g, i, j, k = (0, e.c)(14);
            k[0] !== a ? ({
                label: b,
                loading: c,
                ...f
            } = a, k[0] = a, k[1] = b, k[2] = c, k[3] = f) : (b = k[1], c = k[2], f = k[3]);
            let l = f["aria-label"] ?? b;
            return k[4] !== c ? (g = !c && (0, d.jsx)(y.a, {
                "aria-hidden": !0,
                className: "icon-base"
            }), k[4] = c, k[5] = g) : g = k[5], k[6] !== c || k[7] !== f || k[8] !== l || k[9] !== g ? (i = (0, d.jsx)(v.a, {
                ...f,
                "aria-label": l,
                color: "ghostActive",
                loading: c,
                radius: "large",
                size: "imageToolbar",
                uniform: !0,
                children: g
            }), k[6] = c, k[7] = f, k[8] = l, k[9] = g, k[10] = i) : i = k[10], k[11] !== b || k[12] !== i ? (j = (0, d.jsx)("span", {
                className: "pointer-events-none relative z-20 opacity-0 group-focus-within/resource-row:pointer-events-auto group-focus-within/resource-row:opacity-100 group-hover/resource-row:pointer-events-auto group-hover/resource-row:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100",
                children: (0, d.jsx)(h.a, {
                    content: b,
                    children: i
                })
            }), k[11] = b, k[12] = i, k[13] = j) : j = k[13], j
        }
        var B = c("RNul"),
            C = c("SGsN"),
            D = c("bWX0"),
            E = c("i1PI"),
            F = c("tl2n"),
            G = c("jCsa"),
            H = c("MExO"),
            I = c("vYmP"),
            J = c("WAdu"),
            K = c("cckT"),
            L = c("S1CS"),
            M = c("Ph61");
        c("NRR1"), c("e1xH");
        var N = c("coFq"),
            O = c("GaA7"),
            P = c("tSEg"),
            Q = c("WFY2"),
            R = c("zsxQ"),
            S = c("vldH"),
            T = c("zy7P"),
            U = c("u4MG"),
            V = c("dQRk"),
            W = c("TUMj"),
            X = c("rxj0"),
            Y = c("zamV"),
            Z = c("s60H"),
            $ = c("Ul98"),
            _ = c("f2PP"),
            aa = c("c9lJ"),
            ab = c("j0nn"),
            ac = c("ahg9"),
            ad = c("j8Yf");
        let ae = (0, (c("lZYQ")).a)("grapheme");

        function af(a) {
            let b, c, f, g, h, i, j, k, l, m = (0, e.c)(18),
                {
                    fileName: n
                } = a;
            if (m[0] !== n) {
                let a = n.replace(/[\n\r\t]/gu, " "),
                    e = function(a) {
                        if (null == ae) return 0;
                        let b = a.replace(/\.[a-z0-9]+$/iu, ""),
                            c = Array.from(ae.segment(b)),
                            d = Math.max(c.findLastIndex(a => {
                                let {
                                    segment: b
                                } = a;
                                return /[ _-]/u.test(b)
                            }) + 1, Math.floor(c.length / 2), c.length - 8);
                        return c[d]?.index ?? b.length
                    }(a);
                g = "flex max-w-[32ch]", h = "auto", i = (0, d.jsx)("span", {
                    className: "min-w-0 truncate whitespace-pre",
                    children: a.slice(0, e)
                }), c = "max-w-full shrink-0 truncate whitespace-pre", f = "rtl", b = a.slice(e), m[0] = n, m[1] = b, m[2] = c, m[3] = f, m[4] = g, m[5] = h, m[6] = i
            } else b = m[1], c = m[2], f = m[3], g = m[4], h = m[5], i = m[6];
            return m[7] !== b ? (j = (0, d.jsx)("bdi", {
                children: b
            }), m[7] = b, m[8] = j) : j = m[8], m[9] !== c || m[10] !== f || m[11] !== j ? (k = (0, d.jsx)("span", {
                className: c,
                dir: f,
                children: j
            }), m[9] = c, m[10] = f, m[11] = j, m[12] = k) : k = m[12], m[13] !== g || m[14] !== h || m[15] !== i || m[16] !== k ? (l = (0, d.jsxs)("span", {
                className: g,
                dir: h,
                children: [i, k]
            }), m[13] = g, m[14] = h, m[15] = i, m[16] = k, m[17] = l) : l = m[17], l
        }
        var ag = c("t2JB"),
            ah = c("PO1G"),
            ai = c("DIH2");

        function aj(a) {
            let b, c, f, h, i, j, m, n, o = (0, e.c)(34),
                {
                    reference: p
                } = a,
                q = (0, k.y)(P.a),
                r = (0, W.e)(),
                s = "restricted" === (0, l.useContext)(J.a);
            o[0] !== p.name ? (b = (0, ai.b)(p.name), o[0] = p.name, o[1] = b) : b = o[1];
            let t = b,
                u = (0, ag.b)(p),
                v = (0, l.useRef)(null),
                x = r?.savedContentResponse,
                y = r?.shouldBlockExternalEgress === !0,
                z = null == x || null == u || y ? null : (0, g.k)(u);
            o[2] !== z || o[3] !== x || o[4] !== q ? (c = () => {
                (0, M.a)(q, v, x, z)
            }, o[2] = z, o[3] = x, o[4] = q, o[5] = c) : c = o[5];
            let A = (0, l.useEffectEvent)(c);
            o[6] !== A ? (f = () => {
                A()
            }, o[6] = A, o[7] = f) : f = o[7];
            let B = z?.id,
                C = z?.kind,
                D = x?.conversationId,
                E = x?.responseId,
                F = x?.savedContentBackend;
            if (o[8] !== B || o[9] !== C || o[10] !== D || o[11] !== E || o[12] !== F ? (h = [B, C, D, E, F], o[8] = B, o[9] = C, o[10] = D, o[11] = E, o[12] = F, o[13] = h) : h = o[13], (0, l.useEffect)(f, h), null == t || null == u) {
                let a;
                return o[14] !== p ? (a = (0, d.jsx)(ad.a, {
                    reference: p
                }), o[14] = p, o[15] = a) : a = o[15], a
            }
            o[16] !== z || o[17] !== u || o[18] !== y || o[19] !== t || o[20] !== s || o[21] !== x || o[22] !== q ? (i = y ? (0, d.jsx)(I.a, {
                ariaLabel: t,
                disabled: !0,
                icon: (0, d.jsx)(w.Kd, {}),
                isTerminalInline: !0,
                label: t,
                testId: "chatgpt-library-folder-citation",
                variant: "file",
                onClick: ak
            }) : (0, d.jsx)(I.a, {
                ariaLabel: t,
                href: u,
                icon: (0, d.jsx)(w.Kd, {}),
                isTerminalInline: !0,
                label: t,
                requiresConfirmation: s,
                testId: "chatgpt-library-folder-citation",
                variant: "file",
                onActivate: () => {
                    (0, M.a)(q, v, x, z, !0)
                }
            }), o[16] = z, o[17] = u, o[18] = y, o[19] = t, o[20] = s, o[21] = x, o[22] = q, o[23] = i) : i = o[23];
            let G = i;
            o[24] !== t || o[25] !== p ? (j = function(a, b) {
                let c = (0, ai.b)(a.matched_text),
                    d = (0, ai.b)(a.library_path);
                if (null == c || null == d) return null;
                let e = c.match(/^`+/)?.[0],
                    f = null != e && c.endsWith(e),
                    g = f ? c.slice(e.length, -e.length) : c,
                    h = d.split("/").filter(Boolean);
                if (h.length < 2 || h.at(-1) !== b) return null;
                let i = h.join("/");
                if (!new Set([`/${i}`, i, `/${i}/`, `${i}/`, `Library/${i}`, ...[" / ", " > ", " \u2192 ", " \u203A "].map(a => h.join(a))]).has(g)) return null;
                let j = g.lastIndexOf(b);
                return {
                    isInlineCode: f,
                    prefix: g.slice(0, j),
                    suffix: g.slice(j + b.length)
                }
            }(p, t), o[24] = t, o[25] = p, o[26] = j) : j = o[26];
            let H = j;
            if (null == H) return G;
            o[27] !== G || o[28] !== H.prefix || o[29] !== H.suffix ? (m = (0, d.jsxs)(d.Fragment, {
                children: [H.prefix, G, H.suffix]
            }), o[27] = G, o[28] = H.prefix, o[29] = H.suffix, o[30] = m) : m = o[30];
            let K = m;
            return o[31] !== K || o[32] !== H.isInlineCode ? (n = H.isInlineCode ? (0, d.jsx)("code", {
                children: K
            }) : K, o[31] = K, o[32] = H.isInlineCode, o[33] = n) : n = o[33], n
        }

        function ak() {}
        var al = c("Bbed"),
            am = c("ePaQ"),
            an = c("JAYD"),
            ao = c("Nfif");
        let ap = (0, al.a)(async () => (await Promise.all([c.e(418851), c.e(109308), c.e(399565), c.e(257798), c.e(447351), c.e(617936), c.e(807489), c.e(337882), c.e(955979), c.e(646436), c.e(7078), c.e(200429), c.e(698524), c.e(956483), c.e(87162), c.e(396705), c.e(155568), c.e(731863), c.e(767086), c.e(76629), c.e(906725)]).then(() => c("kcNG"))).PrivateSourceFollowUp);

        function aq(a) {
            let b, c, f, g, h, i, j, m = (0, e.c)(29),
                {
                    source: n
                } = a,
                o = (0, k.y)(P.a),
                p = (0, W.e)(),
                [q, r] = (0, l.useState)(""),
                [s, t] = (0, l.useState)(!1),
                u = (0, l.useContext)(J.a);
            m[0] !== u || m[1] !== o.value ? (b = null != (0, P.h)(o.value) && "restricted" !== u, m[0] = u, m[1] = o.value, m[2] = b) : b = m[2];
            let v = b,
                w = (0, k.x)(v ? an.a : null, n.connector_id),
                x = !v || !w;
            m[3] !== x || m[4] !== s || m[5] !== q || m[6] !== n || m[7] !== p ? (c = x || null == p || p.isReadOnly || p.shouldBlockExternalEgress || p.renderRestrictedWidgets || p.renderRestrictedModelResponses ? void 0 : (0, d.jsx)(ap, {
                source: n,
                question: q,
                onQuestionChange: r,
                turn: p,
                pending: s,
                onPendingChange: t
            }, n.id), m[3] = x, m[4] = s, m[5] = q, m[6] = n, m[7] = p, m[8] = c) : c = m[8];
            let y = n.snippet ?? void 0;
            m[9] !== n.name || m[10] !== y ? (f = {
                title: n.name,
                body: y
            }, m[9] = n.name, m[10] = y, m[11] = f) : f = m[11], m[12] !== n.name || m[13] !== f ? (g = {
                title: n.name,
                hoverCard: f
            }, m[12] = n.name, m[13] = f, m[14] = g) : g = m[14], m[15] !== n.connector_id ? (h = (0, d.jsx)(ao.a, {
                appId: n.connector_id
            }), m[15] = n.connector_id, m[16] = h) : h = m[16];
            let z = n.medical_file_reference?.source_label ?? n.name;
            return m[17] !== x || m[18] !== n.name || m[19] !== h || m[20] !== z ? (i = (0, d.jsx)(I.a, {
                ariaLabel: n.name,
                disabled: x,
                icon: h,
                label: z,
                variant: "file",
                testId: "chatgpt-private-source-citation",
                onClick: ar
            }), m[17] = x, m[18] = n.name, m[19] = h, m[20] = z, m[21] = i) : i = m[21], m[22] !== x || m[23] !== s || m[24] !== n.connector_id || m[25] !== c || m[26] !== g || m[27] !== i ? (j = (0, d.jsx)(am.a, {
                disabled: x,
                openOnClick: !0,
                closeOnTriggerClick: !1,
                keepOpen: s,
                followUp: c,
                metadata: g,
                sourceAppId: n.connector_id,
                children: i
            }), m[22] = x, m[23] = s, m[24] = n.connector_id, m[25] = c, m[26] = g, m[27] = i, m[28] = j) : j = m[28], j
        }

        function ar(a) {
            return a.currentTarget.focus()
        }
        var as = c("lAQI");
        let at = as.F({
                type: as.z("file"),
                id: as.L().min(1),
                name: as.L().min(1),
                connector_id: as.L().min(1),
                start_idx: as.E().optional(),
                cloud_doc_url: as.L().nullish(),
                extra: as.F({
                    cloud_doc_url: as.L().nullish()
                }).nullish(),
                snippet: as.L().nullish(),
                medical_file_reference: as.F({
                    source_label: as.L().min(1),
                    journal_name: as.L().nullish(),
                    authors_display: as.L().nullish(),
                    publication_year: as.L().nullish(),
                    source_url: as.L().nullish(),
                    journal_homepage_url: as.L().nullish(),
                    source_icon_url: as.L().nullish(),
                    doi: as.L().nullish()
                }),
                drug_file_reference: as.R().nullish()
            }).refine(a => !a.cloud_doc_url && !a.extra?.cloud_doc_url && !a.medical_file_reference?.journal_name && !a.medical_file_reference?.authors_display && !a.medical_file_reference?.publication_year && !a.medical_file_reference?.source_url && !a.medical_file_reference?.journal_homepage_url && !a.medical_file_reference?.source_icon_url && !a.medical_file_reference?.doi && null == a.drug_file_reference),
            au = (0, k.q)(P.a, (a, b) => {
                let {
                    scope: c
                } = b;
                return {
                    queryKey: ["add-to-space-source", a],
                    enabled: null != a,
                    staleTime: 6e4,
                    retry: !1,
                    queryFn: b => {
                        let {
                            signal: d
                        } = b;
                        return null == a ? null : (0, S.l)({
                            conversationId: c.get(V.j, a.conversationId) ?? a.conversationId,
                            gizmoId: c.get(V.T, a.conversationId),
                            signal: d,
                            target: a.target
                        })
                    }
                }
            }),
            av = (0, k.q)(P.a, (a, b) => {
                let {
                    conversationId: c,
                    messageId: d,
                    target: e
                } = a, {
                    scope: f
                } = b;
                return {
                    queryKey: ["latex-card-workspace-file", c, d, e],
                    staleTime: 0,
                    retry: !1,
                    queryFn: async () => {
                        if (null != e) {
                            let a = await (0, t.b)(f, c, e);
                            if (null != a && "tex" === (0, D.c)(a.path)) return {
                                file: a,
                                originalSource: !1
                            };
                            let b = await (0, t.a)(f, c, d, e);
                            return null == b ? null : {
                                file: b,
                                originalSource: !0
                            }
                        }
                        return null
                    }
                }
            });

        function aw(a) {
            let b, c, f, g = (0, e.c)(17);
            g[0] !== a.reference ? (b = at.safeParse(a.reference), g[0] = a.reference, g[1] = b) : b = g[1];
            let h = b;
            if (h.success) {
                let a;
                return g[2] !== h.data ? (a = (0, d.jsx)(aq, {
                    source: h.data
                }, h.data.id), g[2] = h.data, g[3] = a) : a = g[3], a
            }
            if ("library_folder" === a.reference.type || (0, ag.c)(a.reference)) {
                let b;
                return g[4] !== a.reference ? (b = (0, d.jsx)(aj, {
                    reference: a.reference
                }), g[4] = a.reference, g[5] = b) : b = g[5], b
            }
            if ("file_navlist" === a.reference.type) {
                let b;
                return g[6] !== a ? (b = (0, d.jsx)(aA, {
                    ...a
                }), g[6] = a, g[7] = b) : b = g[7], b
            }
            let i = "template" === a.presentation ? "auto" : a.presentation;
            g[8] !== a || g[9] !== i ? (c = (0, d.jsx)(ay, {
                ...a,
                presentation: i
            }), g[8] = a, g[9] = i, g[10] = c) : c = g[10];
            let j = c;
            if ("file" === a.reference.type && (null == a.presentation || "auto" === a.presentation) && null == (0, ai.b)(a.reference.sandbox_path) && !(0, ai.b)(a.reference.link_markdown)?.includes("sandbox:")) {
                let a;
                g[11] !== j ? (a = (0, d.jsx)(ax, {
                    children: j
                }), g[11] = j, g[12] = a) : a = g[12], j = a
            }
            let k = "template" === a.presentation;
            return g[13] !== j || g[14] !== a.reference || g[15] !== k ? (f = (0, d.jsx)(p.a, {
                reference: a.reference,
                fallback: j,
                isTemplate: k
            }), g[13] = j, g[14] = a.reference, g[15] = k, g[16] = f) : f = g[16], f
        }

        function ax(a) {
            let {
                children: b
            } = a, c = (0, W.e)(), d = (0, k.x)(V.T, c?.conversationId ?? null);
            return null == d || (0, U.a)(d) ? b : null
        }

        function ay(a) {
            var b, c, p, t;
            let U, ae, aj, ak, al, am, an, ao, ap, aq, ar, as = (0, e.c)(48),
                {
                    children: at,
                    contentReferenceIndex: aw,
                    fileNavigationIndex: ax,
                    presentation: ay,
                    reference: aA,
                    showSaveAs: aB
                } = a,
                aC = void 0 === ay ? "auto" : ay,
                aD = (0, k.y)(P.a),
                aE = (0, n.a)(),
                aF = (0, W.e)();
            as[0] !== aw || as[1] !== aF ? (U = (0, W.c)(aF, aw)?.messageId ?? aF?.messageId, as[0] = aw, as[1] = aF, as[2] = U) : U = as[2];
            let aG = U,
                aH = (0, l.useContext)(s.a),
                aI = "restricted" === (0, l.useContext)(J.a),
                [aJ, aK] = (0, l.useState)(),
                aL = (0, l.useRef)(null),
                aM = null != aJ,
                aN = aH?.accountId ?? null,
                aO = aH?.userId ?? null;
            as[3] !== aA.cloud_doc_url || as[4] !== aA.codex_file_citation_authoritative || as[5] !== aI || as[6] !== aF?.shouldBlockExternalEgress ? (ae = aF?.shouldBlockExternalEgress !== !1 || aI || !0 !== aA.codex_file_citation_authoritative ? null : (0, ai.b)(aA.cloud_doc_url), as[3] = aA.cloud_doc_url, as[4] = aA.codex_file_citation_authoritative, as[5] = aI, as[6] = aF?.shouldBlockExternalEgress, as[7] = ae) : ae = as[7], as[8] !== aN || as[9] !== aO || as[10] !== ae ? (aj = {
                accountId: aN,
                userId: aO,
                url: ae
            }, as[8] = aN, as[9] = aO, as[10] = ae, as[11] = aj) : aj = as[11];
            let {
                data: aP
            } = (0, k.x)(T.a, aj), aQ = aP ?? (0, ag.a)(aA), aR = "library_folder" === aA.source_type, aS = (0, S.c)(aA, {
                fileName: aQ ?? void 0,
                messageId: aG
            }), aT = aF?.conversationId, aU = (0, aa.a)(aD.value.pathname)?.params.sharedConversationId, aV = null == aT ? null : aD.get(V.ab, aT);
            null != aU && aU === aT && (aV = aU);
            let aW = aD.get(ab.f, aH)?.id,
                aX = (0, S.f)(aA),
                aY = null != aS && aF?.shouldBlockExternalEgress === !0,
                aZ = null != aS && null != aQ && !aY && (0, G.a)({
                    fileName: "mounted-library" === aS.type ? aS.sourceFileName ?? aQ : aQ,
                    mimeType: "mounted-library" === aS.type ? aS.mimeType ?? aX : aX,
                    mountedLibraryFileId: "mounted-library" === aS.type ? aS.mountedLibraryFileId : void 0
                }),
                a$ = null == aQ || aS?.type === "mounted-library" ? void 0 : (0, Z.a)(aQ),
                a_ = null == aQ ? void 0 : (0, D.c)(aQ)?.toUpperCase(),
                a0 = (0, k.z)(!1),
                a1 = (0, k.z)(!!a0 && F.b),
                {
                    data: a2
                } = (0, k.x)(au, null),
                a3 = null != a$ || aS?.type === "mounted-library" || null != aQ && (0, R.a)(aQ, aX),
                a4 = null != aS && (!aZ && "mounted-library" === aS.type && null == aV && null == aW || (0, _.canOpenChatGptFilePreview)({
                    browserPreview: a3
                })),
                a5 = !aY && (aZ || a4),
                a6 = O.b?.latex != null && "artifact-row" === aC && null != aQ && "tex" === (0, D.c)(aQ) && a5 && aF?.isReadOnly !== !0 && null == aV && null == aW,
                {
                    data: a7
                } = (0, k.x)(av, {
                    conversationId: aT,
                    messageId: aF?.messageId,
                    target: aS
                }, {
                    enabled: a6
                }),
                a8 = a6 && null != a7,
                a9 = (void 0 === aB || aB) && aZ && (0, _.canSaveChatGptFile)(),
                ba = (0, ac.a)(aA),
                bb = {
                    fileName: aQ ?? void 0,
                    mimeType: (0, S.d)(aA) ?? (aS?.type === "mounted-library" ? aS.mimeType ?? void 0 : void 0),
                    mountedLibraryFileId: aS?.type === "mounted-library" ? aS.mountedLibraryFileId : void 0,
                    sourceMimeType: (0, S.e)(aA),
                    sourceUrl: ba ?? void 0
                },
                bc = "library_folder" === aA.source_type ? (0, ag.b)(aA) : ba,
                bd = null != bc && aF?.shouldBlockExternalEgress === !0,
                be = null == aS || null == aQ ? null : (0, $.a)(aS, aQ, aX),
                bf = null == be ? null : (0, H.d)(be)?.sourceUrl,
                bg = aY || bd ? null : bf ?? (aZ || bd ? null : bc),
                bh = aF?.savedContentResponse,
                bi = null;
            null != bh && null != aQ && (a5 || null != bg) && aS?.type !== "mounted-library" && ("library_folder" === aA.source_type && null != bg ? bi = (0, g.k)(bg) : null != aS && "libraryFileId" in aS && (bi = (0, g.j)(aS.libraryFileId)));
            let bj = (0, l.useEffectEvent)(() => {
                (0, M.a)(aD, aL, bh, bi)
            });
            as[12] !== bj ? (ak = () => {
                bj()
            }, as[12] = bj, as[13] = ak) : ak = as[13];
            let bk = bi?.id,
                bl = bi?.kind,
                bm = bh?.conversationId,
                bn = bh?.responseId,
                bo = bh?.savedContentBackend;
            if (as[14] !== bl || as[15] !== bm || as[16] !== bn || as[17] !== bo || as[18] !== bk ? (al = [bk, bl, bm, bn, bo], as[14] = bl, as[15] = bm, as[16] = bn, as[17] = bo, as[18] = bk, as[19] = al) : al = as[19], (0, l.useEffect)(ak, al), null == aQ) {
                let a;
                return as[20] !== aA ? (a = (0, d.jsx)(ad.a, {
                    reference: aA
                }), as[20] = aA, as[21] = a) : a = as[21], a
            }
            let bp = () => {
                    (0, M.a)(aD, aL, bh, bi, !0)
                },
                bq = (a, b, c) => {
                    if (aM || null == aS) return;
                    "opening" === a && bp();
                    let e = (0, q.a)(aQ);
                    if ("saving" === a && null != aT && null == aV && null == aW && ("pptx" === e || "xlsx" === e || "csv" === e || "tsv" === e)) {
                        let a = (0, r.b)({
                            artifactType: "pptx" === e ? "slides" : "spreadsheet",
                            importKind: e,
                            threadId: aT,
                            originatingTurn: aF?.turnId == null ? void 0 : {
                                turnId: aF.turnId,
                                inputMessageId: null,
                                messageId: aG ?? null
                            }
                        }, "download-url" === aS.type ? void 0 : {
                            conversationId: aT,
                            byteSource: "chatgpt",
                            target: aS
                        });
                        null != a && (0, r.c)(aD, {
                            ...a,
                            surface: "output-card"
                        }, "download", {
                            format: e
                        })
                    }
                    "saving" === a && null != aT && null != e && (0, Y.b)(aD, {
                        action: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_DOWNLOAD",
                        importKind: e,
                        isEditing: !1,
                        source: {
                            conversationId: aT,
                            byteSource: "chatgpt",
                            sharedConversationId: aV,
                            artifactInteractionExcluded: null != aW,
                            target: aS
                        },
                        originatingTurn: aF?.turnId == null ? void 0 : {
                            turnId: aF.turnId,
                            inputMessageId: null,
                            messageId: aG ?? null
                        }
                    }), aK(a);
                    let f = !0,
                        g = () => {
                            f && (f = !1, aK(void 0))
                        },
                        h = {
                            conversationId: aD.get(V.j, aT ?? null) ?? aT,
                            fileName: aQ,
                            gizmoId: null == aT ? null : aD.get(V.T, aT),
                            sharedConversationId: aV,
                            mimeType: aX,
                            postId: aW,
                            target: aS
                        };
                    "adding-to-space" === a ? g() : ("saving" === a ? (0, _.saveChatGptFile)(aD, h) : (0, _.openChatGptFile)(aD, {
                        ...h,
                        messageId: (0, W.c)(aF, aw)?.messageId,
                        connectedFileIntent: "open",
                        interaction: b,
                        isAccessBlocked: a => (0, X.j)(a, aT),
                        browserPreview: a3,
                        conversationViewerUrl: a$,
                        onClose: null == c ? void 0 : () => {
                            g(), c()
                        },
                        downloadFallback: aZ && !a4,
                        tabKey: `${aF?.messageId??"message"}:${String(aw)}:${aQ}${null==ax?"":`:${String(ax)}`}`
                    })).catch(b => {
                        "opening" === a && f && null != c && ((0, m.flushSync)(g), c()), Q.a.warning("ChatGPT content reference file action failed", {
                            safe: {},
                            sensitive: {
                                error: b
                            }
                        }), aD.get(C.f).danger("opening" === a && (a4 || null != be) ? (0, d.jsx)(o.a, {
                            id: "file-tile.open-failed",
                            defaultMessage: "Failed to open {fileName}",
                            values: {
                                fileName: aQ
                            }
                        }) : (0, d.jsx)(o.a, {
                            id: "file-tile.download-failed-with-name",
                            defaultMessage: "Failed to download {fileName}. Please try again later.",
                            values: {
                                fileName: aQ
                            }
                        }), {
                            errorAnalytics: {
                                toastId: "saving" === a ? "file_download_failed" : "unknown"
                            }
                        })
                    }).finally(g)
                },
                br = a => {
                    a5 && (a.preventDefault(), bq("opening", a))
                };
            if ("artifact-row" === aC && aZ) {
                let a;
                as[22] !== aE ? (a = aE.formatMessage({
                    id: "chatgpt.artifacts.resource_row.download_file.label",
                    defaultMessage: "Download file"
                }), as[22] = aE, as[23] = a) : a = as[23], am = a
            } else a9 && (am = aE.formatMessage({
                id: "chatgpt.contentReferences.file.saveAs.ariaLabel",
                defaultMessage: "Save {fileName} as\u2026"
            }, {
                fileName: aQ
            }));
            let bs = null;
            if (null != am && (bs = "artifact-row" === aC ? (0, d.jsx)(A, {
                    label: am,
                    disabled: aM,
                    loading: "saving" === aJ,
                    onClick: a => {
                        a.stopPropagation(), bq("saving")
                    }
                }) : (0, d.jsx)(h.a, {
                    content: am,
                    children: (0, d.jsx)(v.a, {
                        "aria-label": am,
                        color: "ghost",
                        disabled: aM,
                        loading: "saving" === aJ,
                        radius: "default",
                        size: "toolbar",
                        uniform: !0,
                        onClick: a => {
                            a.stopPropagation(), bq("saving")
                        },
                        children: "saving" !== aJ && (0, d.jsx)(y.a, {
                            "aria-hidden": !0,
                            className: "icon-sm"
                        })
                    })
                })), a5 && null != be ? an = aM ? aE.formatMessage({
                    id: "chatgpt.contentReferences.file.openingConnectedFile.ariaLabel",
                    defaultMessage: "Opening {fileName}"
                }, {
                    fileName: aQ
                }) : aE.formatMessage({
                    id: "chatgpt.contentReferences.file.openConnectedFile.ariaLabel",
                    defaultMessage: "Open {fileName}"
                }, {
                    fileName: aQ
                }) : a5 ? an = a4 && aM ? aE.formatMessage({
                    id: "chatgpt.contentReferences.file.openingPreview.ariaLabel",
                    defaultMessage: "Opening preview of {fileName}"
                }, {
                    fileName: aQ
                }) : a4 ? aE.formatMessage({
                    id: "chatgpt.contentReferences.file.openPreview.ariaLabel",
                    defaultMessage: "Open preview of {fileName}"
                }, {
                    fileName: aQ
                }) : aM ? aE.formatMessage({
                    id: "chatgpt.contentReferences.file.downloading.ariaLabel",
                    defaultMessage: "Downloading {fileName}"
                }, {
                    fileName: aQ
                }) : aE.formatMessage({
                    id: "chatgpt.contentReferences.file.download.ariaLabel",
                    defaultMessage: "Download {fileName}"
                }, {
                    fileName: aQ
                }) : aY && (an = a4 ? aE.formatMessage({
                    id: "chatgpt.contentReferences.file.previewBlocked.ariaLabel",
                    defaultMessage: "Preview of {fileName} unavailable in lockdown mode"
                }, {
                    fileName: aQ
                }) : aE.formatMessage({
                    id: "chatgpt.contentReferences.file.downloadBlocked.ariaLabel",
                    defaultMessage: "Download {fileName} unavailable in lockdown mode"
                }, {
                    fileName: aQ
                })), "artifact-row" !== aC && "file-tile" !== aC) {
                let a = !0 !== aA.codex_file_citation_authoritative && "my_files" === (b = aA).source && null != (0, ai.b)(b.library_file_id) && !az(b),
                    e = !0 !== aA.codex_file_citation_authoritative && null == at && !a && (az(aA) || null != be || aF?.conversationOrigin === "tpp" && null != (0, ai.b)(aA.library_file_id)),
                    g = (0, d.jsx)("span", {
                        className: "shrink-0",
                        style: f.g,
                        children: (0, d.jsx)(E.a, {
                            ...bb,
                            "aria-hidden": !0,
                            size: 16,
                            style: f.h
                        })
                    });
                if (e) {
                    let a = function(a) {
                            try {
                                return decodeURIComponent(a)
                            } catch {
                                return a
                            }
                        }(aQ),
                        b = a => {
                            if (!a5) return;
                            a.preventDefault();
                            let b = a.currentTarget;
                            bq(aZ && (0, K.a)(a) ? "saving" : "opening", a, () => {
                                requestAnimationFrame(() => {
                                    b.isConnected && document.activeElement === document.body && b.focus({
                                        preventScroll: !0
                                    })
                                })
                            })
                        },
                        c = null != bg ? {
                            href: bg,
                            onActivate: bp,
                            requiresConfirmation: aI,
                            showHoverActions: null != bf,
                            tooltipContent: aQ,
                            onUnmodifiedClick: b
                        } : {
                            disabled: aM || !a5,
                            onClick: b
                        },
                        e = (0, d.jsx)("span", {
                            className: "inline-flex max-w-full",
                            children: (0, d.jsx)(I.a, {
                                ...c,
                                ref: b => {
                                    if (null != b) return (0, u.c)(b, {
                                        text: [aQ, a, bg].join(" "),
                                        highlight: (0, i.e)() ? "block" : "auto"
                                    })
                                },
                                ariaLabel: an ?? aQ,
                                icon: g,
                                isTerminalInline: !0,
                                label: (0, d.jsx)(af, {
                                    fileName: a
                                }),
                                testId: "chatgpt-library-file-citation",
                                variant: "file"
                            })
                        });
                    return null != bg ? e : (0, d.jsx)(h.a, {
                        content: aQ,
                        children: e
                    })
                }
                if (!0 === aA.codex_file_citation_authoritative || null != at || a || aF?.conversationOrigin === "tpp") {
                    let b, e = (0, ai.d)(aA.codex_file_citation_attributes),
                        h = a ? (c = aA, p = aQ, (0, f.b)({
                            fileName: p,
                            matchedText: (0, ai.b)(c.matched_text) ?? void 0
                        })) : (0, ai.b)(e?.label) ?? (0, ai.b)(e?.title) ?? aQ,
                        i = null != bg ? (0, d.jsxs)(ah.a, {
                            className: "inline cursor-interaction px-1 text-start align-baseline text-inherit underline decoration-text-tertiary decoration-dotted decoration-[1px] underline-offset-[2px] hover:text-(color:--link-primary-text-color-hover) hover:decoration-inherit",
                            href: bg,
                            onActivate: bp,
                            "aria-busy": aM,
                            "aria-label": an ?? aQ,
                            tooltipContent: aQ,
                            showHoverActions: null != bf,
                            onUnmodifiedClick: br,
                            children: [g, at ?? h]
                        }) : (0, d.jsxs)(L.c, {
                            className: "inline cursor-interaction px-1 text-start align-baseline text-inherit underline decoration-text-tertiary decoration-dotted decoration-[1px] underline-offset-[2px] hover:text-(color:--link-primary-text-color-hover) hover:decoration-inherit",
                            reference: {
                                path: aQ
                            },
                            ariaBusy: aM,
                            ariaLabel: an ?? aQ,
                            cwd: null,
                            disabled: aM || !a5,
                            enableWorkspaceFileActions: !1,
                            hostId: aF?.hostId,
                            tooltipText: aQ,
                            onOpen: (a, b) => {
                                a5 && (b.preventDefault(), bq(aZ && (0, K.a)(b) ? "saving" : "opening", b))
                            },
                            children: [g, at ?? h]
                        });
                    return as[24] !== i ? (b = (0, d.jsx)("span", {
                        className: "inline-flex items-center gap-1",
                        children: i
                    }), as[24] = i, as[25] = b) : b = as[25], b
                }
            }
            let bt = (0, f.e)({
                    fileName: aQ,
                    mimeType: (t = aA, (0, ai.b)(t.source_mime_type) ?? (0, ai.b)(t.mounted_library_mime_type) ?? (0, ai.b)(t.mime_type) ?? void 0),
                    sourceUrl: ba ?? void 0
                }),
                bu = (0, j.a)("absolute inset-0 rounded-[inherit] focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset", "artifact-row" === aC ? "focus-visible:ring-1" : "focus-visible:ring-2"),
                bv = null;
            if (null != bg ? bv = (0, d.jsx)(ah.a, {
                    "data-testid": aR ? "chatgpt-library-folder-navigation" : void 0,
                    className: bu,
                    href: bg,
                    onActivate: bp,
                    "aria-busy": aM,
                    tooltipContent: aQ,
                    showHoverActions: null != bf,
                    onUnmodifiedClick: br,
                    children: (0, d.jsx)("span", {
                        className: "sr-only",
                        children: aQ
                    })
                }) : a5 ? bv = (0, d.jsx)("button", {
                    "aria-busy": aM,
                    "aria-label": an,
                    className: (0, j.a)(bu, "cursor-interaction bg-transparent disabled:cursor-wait", "artifact-row" === aC ? "hover:bg-text/5" : "hover:bg-background-secondary-ghost-hover/30"),
                    disabled: aM,
                    onClick: a => bq(aZ && (0, K.a)(a) ? "saving" : "opening", a),
                    type: "button"
                }) : (aY || bd) && (bv = (0, d.jsx)("button", {
                    "aria-disabled": !0,
                    "aria-label": an ?? aQ,
                    className: "absolute inset-0 bg-transparent",
                    disabled: !0,
                    type: "button"
                })), aM) {
                let a;
                as[26] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, d.jsx)(B.a, {
                    className: "icon-xs shrink-0 text-text/70",
                    "aria-hidden": !0
                }), as[26] = a) : a = as[26], ao = a
            } else if (null != bs && "artifact-row" === aC) ao = bs;
            else if (null != bs) {
                let a, b = "pointer-events-auto";
                "file-tile" === aC && (b = "pointer-events-none absolute end-1.5 top-1.5 z-20 opacity-0 group-focus-within/resource-row:pointer-events-auto group-focus-within/resource-row:opacity-100 group-hover/resource-row:pointer-events-auto group-hover/resource-row:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100"), as[27] !== bs || as[28] !== b ? (a = (0, d.jsx)("span", {
                    className: b,
                    children: bs
                }), as[27] = bs, as[28] = b, as[29] = a) : a = as[29], ao = a
            }
            if (a1 && null != a2) {
                let a;
                as[30] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, d.jsx)(o.a, {
                    id: "chatgpt.contentReferences.file.addToSpace",
                    defaultMessage: "Add to Space"
                }), as[30] = a) : a = as[30], ao = (0, d.jsxs)("span", {
                    className: "pointer-events-auto flex items-center gap-1",
                    children: [(0, d.jsx)(v.a, {
                        type: "button",
                        size: "toolbar",
                        color: "ghost",
                        disabled: aM,
                        loading: "adding-to-space" === aJ,
                        onClick: a => {
                            a.stopPropagation(), bq("adding-to-space")
                        },
                        children: a
                    }), ao]
                })
            }
            if (a8) {
                let a, b;
                as[31] !== a7?.originalSource ? (a = a7?.originalSource ? (0, d.jsx)(o.a, {
                    id: "chatgpt.artifacts.resource_row.open_original_source.description",
                    defaultMessage: "Edits are saved to the original workspace file, not this Library copy"
                }) : void 0, as[31] = a7?.originalSource, as[32] = a) : a = as[32], as[33] !== a7?.originalSource ? (b = a7?.originalSource ? (0, d.jsx)(o.a, {
                    id: "chatgpt.artifacts.resource_row.open_original_source",
                    defaultMessage: "Open original source"
                }) : (0, d.jsx)(o.a, {
                    id: "chatgpt.artifacts.resource_row.open_latex_editor",
                    defaultMessage: "Open LaTeX editor"
                }), as[33] = a7?.originalSource, as[34] = b) : b = as[34], ao = (0, d.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [(0, d.jsx)(h.a, {
                        content: a,
                        children: (0, d.jsx)(v.a, {
                            className: "pointer-events-auto",
                            color: "primary",
                            disabled: aM,
                            size: "toolbar",
                            onClick: () => {
                                a7?.originalSource ? (0, N.openFileSidePanelTab)(aD, a7.file.path, {
                                    hostId: a7.file.hostId
                                }) : bq("opening")
                            },
                            children: b
                        })
                    }), ao]
                })
            }
            let bw = a_,
                bx = "default";
            "artifact-row" === aC ? (bw = a8 && !a7?.originalSource ? (0, d.jsx)(o.a, {
                id: "chatgpt.artifacts.resource_row.latex_file_type",
                defaultMessage: "LaTeX document \xb7 Editable source"
            }) : (0, d.jsx)(z, {
                children: (0, d.jsx)(o.a, {
                    ...(0, f.c)(bt.category, bt.iconKey)
                })
            }), bx = a8 ? "default" : "artifact-list") : "file-tile" === aC && (bw = aR ? (0, d.jsx)(o.a, {
                id: "chatgpt.file_navigation.folder.label",
                defaultMessage: "Folder"
            }) : function(a) {
                let b = a.source_type ?? a.source;
                if ("my_files" !== b && "google_drive" !== b) return null;
                let c = (0, ai.b)(a.description) ?? (0, ai.b)(a.snippet);
                return c?.startsWith("/") === !0 ? c : null
            }(aA) ?? (0, d.jsx)(o.a, {
                ...(0, f.c)(bt.category, bt.iconKey)
            }), bx = "file-tile");
            let by = "file-tile" === aC ? (0, d.jsx)("span", {
                className: "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl",
                children: aR ? (0, d.jsx)(w.Ld, {
                    "aria-hidden": !0
                }) : (0, d.jsx)(E.a, {
                    ...bb,
                    "aria-hidden": !0,
                    size: 24
                })
            }) : (0, d.jsx)(E.a, {
                ...bb,
                "aria-hidden": !0,
                className: "shrink-0",
                size: 24
            });
            as[35] !== aQ || as[36] !== bx || as[37] !== bw || as[38] !== by || as[39] !== ao ? (ap = (0, d.jsx)(x.h, {
                className: "pointer-events-none relative z-10",
                icon: by,
                subtitle: bw,
                title: aQ,
                titleTooltip: aQ,
                trailing: ao,
                variant: bx
            }), as[35] = aQ, as[36] = bx, as[37] = bw, as[38] = by, as[39] = ao, as[40] = ap) : ap = as[40], as[41] !== bv || as[42] !== ap ? (aq = (0, d.jsxs)("span", {
                className: "group/resource-row relative only:rounded-[inherit]",
                children: [bv, ap]
            }), as[41] = bv, as[42] = ap, as[43] = aq) : aq = as[43];
            let bz = aq;
            if ("artifact-row" === aC) return bz;
            if ("file-tile" === aC) {
                let a;
                return as[44] !== bz ? (a = (0, d.jsx)(x.a, {
                    as: "span",
                    variant: "file-tile",
                    children: bz
                }), as[44] = bz, as[45] = a) : a = as[45], a
            }
            return as[46] !== bz ? (ar = (0, d.jsx)(x.a, {
                as: "span",
                className: "mt-3",
                children: bz
            }), as[46] = bz, as[47] = ar) : ar = as[47], ar
        }

        function az(a) {
            if ("file_citation" === (0, ai.b)((0, ai.d)(a.fff_metadata)?.file_reference_type)) return !0;
            let b = (0, ai.b)(a.matched_text)?.trim().toLowerCase();
            return b?.startsWith("\uE200filecite") === !0 || b?.startsWith("[citefilecite") === !0
        }

        function aA(a) {
            let b, c, f, g, h, i = (0, e.c)(15),
                {
                    contentReferenceIndex: j,
                    reference: k
                } = a;
            if (i[0] !== k.items ? (b = Array.isArray(k.items) ? k.items : [], i[0] = k.items, i[1] = b) : b = i[1], i[2] !== j || i[3] !== k || i[4] !== b) {
                g = Symbol.for("react.early_return_sentinel");
                a: {
                    let a, e = b.flatMap(aB);
                    if (0 === e.length) {
                        let a;
                        i[8] !== k ? (a = (0, d.jsx)(ad.c, {
                            reference: k
                        }), i[8] = k, i[9] = a) : a = i[9], g = a;
                        break a
                    }
                    c = "not-prose m-0 mt-6 flex list-none flex-wrap gap-2 p-0",
                    i[10] !== j ? (a = (a, b) => (0, d.jsx)("li", {
                        className: "m-0 p-0",
                        children: (0, d.jsx)(aw, {
                            contentReferenceIndex: j,
                            fileNavigationIndex: b,
                            presentation: "file-tile",
                            reference: a
                        })
                    }, `${a.name}:${String(b)}`), i[10] = j, i[11] = a) : a = i[11],
                    f = e.map(a)
                }
                i[2] = j, i[3] = k, i[4] = b, i[5] = c, i[6] = f, i[7] = g
            } else c = i[5], f = i[6], g = i[7];
            return g !== Symbol.for("react.early_return_sentinel") ? g : (i[12] !== c || i[13] !== f ? (h = (0, d.jsx)("ul", {
                className: c,
                children: f
            }), i[12] = c, i[13] = f, i[14] = h) : h = i[14], h)
        }

        function aB(a) {
            let b = (0, ai.d)(a),
                c = null == b ? null : (0, ag.a)(b);
            return null == b || null == c ? [] : [{
                ...b,
                name: c,
                type: "file"
            }]
        }
    }),
    PO1G: (function(a, b, c) {
        var d = c("ABep"),
            e = c("QosV"),
            f = c("on57"),
            g = c("KDax");
        c.d(b, {}, {
            a: function(a) {
                let b, c, h, i, j = (0, e.c)(8);
                return j[0] !== a ? ({
                    className: b,
                    ...c
                } = a, j[0] = a, j[1] = b, j[2] = c) : (b = j[1], c = j[2]), j[3] !== b ? (h = (0, f.b)("cursor-interaction", b), j[3] = b, j[4] = h) : h = j[4], j[5] !== c || j[6] !== h ? (i = (0, d.jsx)(g.a, {
                    ...c,
                    className: h,
                    initiator: "markdown_link_click"
                }), j[5] = c, j[6] = h, j[7] = i) : i = j[7], i
            }
        })
    }),
    zamV: (function(a, b, c) {
        var d = c("tFxw"),
            e = c("MVHH"),
            f = c("yGJW"),
            g = c("dQRk"),
            h = c("jAnS");
        let i = {
            "autofit-column": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_AUTOFIT_COLUMN",
            "autofit-row": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_AUTOFIT_ROW",
            "click-formula-bar": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_CLICK_FORMULA_BAR",
            copy: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_COPY",
            cut: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_CUT",
            "delete-selection": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_DELETE_SELECTION",
            "double-click-content": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_DOUBLE_CLICK_CONTENT",
            "fit-to-viewport": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_FIT_TO_VIEWPORT",
            paste: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_PASTE",
            "paste-without-formatting": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_PASTE_WITHOUT_FORMATTING",
            redo: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_REDO",
            "resize-column": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_RESIZE_COLUMN",
            "resize-row": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_RESIZE_ROW",
            save: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_SAVE",
            search: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_SEARCH",
            "select-all": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_SELECT_ALL",
            undo: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_UNDO",
            "zoom-in": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_ZOOM_IN",
            "zoom-out": "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_ZOOM_OUT"
        };

        function j(a, b) {
            let c, {
                action: i,
                importKind: j,
                source: l,
                isEditing: m,
                originatingTurn: n
            } = b;
            if (null == l || m) return;
            let {
                conversationId: o,
                target: p
            } = l;
            if ("chatgpt-thread" !== a.value.routeKind || a.value.conversationId !== o || null != l.sharedConversationId || !0 === l.artifactInteractionExcluded || null != a.get(g.bb, o)) return;
            if ("pptx" === j) c = "CHATGPT_WEB_ARTIFACT_KIND_PRESENTATION";
            else {
                if ("xlsx" !== j && "csv" !== j && "tsv" !== j) return;
                c = "CHATGPT_WEB_ARTIFACT_KIND_SPREADSHEET"
            }
            let q = a.get(g.y, o),
                r = "tpp" === q || "flora" === q;
            if (!r || "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_OPEN_PREVIEW" !== i) try {
                let b = "fileId" in p ? p.fileId : void 0,
                    g = "libraryFileId" in p ? p.libraryFileId : void 0,
                    j = (0, d.a)("mounted-library" === p.type ? p.mountedLibraryFileId : void 0, g, b),
                    l = null != j && (null != (0, d.d)(j) || (0, d.j)(j)) ? j : void 0;
                (0, f.a)(a, e.k, {
                    action: i,
                    artifactKind: c,
                    conversationId: o,
                    fileId: k(b),
                    libraryFileId: k(g),
                    mountedLibraryFileId: l,
                    messageId: n?.messageId ?? ("sandbox" === p.type ? p.messageId : void 0),
                    inputMessageId: n?.inputMessageId ?? void 0,
                    turnExchangeId: n?.turnId,
                    interactionMode: "CHATGPT_WEB_ARTIFACT_INTERACTION_MODE_VIEW_ONLY",
                    isTemporaryChat: (0, h.i)(a.value.search ?? ""),
                    productExperience: r ? "CHATGPT_WEB_ARTIFACT_INTERACTION_PRODUCT_EXPERIENCE_WORK" : "CHATGPT_WEB_ARTIFACT_INTERACTION_PRODUCT_EXPERIENCE_CHAT"
                })
            } catch {}
        }

        function k(a) {
            return a?.replace(/^(?:file-library:)+/u, "").startsWith("external-") ? void 0 : a || void 0
        }
        c.d(b, {}, {
            a: function(a, b) {
                return {
                    onPreviewOpened: () => j(a, {
                        ...b,
                        action: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_OPEN_PREVIEW"
                    }),
                    onDownload: () => j(a, {
                        ...b,
                        action: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_DOWNLOAD"
                    }),
                    onClose: () => j(a, {
                        ...b,
                        action: "CHATGPT_WEB_ARTIFACT_INTERACTION_ACTION_CLOSE_PREVIEW"
                    }),
                    onInteractionAttempt: c => {
                        j(a, {
                            ...b,
                            action: i[c]
                        })
                    }
                }
            },
            b: j
        })
    }),
    SQeA: (function(a, b, c) {
        var d = c("CWHL"),
            e = c("lAQI"),
            f = c("w5lF"),
            g = c("GDNt"),
            h = c("Kwur");
        c.d(b, {}, {
            a: async function(a, b) {
                try {
                    let c = await h.Request.safeGet("/share/post/resolve/{post_id}", {
                        parameters: {
                            path: {
                                post_id: encodeURIComponent(a)
                            }
                        },
                        signal: b
                    });
                    return {
                        status: "ready",
                        post: c.post,
                        receiverAction: (0, d.a)(c, {
                            defaultEyebrowAutoSend: !0
                        })
                    }
                } catch (c) {
                    if (b?.throwIfAborted(), !(c instanceof g.a)) throw c;
                    let a = c.diagnosticError;
                    if (a instanceof f.c) {
                        let b = e.F({
                            message: e.L().optional(),
                            reason: e.L().optional(),
                            code: e.L().optional()
                        }).safeParse(a.detail).data;
                        if ("no_permission" === a.jsonError || 403 === c.status && b?.message === "no_permission") return {
                            status: "unavailable",
                            reason: "workspace"
                        };
                        if (b?.reason === "deleted" || b?.code === "shared_post_deleted") return {
                            status: "unavailable",
                            reason: "deleted"
                        }
                    }
                    if (c.status >= 500) throw c;
                    return {
                        status: "unavailable",
                        reason: "not_found"
                    }
                }
            }
        })
    }),
    GigQ: (function(a, b, c) {
        c.d(b, {}, {
            a: function(a, b) {
                let c, d = a.attachments[0];
                if (d?.kind === "media_generation") {
                    if (1 !== a.attachments.length || d.output_blocked || null == d.asset_pointer || null == d.messages) return null;
                    let b = d.asset_pointer.split("?")[0],
                        e = d.messages;
                    if (!e.some((a, c) => "assistant" === a.author.role && "string" == typeof a.recipient && e.slice(c + 1).some(c => "tool" === c.author.role && c.author.name === a.recipient && "multimodal_text" === c.content.content_type && c.content.parts.some(a => "string" != typeof a && "content_type" in a && "image_asset_pointer" === a.content_type && a.asset_pointer.split("?")[0] === b)))) return null;
                    c = e
                } else {
                    if (!(a.attachments.length > 0 && a.attachments.every(a => ("message_slice" === a.kind || "deep_research" === a.kind) && a.messages.length > 0))) return null;
                    c = a.attachments.flatMap(a => "message_slice" === a.kind || "deep_research" === a.kind ? a.messages : [])
                }
                let e = {
                        id: "y-root",
                        message: null,
                        parent: null,
                        children: []
                    },
                    f = [e],
                    g = new Set([e.id]);
                for (let a of c) {
                    if (!a.id || g.has(a.id)) return null;
                    g.add(a.id), e.children = [a.id];
                    let b = {
                        id: a.id,
                        message: a,
                        parent: e.id,
                        children: []
                    };
                    f.push(b), e = b
                }
                return {
                    conversation_id: b,
                    current_node: e.id,
                    mapping: Object.fromEntries(f.map(a => [a.id, a])),
                    linear_conversation: f,
                    title: null,
                    moderation_results: [],
                    moderation_state: {},
                    has_user_editable_context: !1,
                    is_public: !1,
                    is_indexable: !1,
                    continue_conversation_url: ""
                }
            }
        })
    }),
    uQqo: (function(a, b, c) {
        var d = c("ccwJ"),
            e = c("XPCU");
        c.d(b, {}, {
            a: function(a, b) {
                let c = new Set(a.attachments.flatMap(a => "message_slice" === a.kind || "deep_research" === a.kind ? a.messages.flatMap(a => (0, d.c)(a).map(a => a.src)) : [])),
                    f = a.attachments.flatMap(a => "media_generation" !== a.kind || "image_gen" !== a.generation_type || a.output_blocked ? [] : [a]);
                return b.flatMap(a => {
                    if (null != a.src && c.has(a.src)) return [a];
                    let b = f.find(b => b.id === a.id) ?? f.find(b => null != b.asset_pointer && b.asset_pointer.split("?")[0] === a.src?.split("?")[0]);
                    if (null == b) return [];
                    let d = (0, e.a)(b.url);
                    return null == d ? [] : [{
                        ...a,
                        src: d,
                        previewSrc: d,
                        height: a.height ?? b.height,
                        width: a.width ?? b.width
                    }]
                })
            },
            b: function(a) {
                return a.attachments.flatMap(a => {
                    if ("media_generation" !== a.kind || "image_gen" !== a.generation_type || a.output_blocked) return [];
                    let b = a.asset_pointer ?? `${a.id.startsWith("file_")?"sediment":"file-service"}://${a.id}`,
                        c = (a.messages ?? []).flatMap(d.c).find(a => a.src.split("?")[0] === b.split("?")[0]);
                    return [{
                        type: "generated-image",
                        isAnimated: c?.isAnimated,
                        spritesheet: c?.spritesheet,
                        id: a.id,
                        chatGptGenerationId: a.generation_id,
                        chatGptImageMetadata: c?.chatGptImageMetadata,
                        chatGptMessageId: a.message_id ?? void 0,
                        src: b,
                        width: a.width,
                        height: a.height,
                        status: "completed"
                    }]
                })
            },
            c: function(a) {
                return a.attachments.flatMap(b => {
                    if ("error" !== b.kind || "image_share" !== b.underlying_kind) return [];
                    let c = a.web_image_attachments?.find(a => a.id === b.id);
                    return null == c ? [] : [c]
                })
            }
        })
    }),
    XPCU: (function(a, b, c) {
        var d = c("Kwur");
        c.d(b, {}, {
            a: function(a) {
                if (null == a || 0 === a.trim().length) return null;
                try {
                    return new URL((0, d.b)(a) ?? a, window.location.href).href
                } catch {
                    return null
                }
            }
        })
    }),
    j0nn: (function(a, b, c) {
        var d = c("lSdY"),
            e = c("mQnY"),
            f = c("Fjze"),
            g = c("Q840"),
            h = c("rEML"),
            i = c("yGJW"),
            j = c("tSEg"),
            k = c("yMDx"),
            l = c("dQRk"),
            m = c("rfhJ"),
            n = c("SQeA"),
            o = c("GigQ"),
            p = c("uQqo"),
            q = c("XW2n");

        function r(a) {
            return a.attachments[0]?.kind !== "prompt_share"
        }
        let s = (0, g.q)(j.a, (a, b) => {
                let {
                    scope: c
                } = b, d = (0, h.L)("/s/:postId", c.value.pathname)?.params.postId;
                return {
                    enabled: null != d && !d.startsWith("cx_") && null != a && !a.isLoading,
                    queryKey: ["chatgpt-shared-post", d, a?.userId, a?.accountId],
                    queryFn: a => {
                        let {
                            signal: b
                        } = a;
                        return null == d ? Promise.resolve(null) : (0, n.a)(d, b)
                    },
                    gcTime: 0,
                    staleTime: 0,
                    retry: !1,
                    refetchInterval: a => {
                        let b = a.state.data;
                        return !!(b?.status === "ready" && b.post.attachments.some(a => "message_slice" === a.kind && a.messages.some(a => Object.values((0, k.c)(a.metadata)?.widgets ?? {}).some(a => "string" == typeof a?.poll_id && "published" === a.lifecycle)))) && 5e3
                    }
                }
            }),
            t = (0, g.d)(j.a, (a, b) => {
                let {
                    get: c,
                    scope: d
                } = b;
                if (null == a || a.isLoading || null == (0, h.L)("/s/:postId", d.value.pathname)) return null;
                let {
                    data: e,
                    isError: f
                } = c(s, a);
                return e?.status !== "ready" || f ? null : e.post
            }),
            u = (0, g.d)(j.a, (a, b) => {
                let {
                    auth: c,
                    conversationId: d
                } = a, {
                    get: e
                } = b;
                if (null == c || c.isLoading || null !== c.authMethod) return !1;
                let f = e(t, c),
                    g = e(l.bb, d);
                return null != f && g?.kind === "post" && g.forkFromSharedPost && g.post.id === f.id
            }),
            v = (0, g.v)(j.a, a => !1, {
                onMount: (a, b) => {
                    let c = null;
                    return b.watch(e => {
                        let {
                            get: f
                        } = e, {
                            auth: g,
                            conversationId: h
                        } = b.key, i = f(t, g);
                        if (null == i) {
                            let {
                                data: d,
                                isError: e
                            } = f(s, g);
                            null != c && (e || d?.status === "unavailable") && ((0, l.kb)(b, h, c), c = null), a(!1);
                            return
                        }
                        if (c = i.id, null == y(b, i, h)) return void a(!1);
                        let j = new Set;
                        for (let a of i.attachments)
                            if ("message_slice" === a.kind)
                                for (let b of a.messages) b.id && ("assistant" === b.author.role || "tool" === b.author.role) && j.add(b.id);
                        if (0 === j.size) return void a(!0);
                        let k = {
                            productExperience: b.key.dotAnswerCardOpen ? d.a.CHATGPT_PRODUCT_EXPERIENCE_DOTS : void 0,
                            messageIds: j
                        };
                        return b.set(q.b, k), a(!0), () => {
                            b.get(q.b) === k && b.set(q.b, null)
                        }
                    })
                }
            }),
            w = (0, g.u)(j.a, []),
            x = (0, g.u)(j.a, () => null);

        function y(a, b, c) {
            let d = (0, o.a)(b, c);
            return null == d ? null : ((0, l.rb)(a, {
                conversation: d,
                conversationId: c,
                post: b
            }), c)
        }
        c.d(b, {}, {
            a: y,
            b: function(a) {
                return null != a && r(a) && (0, p.c)(a).length > 0
            },
            c: r,
            d: function(a, b, c) {
                let d = b.attachments[0]?.kind;
                (0, i.a)(a, e.a, {
                    postId: b.id,
                    attachmentType: d,
                    isAuthenticated: c
                }), (0, i.a)(a, f.b, {
                    actionType: "CHATGPT_SHARED_POST_RECEIVER_ACTION_TYPE_DOWNLOAD_CLICKED",
                    postId: b.id,
                    attachmentKind: d,
                    legacyStatsigEventName: "chatgpt_share_post_download_clicked"
                })
            },
            e: function(a, b, c, d, e, f) {
                let g = b.attachments.find(a => "media_generation" === a.kind && "image_gen" === a.generation_type && (a.id === c.id || null != a.asset_pointer && a.asset_pointer.split("?")[0] === c.src?.split("?")[0]));
                g?.kind === "media_generation" && (0, m.b)(a, {
                    image: {
                        ...c,
                        src: g.asset_pointer ?? null,
                        chatGptMessageId: g.message_id ?? c.chatGptMessageId
                    },
                    conversationId: g.conversation_id,
                    entryPoint: d,
                    downloadScope: e,
                    requestedImageCount: f
                })
            },
            f: t,
            g: v,
            h: u,
            i: w,
            j: s,
            k: x
        })
    })
};