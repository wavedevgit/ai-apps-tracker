export const __rspack_esm_ids = [550271];
export const __webpack_modules__ = {
    Y7np: (function(a, b, c) {
        c.d(b, {
            a: () => Z,
            b: () => V
        });
        var d = c("ABep"),
            e = c("QosV"),
            f = c("lA5q"),
            g = c("T0Rc"),
            h = c("on57"),
            i = c("NRIv"),
            j = c("zd8w"),
            k = c("oyxz"),
            l = c("hL9c"),
            m = c("YWcr"),
            n = c("rS3J"),
            o = c("dKZq"),
            p = c("QlrJ"),
            q = c("vHM0"),
            r = c("Bbed"),
            s = c("RNul"),
            t = c("jHtb"),
            u = c("jus9"),
            v = c("aPiu"),
            w = c("FqCE"),
            x = c("NddG"),
            y = c("RUBg"),
            z = c("zSQm"),
            A = c("ZjkF"),
            B = c("WAdu"),
            C = c("TxRk"),
            D = c("ABl9"),
            E = c("vLpE"),
            F = c("kfGJ"),
            G = c("qKAH"),
            H = c("zHp1"),
            I = c("HAEQ"),
            J = c("x1Bg"),
            K = c("taWv"),
            L = c("U5zD"),
            M = c("Zm8H"),
            N = c("OOaz"),
            O = c("TUMj"),
            P = c("drbS"),
            Q = c("YRXX"),
            R = c("jAnS");
        let S = (0, r.a)(async () => (await Promise.all([c.e(418851), c.e(109308), c.e(399565), c.e(257798), c.e(447351), c.e(617936), c.e(807489), c.e(337882), c.e(955979), c.e(646436), c.e(7078), c.e(200429), c.e(698524), c.e(956483), c.e(87162), c.e(396705), c.e(155568), c.e(731863), c.e(767086), c.e(76629), c.e(851456), c.e(756383), c.e(704615), c.e(329156), c.e(829555), c.e(204017), c.e(408793)]).then(() => c("IQg5"))).WritingBlockDirectiveRenderer, I.a),
            T = {
                [f.a]: function(a) {
                    let b, c = (0, e.c)(3),
                        f = (0, O.e)(),
                        g = f?.contentReferences;
                    return c[0] !== a || c[1] !== g ? (b = (0, d.jsx)(S, {
                        ...a,
                        contentReferences: g,
                        isStreaming: !1,
                        testId: "chatgpt-writing-block"
                    }), c[0] = a, c[1] = g, c[2] = b) : b = c[2], b
                }
            },
            U = (0, y.c)({
                conversationId: null,
                externalResourcePolicy: "restricted",
                isBrowserEnabled: !1,
                openFileLinksInSidePanel: !1
            });

        function V(a) {
            let b, c, f, g, i, k, l, m = (0, e.c)(43),
                {
                    expandedHistory: n,
                    expandPreviewEventLogger: o,
                    prompt: p,
                    response: q,
                    serverConversationId: r,
                    turns: s
                } = a,
                t = "restricted" !== (0, j.useContext)(B.a);
            if (m[0] !== p || m[1] !== t || m[2] !== q || m[3] !== r || m[4] !== s) {
                let a = s?.slice(0, 4);
                if (c = null != q, f = "default", null != p) {
                    let a;
                    m[8] !== p.renderFormat || m[9] !== p.text ? (a = (0, d.jsx)(aa, {
                        renderFormat: p.renderFormat,
                        text: p.text
                    }), m[8] = p.renderFormat, m[9] = p.text, m[10] = a) : a = m[10], b = a
                } else if (null != q) {
                    let a, c;
                    f = "response", m[11] !== r ? (a = (0, N.c)(r), m[11] = r, m[12] = a) : a = m[12];
                    let e = t ? "share" : void 0;
                    m[13] !== q || m[14] !== a || m[15] !== e ? (c = (0, d.jsx)(J.a, {
                        conversationId: a,
                        cwd: null,
                        hostId: F.a,
                        item: q,
                        isReadOnly: !0,
                        preview: e,
                        trackShownImpressions: !1,
                        turnId: "share-preview"
                    }), m[13] = q, m[14] = a, m[15] = e, m[16] = c) : c = m[16], b = c
                } else a?.some(W) && (f = "transcript"), b = null == a ? null : (0, d.jsx)(_, {
                    preview: t ? "share" : void 0,
                    serverConversationId: r,
                    turns: a
                });
                m[0] = p, m[1] = t, m[2] = q, m[3] = r, m[4] = s, m[5] = b, m[6] = c, m[7] = f
            } else b = m[5], c = m[6], f = m[7];
            m[17] !== c || m[18] !== r ? (g = function(a) {
                return (0, d.jsx)($, {
                    serverConversationId: r,
                    children: (0, d.jsx)("div", {
                        className: (0, h.b)("flex min-w-0 flex-col gap-4", c ? "responseTypography-A7UvAY" : "p-4"),
                        children: a
                    })
                })
            }, m[17] = c, m[18] = r, m[19] = g) : g = m[19];
            let u = g,
                v = b;
            if (null != n) {
                let a, b = t ? "share" : void 0;
                m[20] !== o || m[21] !== n || m[22] !== r || m[23] !== b ? (a = (0, d.jsx)(Y, {
                    eventLogger: o,
                    history: n,
                    preview: b,
                    serverConversationId: r
                }), m[20] = o, m[21] = n, m[22] = r, m[23] = b, m[24] = a) : a = m[24], v = a
            } else if (null == p && null == q && null != s) {
                let a, b = t ? "share" : void 0;
                m[25] !== r || m[26] !== b || m[27] !== s ? (a = (0, d.jsx)(_, {
                    preview: b,
                    serverConversationId: r,
                    turns: s
                }), m[25] = r, m[26] = b, m[27] = s, m[28] = a) : a = m[28], v = a
            }
            m[29] !== v || m[30] !== p || m[31] !== u ? (i = null == p ? u(v) : void 0, m[29] = v, m[30] = p, m[31] = u, m[32] = i) : i = m[32];
            let w = null == n ? "immediate" : "deferred",
                x = null == p && null == q && null == s,
                y = f;
            return m[33] !== b || m[34] !== u ? (k = u(b), m[33] = b, m[34] = u, m[35] = k) : k = m[35], m[36] !== o || m[37] !== i || m[38] !== w || m[39] !== x || m[40] !== k || m[41] !== f ? (l = (0, d.jsx)(G.a, {
                expandedContent: i,
                expandedContentLoad: w,
                expandPreviewEventLogger: o,
                isLoading: x,
                variant: y,
                children: k
            }), m[36] = o, m[37] = i, m[38] = w, m[39] = x, m[40] = k, m[41] = f, m[42] = l) : l = m[42], l
        }

        function W(a) {
            let {
                turn: b
            } = a;
            return b.items.some(X)
        }

        function X(a) {
            return "generated-image" === a.type
        }

        function Y(a) {
            let b, c, f, h, i, l, m = (0, e.c)(18),
                {
                    eventLogger: n,
                    history: o,
                    preview: p,
                    serverConversationId: q
                } = a;
            m[0] !== o.sessionId ? (b = ["expanded-share-history", o.sessionId], m[0] = o.sessionId, m[1] = b) : b = m[1], m[2] !== o ? (c = a => {
                let {
                    signal: b
                } = a;
                return o.load(b)
            }, m[2] = o, m[3] = c) : c = m[3], m[4] !== b || m[5] !== c ? (f = {
                queryKey: b,
                queryFn: c,
                staleTime: 1 / 0,
                gcTime: 0,
                retry: !1
            }, m[4] = b, m[5] = c, m[6] = f) : f = m[6];
            let {
                data: r,
                isError: t
            } = (0, g.a)(f);
            if (m[7] !== r || m[8] !== n || m[9] !== t ? (h = () => {
                    null != r ? n?.loaded() : t && n?.failed()
                }, i = [r, n, t], m[7] = r, m[8] = n, m[9] = t, m[10] = h, m[11] = i) : (h = m[10], i = m[11]), (0, j.useEffect)(h, i), t) {
                let a;
                return m[12] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, d.jsx)(k.a, {
                    id: "shareDialog.preview.historyUnavailable",
                    defaultMessage: "Couldn\u2019t load the full preview"
                }), m[12] = a) : a = m[12], a
            }
            if (null == r) {
                let a;
                return m[13] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, d.jsx)(s.a, {
                    className: "icon-sm"
                }), m[13] = a) : a = m[13], a
            }
            return m[14] !== r || m[15] !== p || m[16] !== q ? (l = (0, d.jsx)(_, {
                preview: p,
                serverConversationId: q,
                turns: r
            }), m[14] = r, m[15] = p, m[16] = q, m[17] = l) : l = m[17], l
        }

        function Z(a) {
            let b, c, f = (0, e.c)(7),
                {
                    preview: g,
                    serverConversationId: h,
                    turns: i
                } = a;
            return f[0] !== g || f[1] !== h || f[2] !== i ? (b = (0, d.jsx)("div", {
                className: "flex min-w-0 flex-col gap-4 p-4",
                children: (0, d.jsx)(_, {
                    markdownDirectives: T,
                    preview: g,
                    serverConversationId: h,
                    turns: i
                })
            }), f[0] = g, f[1] = h, f[2] = i, f[3] = b) : b = f[3], f[4] !== h || f[5] !== b ? (c = (0, d.jsx)($, {
                serverConversationId: h,
                children: b
            }), f[4] = h, f[5] = b, f[6] = c) : c = f[6], c
        }

        function $(a) {
            let b, c, f, g, h = (0, e.c)(10),
                {
                    children: i,
                    serverConversationId: j
                } = a;
            return h[0] !== j ? (b = (0, R.c)(j), h[0] = j, h[1] = b) : b = h[1], h[2] !== j || h[3] !== b ? (c = {
                conversationId: j,
                pathname: b,
                routeKind: "chatgpt-thread",
                routeTemplate: R.a
            }, h[2] = j, h[3] = b, h[4] = c) : c = h[4], h[5] !== i ? (f = (0, d.jsx)(B.a.Provider, {
                value: "restricted",
                children: (0, d.jsx)(v.a, {
                    children: i
                })
            }), h[5] = i, h[6] = f) : f = h[6], h[7] !== c || h[8] !== f ? (g = (0, d.jsx)(E.a, {
                route: c,
                children: f
            }), h[7] = c, h[8] = f, h[9] = g) : g = h[9], g
        }

        function _(a) {
            let {
                preview: b,
                markdownDirectives: c,
                serverConversationId: e,
                turns: f
            } = a, g = (0, N.c)(e);
            return f.map(a => {
                let {
                    id: f,
                    turn: h
                } = a;
                return (0, d.jsx)("div", {
                    className: "flex min-w-0 flex-col gap-4",
                    children: h.items.map((a, h) => {
                        if ("user-message" === a.type) {
                            let c = "history" === b ? (0, L.g)(a) : void 0;
                            return (0, d.jsxs)("div", {
                                className: "flex min-w-0 flex-col items-end gap-2",
                                children: [a.images.map(a => (0, d.jsx)(ad, {
                                    src: a,
                                    serverConversationId: e
                                }, a)), c?.length ? (0, d.jsx)(Q.b, {
                                    attachments: c,
                                    conversationId: g,
                                    shouldBlockExternalEgress: !0,
                                    tabKeyPrefix: f
                                }) : null, a.message.trim() ? (0, d.jsx)(aa, {
                                    item: a,
                                    renderFormat: a.renderFormat,
                                    text: (0, i.x)(a.message)
                                }) : null]
                            }, h)
                        }
                        return "assistant-message" === a.type ? (0, d.jsx)(J.a, {
                            conversationId: g,
                            cwd: null,
                            hostId: F.a,
                            item: a,
                            isReadOnly: !0,
                            preview: b,
                            markdownDirectives: c,
                            trackShownImpressions: !1,
                            turnId: f
                        }, h) : "generated-image" === a.type && null != a.src ? (0, d.jsx)(ad, {
                            isGenerated: !0,
                            src: a.src,
                            serverConversationId: e
                        }, h) : null
                    })
                }, f)
            })
        }

        function aa(a) {
            let b, c, f = (0, e.c)(6),
                {
                    item: g,
                    renderFormat: h,
                    text: i
                } = a;
            f[0] !== g || f[1] !== i ? (b = function(a, b) {
                let c = b?.chatGptSystemHintMentions ?? (0, P.d)([], a),
                    d = b?.renderFormat === "plain" ? b.chatGptFileMentions?.filter(a => {
                        let {
                            attachment: b
                        } = a;
                        return b.isSourceReference
                    }) ?? [] : [],
                    e = [...c, ...d].sort((a, b) => b.startIndex - a.startIndex),
                    f = a;
                for (let a of e) {
                    let b;
                    if ("attachment" in a) {
                        let c = (0, L.h)(a.attachment, a.attachment.name);
                        if (null == c) continue;
                        b = c
                    } else {
                        let c = a.id.replace(/^(?:connector|plugin):/u, "");
                        if (c !== D.a && !M.a.has(c) && null == (0, m.z)(a.id)) continue;
                        b = (0, n.l)(a.label, D.b)
                    }
                    f = f.slice(0, a.startIndex) + b + f.slice(a.endIndex)
                }
                return f
            }(i, g), f[0] = g, f[1] = i, f[2] = b) : b = f[2];
            let j = b;
            return f[3] !== j || f[4] !== h ? (c = (0, d.jsx)(q.a, {
                isTemporaryChat: !1,
                children: "plain" === h ? (0, d.jsx)(o.b, {
                    children: (0, d.jsx)(p.a, {
                        preserveCodeDelimiters: !0,
                        text: j,
                        renderLink: ab
                    })
                }) : (0, d.jsx)(t.a, {
                    text: j,
                    components: {
                        a: ac
                    },
                    cwd: null,
                    hasSerializedParagraphs: "markdown" === h,
                    hostId: F.a,
                    renderMath: !1,
                    variant: "user-message"
                })
            }), f[3] = j, f[4] = h, f[5] = c) : c = f[5], c
        }

        function ab(a) {
            let b = "text" !== (0, m.x)(a) || null != (0, w.b)(a.href) ? (0, z.a)(a.href, a.label) : void 0;
            return null == b ? null : (0, d.jsx)(ac, {
                href: b,
                children: a.label
            }, a.elementKey)
        }

        function ac(a) {
            let b, c, f = (0, e.c)(10);
            if (a.href !== D.b) {
                let b, c = a[x.a];
                return f[0] !== a.children || f[1] !== a.href || f[2] !== a.title || f[3] !== c ? (b = (0, d.jsx)(U, {
                    href: a.href,
                    title: a.title,
                    "data-markdown-raw-link-label": c,
                    children: a.children
                }), f[0] = a.children, f[1] = a.href, f[2] = a.title, f[3] = c, f[4] = b) : b = f[4], b
            }
            let g = a[x.a];
            return f[5] !== a.children || f[6] !== g ? (b = "string" == typeof g ? (0, n.n)(g) : (0, A.a)(a.children), f[5] = a.children, f[6] = g, f[7] = b) : b = f[7], f[8] !== b ? (c = (0, d.jsx)(C.a, {
                icon: u.a,
                layout: "selection-pill",
                children: b
            }), f[8] = b, f[9] = c) : c = f[9], c
        }

        function ad(a) {
            let b, c, f = (0, e.c)(7),
                {
                    isGenerated: g,
                    src: h,
                    serverConversationId: i
                } = a,
                j = void 0 !== g && g,
                m = (0, H.i)(h) ? h : "";
            f[0] !== i ? (b = (0, K.c)((0, N.c)(i)), f[0] = i, f[1] = b) : b = f[1];
            let {
                src: n,
                isLoading: o
            } = (0, H.m)(m, b), p = (0, z.c)(h) ? h : null;
            if (m && (p = n), o) {
                let a;
                return f[2] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, d.jsx)(s.a, {
                    className: "icon-sm"
                }), f[2] = a) : a = f[2], a
            }
            if (null == p) {
                let a;
                return f[3] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, d.jsx)("span", {
                    className: "text-sm text-secondary",
                    children: (0, d.jsx)(k.a, {
                        id: "chatgptConversations.shareDialog.imageUnavailable",
                        defaultMessage: "Image preview unavailable"
                    })
                }), f[3] = a) : a = f[3], a
            }
            return f[4] !== p || f[5] !== j ? (c = j ? (0, d.jsx)("img", {
                alt: "",
                className: "block max-h-56 max-w-full self-start rounded-2xl object-contain",
                loading: "lazy",
                referrerPolicy: "no-referrer",
                src: p
            }) : (0, d.jsx)(l.a, {
                src: p,
                previewEnabled: !1,
                imageLoading: "lazy"
            }), f[4] = p, f[5] = j, f[6] = c) : c = f[6], c
        }
    }),
    YRXX: (function(a, b, c) {
        c.d(b, {
            a: () => _,
            b: () => Z
        });
        var d = c("ABep"),
            e = c("QosV"),
            f = c("Rzcw"),
            g = c("Q840"),
            h = c("zd8w"),
            i = c("oyxz"),
            j = c("Cslg"),
            k = c("rS3J"),
            l = c("ZtSy"),
            m = c("Bbed"),
            n = c("MyoZ"),
            o = c("RNul"),
            p = c("SGsN"),
            q = c("R1rp"),
            r = c("FqCE"),
            s = c("UxLW"),
            t = c("ulpJ"),
            u = c("L9GI"),
            v = c("MExO"),
            w = c("tSEg"),
            x = c("hZax"),
            y = c("WFY2"),
            z = c("ug4w"),
            A = c("YJm0"),
            B = c("DrWu"),
            C = c("dQRk"),
            D = c("rxj0"),
            E = c("s60H"),
            F = c("Ul98"),
            G = c("f2PP"),
            H = c("c9lJ"),
            I = c("ZDhX"),
            J = c("T0Rc"),
            K = c("Wf1j"),
            L = c("Sm6l"),
            M = c("HOLv"),
            N = c("RqRN"),
            O = c("rvFo"),
            P = c("zsxQ"),
            Q = c("vldH"),
            R = c("K45M"),
            S = c("aMLE");

        function T(a) {
            let b, c, f, h, j, k, l, m, n, r, s, t, u, v, x, z, A, B, E, F, H, T, W = (0, e.c)(86),
                {
                    attachment: X,
                    conversationId: Y,
                    tabKey: Z,
                    target: $
                } = a,
                _ = (0, g.y)(w.a),
                aa = (0, K.a)();
            W[0] !== Y || W[1] !== _ ? (b = _.get(C.T, Y), W[0] = Y, W[1] = _, W[2] = b) : b = W[2];
            let ab = b;
            W[3] !== Y || W[4] !== _ ? (c = _.get(C.ab, Y), W[3] = Y, W[4] = _, W[5] = c) : c = W[5];
            let ac = c;
            W[6] !== Y || W[7] !== Z ? (f = ["chatgpt-user-message-csv-preview", Y, Z], W[6] = Y, W[7] = Z, W[8] = f) : f = W[8], W[9] !== Y || W[10] !== ab || W[11] !== ac || W[12] !== $ ? (h = async a => {
                let {
                    signal: b
                } = a, c = await (0, Q.fetchChatGptFileBlob)({
                    conversationId: Y,
                    gizmoId: ab,
                    sharedConversationId: ac,
                    signal: b,
                    target: $
                });
                if (c.size > 1e6) throw Error("ChatGPT CSV attachment exceeds the preview size limit");
                let d = await c.text();
                return b.throwIfAborted(),
                    function(a) {
                        let b = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e6,
                            c = 1,
                            d = 1,
                            e = 1,
                            f = 1,
                            g = !1;
                        for (let b = 0; b < a.length; b += 1) {
                            let h = a[b];
                            if ('"' === h) {
                                g && '"' === a[b + 1] ? b += 1 : g = !g;
                                continue
                            }
                            if (g) continue;
                            let i = "\n" === h || "\r" === h && "\n" !== a[b + 1];
                            if ("," === h ? (c += 1, d = Math.max(d, c), f += 1) : i && b + 1 < a.length && (c = 1, e += 1, f += 1), c > 100 || e > 1e4 || f > 1e5) throw Error("CSV exceeds preview shape limits")
                        }
                        if (e * d > b) throw Error("CSV exceeds preview shape limits");
                        return (0, N.planCsvImport)(a).values
                    }(d)
            }, W[9] = Y, W[10] = ab, W[11] = ac, W[12] = $, W[13] = h) : h = W[13], W[14] !== f || W[15] !== h ? (j = {
                queryKey: f,
                queryFn: h,
                retry: !1,
                staleTime: O.b.FIVE_MINUTES
            }, W[14] = f, W[15] = h, W[16] = j) : j = W[16];
            let {
                data: ad,
                isError: ae,
                isLoading: af,
                refetch: ag
            } = (0, J.a)(j);
            W[17] !== X.name ? (k = (X.name.split("/").at(-1) ?? "").replace(/[-_]/gu, " ").split(".")[0] ?? "", W[17] = X.name, W[18] = k) : k = W[18];
            let ah = k;
            W[19] !== X.name || W[20] !== aa ? (l = aa.formatMessage({
                id: "chatgpt.userMessage.csvPreview.download",
                defaultMessage: "Download {filename}"
            }, {
                filename: X.name
            }), W[19] = X.name, W[20] = aa, W[21] = l) : l = W[21];
            let ai = l;
            W[22] !== X.name || W[23] !== aa ? (m = aa.formatMessage({
                id: "chatgpt.userMessage.csvPreview.open",
                defaultMessage: "Open {filename}"
            }, {
                filename: X.name
            }), W[22] = X.name, W[23] = aa, W[24] = m) : m = W[24];
            let aj = m;
            W[25] !== X.name || W[26] !== Y || W[27] !== ab || W[28] !== _ || W[29] !== ac || W[30] !== $ ? (n = () => {
                (0, Q.b)({
                    conversationId: Y,
                    fileName: X.name,
                    gizmoId: ab,
                    sharedConversationId: ac,
                    target: $
                }).catch(a => {
                    y.a.error("ChatGPT CSV attachment failed to download", {
                        safe: {},
                        sensitive: {
                            error: a
                        }
                    }), _.get(p.f).danger((0, d.jsx)(i.a, {
                        id: "chatgpt.userMessage.csvPreview.downloadFailed",
                        defaultMessage: "Couldn't download this file. Try again"
                    }), {
                        errorAnalytics: {
                            toastId: "chatgpt.userMessage.csvPreview.downloadFailed"
                        }
                    })
                })
            }, W[25] = X.name, W[26] = Y, W[27] = ab, W[28] = _, W[29] = ac, W[30] = $, W[31] = n) : n = W[31];
            let ak = n;
            W[32] !== X.isSharedLibraryFile || W[33] !== X.mimeType || W[34] !== X.name || W[35] !== Y || W[36] !== ab || W[37] !== _ || W[38] !== ac || W[39] !== Z || W[40] !== $ ? (r = () => {
                (0, G.openChatGptFile)(_, {
                    isAccessBlocked: a => (0, D.j)(a, Y) || !0 === X.isSharedLibraryFile && a.get(q.b),
                    browserPreview: (0, P.a)(X.name, X.mimeType),
                    conversationId: Y,
                    fileName: X.name,
                    mimeType: X.mimeType,
                    gizmoId: ab,
                    sharedConversationId: ac,
                    tabKey: Z,
                    target: $
                }).catch(U)
            }, W[32] = X.isSharedLibraryFile, W[33] = X.mimeType, W[34] = X.name, W[35] = Y, W[36] = ab, W[37] = _, W[38] = ac, W[39] = Z, W[40] = $, W[41] = r) : r = W[41];
            let al = r;
            if (af) {
                let a, b;
                W[42] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, d.jsx)(o.a, {
                    "aria-hidden": !0
                }), W[42] = a) : a = W[42], W[43] === Symbol.for("react.memo_cache_sentinel") ? (b = (0, d.jsxs)("div", {
                    className: "flex h-full items-center justify-center",
                    children: [a, (0, d.jsx)("span", {
                        className: "sr-only",
                        children: (0, d.jsx)(i.a, {
                            id: "chatgpt.userMessage.csvPreview.loading",
                            defaultMessage: "Loading table preview"
                        })
                    })]
                }), W[43] = b) : b = W[43], s = b
            } else if (ae) {
                let a, b, c, e;
                W[44] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, d.jsx)("span", {
                    className: "text-sm text-secondary",
                    children: (0, d.jsx)(i.a, {
                        id: "chatgpt.userMessage.csvPreview.error",
                        defaultMessage: "Unable to display table preview"
                    })
                }), W[44] = a) : a = W[44], W[45] !== ag ? (b = () => void ag(), W[45] = ag, W[46] = b) : b = W[46], W[47] === Symbol.for("react.memo_cache_sentinel") ? (c = (0, d.jsx)(i.a, {
                    id: "chatgpt.userMessage.csvPreview.retry",
                    defaultMessage: "Try again"
                }), W[47] = c) : c = W[47], W[48] !== b ? (e = (0, d.jsxs)("div", {
                    className: "flex h-full flex-col items-center justify-center gap-3 px-4 text-center",
                    role: "alert",
                    children: [a, (0, d.jsx)(L.a, {
                        color: "secondary",
                        onClick: b,
                        children: c
                    })]
                }), W[48] = b, W[49] = e) : e = W[49], s = e
            } else if (null == ad || 0 === ad.length) {
                let a;
                W[50] === Symbol.for("react.memo_cache_sentinel") ? (a = (0, d.jsx)("div", {
                    className: "flex h-full items-center justify-center px-4 text-center text-sm text-secondary",
                    children: (0, d.jsx)(i.a, {
                        id: "chatgpt.userMessage.csvPreview.empty",
                        defaultMessage: "This CSV file is empty"
                    })
                }), W[50] = a) : a = W[50], s = a
            } else {
                let a, b, c;
                W[51] !== ad[0] ? (a = ad[0] ?? [], W[51] = ad[0], W[52] = a) : a = W[52], W[53] !== ad ? (b = ad.slice(1), W[53] = ad, W[54] = b) : b = W[54], W[55] !== a || W[56] !== b ? (c = (0, d.jsx)(V, {
                    columnNames: a,
                    rows: b
                }), W[55] = a, W[56] = b, W[57] = c) : c = W[57], s = c
            }
            return W[58] !== ah ? (t = (0, d.jsx)("span", {
                className: "truncate font-semibold text-default capitalize",
                children: ah
            }), W[58] = ah, W[59] = t) : t = W[59], W[60] === Symbol.for("react.memo_cache_sentinel") ? (u = (0, d.jsx)(M.a, {
                asset: R.a
            }), W[60] = u) : u = W[60], W[61] !== ai || W[62] !== ak ? (v = (0, d.jsx)(L.a, {
                "aria-label": ai,
                color: "ghost",
                onClick: ak,
                size: "iconCircleSm",
                children: u
            }), W[61] = ai, W[62] = ak, W[63] = v) : v = W[63], W[64] !== ai || W[65] !== v ? (x = (0, d.jsx)(I.a, {
                content: ai,
                children: v
            }), W[64] = ai, W[65] = v, W[66] = x) : x = W[66], W[67] === Symbol.for("react.memo_cache_sentinel") ? (z = (0, d.jsx)(M.a, {
                asset: S.a
            }), W[67] = z) : z = W[67], W[68] !== al || W[69] !== aj ? (A = (0, d.jsx)(L.a, {
                "aria-label": aj,
                color: "ghost",
                onClick: al,
                size: "iconCircleSm",
                children: z
            }), W[68] = al, W[69] = aj, W[70] = A) : A = W[70], W[71] !== aj || W[72] !== A ? (B = (0, d.jsx)(I.a, {
                content: aj,
                children: A
            }), W[71] = aj, W[72] = A, W[73] = B) : B = W[73], W[74] !== x || W[75] !== B ? (E = (0, d.jsxs)("span", {
                className: "flex items-center gap-2",
                children: [x, B]
            }), W[74] = x, W[75] = B, W[76] = E) : E = W[76], W[77] !== t || W[78] !== E ? (F = (0, d.jsxs)("header", {
                className: "flex h-12 items-center justify-between gap-2 px-4 select-none",
                children: [t, E]
            }), W[77] = t, W[78] = E, W[79] = F) : F = W[79], W[80] !== s ? (H = (0, d.jsx)("div", {
                className: "h-72 border-t border-default",
                children: s
            }), W[80] = s, W[81] = H) : H = W[81], W[82] !== X.name || W[83] !== F || W[84] !== H ? (T = (0, d.jsxs)("section", {
                className: "w-full overflow-hidden rounded-2xl border border-default bg-surface",
                "aria-label": X.name,
                children: [F, H]
            }), W[82] = X.name, W[83] = F, W[84] = H, W[85] = T) : T = W[85], T
        }

        function U(a) {
            y.a.error("ChatGPT CSV attachment failed to open", {
                safe: {},
                sensitive: {
                    error: a
                }
            })
        }

        function V(a) {
            let b, c, f, g, i, j, k, l, m, n, o, p, q = (0, e.c)(40),
                {
                    columnNames: r,
                    rows: s
                } = a,
                [t, u] = (0, h.useState)(0),
                v = Math.max(0, Math.floor(t / 40) - 5),
                w = Math.min(s.length, v + 18);
            if (q[0] !== r || q[1] !== v || q[2] !== w || q[3] !== s) {
                let a, e, h, m, n = s.slice(v, w),
                    o = 40 * v;
                b = (s.length - w) * 40, q[12] === Symbol.for("react.memo_cache_sentinel") ? (a = a => {
                    u(a.currentTarget.scrollTop)
                }, q[12] = a) : a = q[12], k = "h-full overflow-auto", l = a, g = "min-w-full border-separate border-spacing-0 text-start text-sm", i = s.length + 1, q[13] === Symbol.for("react.memo_cache_sentinel") ? (e = (0, d.jsx)("th", {
                    className: "sticky start-0 top-0 z-20 h-10 w-10 min-w-10 border-e border-b border-default bg-surface-secondary px-2 text-end font-normal text-tertiary",
                    "aria-hidden": !0
                }), q[13] = e) : e = q[13], q[14] !== r ? (h = r.map(W), q[14] = r, q[15] = h) : h = q[15], q[16] !== h ? (j = (0, d.jsx)("thead", {
                    children: (0, d.jsxs)("tr", {
                        "aria-rowindex": 1,
                        children: [e, h]
                    })
                }), q[16] = h, q[17] = j) : j = q[17], q[18] !== r.length || q[19] !== o ? (c = o > 0 ? (0, d.jsx)("tr", {
                    "aria-hidden": !0,
                    children: (0, d.jsx)("td", {
                        colSpan: r.length + 1,
                        style: {
                            height: o
                        }
                    })
                }) : null, q[18] = r.length, q[19] = o, q[20] = c) : c = q[20], q[21] !== r || q[22] !== v ? (m = (a, b) => {
                    let c = v + b;
                    return (0, d.jsxs)("tr", {
                        "aria-rowindex": c + 2,
                        children: [(0, d.jsx)("th", {
                            className: "sticky start-0 z-10 h-10 w-10 min-w-10 border-e border-b border-default bg-surface-secondary px-2 text-end font-normal text-tertiary",
                            scope: "row",
                            children: c + 1
                        }), r.map((b, c) => {
                            let e = a[c] ?? "";
                            return (0, d.jsx)("td", {
                                className: "h-10 min-w-32 border-e border-b border-default px-3 text-default last:border-e-0",
                                title: e,
                                children: (0, d.jsx)("span", {
                                    className: "block max-w-80 truncate",
                                    children: e
                                })
                            }, c)
                        })]
                    }, c)
                }, q[21] = r, q[22] = v, q[23] = m) : m = q[23], f = n.map(m), q[0] = r, q[1] = v, q[2] = w, q[3] = s, q[4] = b, q[5] = c, q[6] = f, q[7] = g, q[8] = i, q[9] = j, q[10] = k, q[11] = l
            } else b = q[4], c = q[5], f = q[6], g = q[7], i = q[8], j = q[9], k = q[10], l = q[11];
            return q[24] !== b || q[25] !== r.length ? (m = b > 0 ? (0, d.jsx)("tr", {
                "aria-hidden": !0,
                children: (0, d.jsx)("td", {
                    colSpan: r.length + 1,
                    style: {
                        height: b
                    }
                })
            }) : null, q[24] = b, q[25] = r.length, q[26] = m) : m = q[26], q[27] !== c || q[28] !== f || q[29] !== m ? (n = (0, d.jsxs)("tbody", {
                children: [c, f, m]
            }), q[27] = c, q[28] = f, q[29] = m, q[30] = n) : n = q[30], q[31] !== g || q[32] !== i || q[33] !== j || q[34] !== n ? (o = (0, d.jsxs)("table", {
                className: g,
                "aria-rowcount": i,
                children: [j, n]
            }), q[31] = g, q[32] = i, q[33] = j, q[34] = n, q[35] = o) : o = q[35], q[36] !== o || q[37] !== k || q[38] !== l ? (p = (0, d.jsx)("div", {
                className: k,
                onScroll: l,
                children: o
            }), q[36] = o, q[37] = k, q[38] = l, q[39] = p) : p = q[39], p
        }

        function W(a, b) {
            return (0, d.jsx)("th", {
                className: "sticky top-0 z-10 h-10 min-w-32 border-e border-b border-default bg-surface-secondary px-3 text-start font-semibold text-default last:border-e-0",
                scope: "col",
                title: a,
                children: (0, d.jsx)("span", {
                    className: "block max-w-80 truncate",
                    children: a
                })
            }, `${a}-${String(b)}`)
        }

        function X(a) {
            let b = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (a.isSharedLibraryFile && !b) return null;
            if (null != a.mountedLibraryFileId) return {
                fileName: a.name,
                mimeType: a.mountedLibraryMimeType ?? a.mimeType ?? void 0,
                mountedLibraryFileId: a.mountedLibraryFileId,
                sourceUrl: a.sourceUrl,
                type: "mounted-library"
            };
            let c = (0, Q.j)(a.downloadUrl);
            return null != c ? {
                downloadUrl: c,
                fileId: a.fileId ?? void 0,
                isSharedLibraryFile: a.isSharedLibraryFile,
                libraryFileId: a.libraryFileId ?? void 0,
                type: "download-url"
            } : null == a.fileId ? null : {
                fileId: a.fileId,
                libraryFileId: a.libraryFileId ?? void 0,
                type: "file-id"
            }
        }
        let Y = (0, m.a)(async () => (await Promise.all([c.e(418851), c.e(109308), c.e(399565), c.e(257798), c.e(447351), c.e(617936), c.e(807489), c.e(337882), c.e(955979), c.e(646436), c.e(7078), c.e(200429), c.e(698524), c.e(956483), c.e(87162), c.e(396705), c.e(155568), c.e(731863), c.e(767086), c.e(76629), c.e(469955)]).then(() => c("lUP2"))).ChatGptUserMessageAudioAttachment);

        function Z(a) {
            let b, c, f, h = (0, e.c)(12),
                {
                    attachments: i,
                    conversationId: k,
                    messageId: l,
                    shouldBlockExternalEgress: m,
                    tabKeyPrefix: n
                } = a,
                {
                    accountId: o
                } = (0, g.z)(j.n),
                p = (0, g.z)(q.a),
                r = (0, g.x)(m ? null : A.a, o)?.data;
            if (h[0] !== r?.features || h[1] !== i || h[2] !== k || h[3] !== l || h[4] !== p || h[5] !== m || h[6] !== n) {
                let a = r?.features?.includes("graphite") ? i.flatMap((a, b) => {
                        let c = X(a, p);
                        return a.name.trim().toLowerCase().endsWith(".csv") && null != a.sizeBytes && a.sizeBytes <= 1e6 && null != c ? [{
                            attachment: a,
                            attachmentIndex: b,
                            target: c
                        }] : []
                    }) : [],
                    e = new Set(a.map($)),
                    f = i.flatMap((a, b) => e.has(b) ? [] : [{
                        attachment: a,
                        attachmentIndex: b
                    }]);
                b = f.length > 0 ? (0, d.jsx)("div", {
                    className: "flex w-full flex-wrap justify-end gap-2 self-end md:w-4/5",
                    children: f.map(a => {
                        let {
                            attachment: b,
                            attachmentIndex: c
                        } = a;
                        return (0, d.jsx)(_, {
                            attachment: b,
                            conversationId: k,
                            messageId: l,
                            shouldBlockExternalEgress: m,
                            tabKey: `${n}:${String(c)}:${b.name}`
                        }, `${b.name}-${String(c)}`)
                    })
                }) : null, c = a.length > 0 ? (0, d.jsx)("div", {
                    className: "flex w-full flex-col gap-2 self-end md:w-4/5",
                    children: a.map(a => {
                        let {
                            attachment: b,
                            attachmentIndex: c,
                            target: e
                        } = a;
                        return (0, d.jsx)(T, {
                            attachment: b,
                            conversationId: k,
                            tabKey: `${n}:${String(c)}:${b.name}`,
                            target: e
                        }, `${b.name}-${String(c)}`)
                    })
                }) : null, h[0] = r?.features, h[1] = i, h[2] = k, h[3] = l, h[4] = p, h[5] = m, h[6] = n, h[7] = b, h[8] = c
            } else b = h[7], c = h[8];
            return h[9] !== b || h[10] !== c ? (f = (0, d.jsxs)(d.Fragment, {
                children: [b, c]
            }), h[9] = b, h[10] = c, h[11] = f) : f = h[11], f
        }

        function $(a) {
            let {
                attachmentIndex: b
            } = a;
            return b
        }

        function _(a) {
            let b, c, j, m, A, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, Z, $, _, aa, ab = (0, e.c)(124),
                {
                    attachment: ac,
                    conversationId: ad,
                    copyLabel: ae,
                    messageId: af,
                    shouldBlockExternalEgress: ag,
                    tabKey: ah,
                    variant: ai
                } = a,
                aj = void 0 === ai ? "card" : ai,
                ak = (0, g.y)(w.a),
                al = (0, x.i)(),
                am = (0, g.x)(C.y, ad),
                [an, ao] = (0, h.useState)(!1),
                ap = (0, h.useRef)(null);
            ab[0] === Symbol.for("react.memo_cache_sentinel") ? (b = () => () => ap.current?.abort(), c = [], ab[0] = b, ab[1] = c) : (b = ab[0], c = ab[1]), (0, h.useEffect)(b, c);
            let aq = (0, g.z)(q.b);
            if (ab[2] !== ac || ab[3] !== am || ab[4] !== aq || ab[5] !== ag || ab[6] !== al || ab[7] !== aj) {
                let a;
                K = X(ac, !aq), m = !ag && null != K, A = "card" === aj && "tpp" !== am && "flora" !== am && !ag && null != K && (0, z.d)({
                    fileName: ac.name,
                    mimeType: ac.mountedLibraryMimeType ?? ac.mimeType
                }), j = al.checkGate("2666007232", {
                    disableExposureLog: !A
                });
                let b = ac.mountedLibraryFileId ?? ac.libraryFileId;
                ab[14] !== b ? (a = (0, s.a)(b), ab[14] = b, ab[15] = a) : a = ab[15], I = a;
                let c = m ? (0, F.a)(K, ac.name, ac.mimeType) : null;
                J = null == c ? null : (0, v.d)(c)?.sourceUrl, null != c && ac.isSourceReference && (J = ac.sourceUrl ?? J), ab[2] = ac, ab[3] = am, ab[4] = aq, ab[5] = ag, ab[6] = al, ab[7] = aj, ab[8] = j, ab[9] = m, ab[10] = A, ab[11] = I, ab[12] = J, ab[13] = K
            } else j = ab[8], m = ab[9], A = ab[10], I = ab[11], J = ab[12], K = ab[13];
            ab[16] !== ac.isSharedLibraryFile || ab[17] !== ac.isSourceReference || ab[18] !== ac.libraryArtifactType || ab[19] !== ac.mimeType || ab[20] !== ac.mountedLibraryFileId || ab[21] !== ac.mountedLibraryMimeType || ab[22] !== ac.name || ab[23] !== m || ab[24] !== ad || ab[25] !== an || ab[26] !== af || ab[27] !== ak || ab[28] !== J || ab[29] !== ah || ab[30] !== K ? (L = m ? a => {
                if (ac.isSourceReference && null != J && null != ac.mountedLibraryFileId) return void(0, u.b)(ak, {
                    href: J,
                    title: ac.name,
                    libraryFileId: ac.mountedLibraryFileId,
                    mimeType: ac.mimeType
                }, a, ad);
                if (an) return;
                let b = new AbortController;
                ap.current = b, ao(!0);
                let c = (0, H.a)(ak.value.pathname);
                (0, G.openChatGptFile)(ak, {
                    connectedFileIntent: "open",
                    interaction: a,
                    isAccessBlocked: a => (0, D.j)(a, ad) || !0 === ac.isSharedLibraryFile && a.get(q.b),
                    browserPreview: !0,
                    conversationViewerUrl: "mounted-library" === K.type ? void 0 : (0, E.a)(ac.name),
                    conversationId: ad,
                    messageId: af,
                    fileName: ac.name,
                    libraryArtifactType: ac.libraryArtifactType,
                    gizmoId: ak.get(C.T, ad),
                    sharedConversationId: null != c && c.params.sharedConversationId !== ad ? null : c?.params.sharedConversationId ?? ak.get(C.ab, ad),
                    mimeType: ac.mountedLibraryMimeType ?? ac.mimeType,
                    signal: b.signal,
                    tabKey: ah,
                    target: K
                }).catch(a => {
                    b.signal.aborted || ac.isSharedLibraryFile && ak.get(q.b) || (y.a.warning("ChatGPT user attachment failed to open", {
                        safe: {},
                        sensitive: {
                            error: a
                        }
                    }), ak.get(p.f).danger((0, d.jsx)(i.a, {
                        id: "file-tile.open-failed",
                        defaultMessage: "Failed to open {fileName}",
                        values: {
                            fileName: ac.name
                        }
                    }), {
                        errorAnalytics: {
                            toastId: "unknown"
                        }
                    }))
                }).finally(() => {
                    ap.current = null, ao(!1)
                })
            } : void 0, ab[16] = ac.isSharedLibraryFile, ab[17] = ac.isSourceReference, ab[18] = ac.libraryArtifactType, ab[19] = ac.mimeType, ab[20] = ac.mountedLibraryFileId, ab[21] = ac.mountedLibraryMimeType, ab[22] = ac.name, ab[23] = m, ab[24] = ad, ab[25] = an, ab[26] = af, ab[27] = ak, ab[28] = J, ab[29] = ah, ab[30] = K, ab[31] = L) : L = ab[31];
            let ar = L;
            ab[32] !== ar ? (M = a => {
                null != ar && (a.preventDefault(), ar(a))
            }, ab[32] = ar, ab[33] = M) : M = ab[33];
            let as = M;
            if (A && j) {
                let a;
                return ab[34] !== ac || ab[35] !== ad || ab[36] !== K ? (a = (0, d.jsx)(Y, {
                    attachment: ac,
                    conversationId: ad,
                    target: K
                }), ab[34] = ac, ab[35] = ad, ab[36] = K, ab[37] = a) : a = ab[37], a
            }
            ab[38] !== ac.libraryArtifactType || ab[39] !== ac.libraryFileId || ab[40] !== ac.mimeType || ab[41] !== ac.mountedLibraryFileId || ab[42] !== ac.mountedLibraryMimeType || ab[43] !== ac.name || ab[44] !== ac.sourceUrl || ab[45] !== an || ab[46] !== I || ab[47] !== aj ? (N = an ? (0, d.jsx)(o.a, {
                as: "span",
                className: "inline" === aj ? "size-4" : "size-5"
            }) : (0, d.jsx)(t.a, {
                fileName: ac.name,
                libraryArtifactType: ac.libraryArtifactType,
                mimeType: ac.mimeType ?? void 0,
                provider: I,
                sourceMimeType: ac.mountedLibraryMimeType ?? void 0,
                mountedLibraryFileId: ac.mountedLibraryFileId ?? ac.libraryFileId,
                sourceUrl: ac.sourceUrl ?? void 0,
                style: "inline" === aj ? "message-inline" : "message-card"
            }), ab[38] = ac.libraryArtifactType, ab[39] = ac.libraryFileId, ab[40] = ac.mimeType, ab[41] = ac.mountedLibraryFileId, ab[42] = ac.mountedLibraryMimeType, ab[43] = ac.name, ab[44] = ac.sourceUrl, ab[45] = an, ab[46] = I, ab[47] = aj, ab[48] = N) : N = ab[48];
            let at = N;
            if ("inline" === aj) {
                let a, b, c, e, f, g = ac.mountedLibraryFileId ?? ac.libraryFileId;
                ab[49] !== ac.fileId || ab[50] !== ac.isSourceReference || ab[51] !== ac.libraryArtifactType || ab[52] !== ac.mimeType || ab[53] !== ac.mountedLibraryMimeType || ab[54] !== ac.name || ab[55] !== ac.sourceUrl || ab[56] !== ae || ab[57] !== g ? (a = null == g ? void 0 : (0, k.f)({
                    label: ae ?? ac.name,
                    href: (0, r.c)({
                        fileId: ac.fileId ?? "",
                        libraryArtifactType: ac.libraryArtifactType ?? "",
                        libraryFileId: g,
                        mimeType: ac.mountedLibraryMimeType ?? ac.mimeType ?? "",
                        ...ac.isSourceReference ? {
                            sourceUrl: ac.sourceUrl,
                            serializeAsUrl: !0
                        } : {}
                    })
                }), ab[49] = ac.fileId, ab[50] = ac.isSourceReference, ab[51] = ac.libraryArtifactType, ab[52] = ac.mimeType, ab[53] = ac.mountedLibraryMimeType, ab[54] = ac.name, ab[55] = ac.sourceUrl, ab[56] = ae, ab[57] = g, ab[58] = a) : a = ab[58];
                let h = a;
                ab[59] !== ac ? (b = 0 === (0, B.i)(ac).length ? ac.name : (0, B.h)(ac.name), ab[59] = ac, ab[60] = b) : b = ab[60], ab[61] !== b ? (c = (0, d.jsx)("span", {
                    className: "max-w-64 self-baseline truncate",
                    children: b
                }), ab[61] = b, ab[62] = c) : c = ab[62], ab[63] !== at || ab[64] !== c ? (e = (0, d.jsxs)(d.Fragment, {
                    children: [at, c]
                }), ab[63] = at, ab[64] = c, ab[65] = e) : e = ab[65];
                let i = e;
                if (null != J) {
                    let a;
                    return ab[66] !== ac.name || ab[67] !== i || ab[68] !== h || ab[69] !== as || ab[70] !== J ? (a = (0, d.jsx)(l.a, {
                        ...h,
                        className: "inline-flex max-w-full cursor-interaction items-center gap-1 rounded-sm px-1 py-0 align-baseline font-medium whitespace-nowrap focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:outline-none",
                        "aria-label": ac.name,
                        href: J,
                        initiator: "sites_library",
                        showHoverActions: !0,
                        tooltipContent: ac.name,
                        onUnmodifiedClick: as,
                        children: i
                    }), ab[66] = ac.name, ab[67] = i, ab[68] = h, ab[69] = as, ab[70] = J, ab[71] = a) : a = ab[71], a
                }
                return ab[72] !== ac.name || ab[73] !== m || ab[74] !== i || ab[75] !== h || ab[76] !== an || ab[77] !== ar ? (f = m ? (0, d.jsx)("button", {
                    ...h,
                    type: "button",
                    className: "inline-flex max-w-full cursor-interaction items-center gap-1 rounded-sm px-1 py-0 align-baseline font-medium whitespace-nowrap focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:outline-none",
                    "aria-busy": an,
                    "aria-label": ac.name,
                    disabled: an,
                    onClick: ar,
                    children: i
                }) : (0, d.jsx)("span", {
                    ...h,
                    className: "inline-flex max-w-full items-center gap-1 rounded-sm px-1 py-0 align-baseline font-medium whitespace-nowrap",
                    children: i
                }), ab[72] = ac.name, ab[73] = m, ab[74] = i, ab[75] = h, ab[76] = an, ab[77] = ar, ab[78] = f) : f = ab[78], f
            }
            if (ab[79] !== ac.mimeType || ab[80] !== ac.name || ab[81] !== m || ab[82] !== at || ab[83] !== an || ab[84] !== ar || ab[85] !== as || ab[86] !== J) {
                let a = (0, f.e)({
                        fileName: ac.name,
                        mimeType: ac.mimeType ?? void 0
                    }),
                    b = null;
                if (null != J) {
                    let a;
                    ab[97] !== ac.name || ab[98] !== as || ab[99] !== J ? (a = (0, d.jsx)(n.b, {
                        "aria-label": ac.name,
                        href: J,
                        initiator: "sites_library",
                        showHoverActions: !0,
                        tooltipContent: ac.name,
                        onUnmodifiedClick: as
                    }), ab[97] = ac.name, ab[98] = as, ab[99] = J, ab[100] = a) : a = ab[100], b = a
                } else if (m) {
                    let a;
                    ab[101] !== ac.name || ab[102] !== an || ab[103] !== ar ? (a = (0, d.jsx)(n.b, {
                        "aria-busy": an,
                        "aria-label": ac.name,
                        disabled: an,
                        onClick: ar
                    }), ab[101] = ac.name, ab[102] = an, ab[103] = ar, ab[104] = a) : a = ab[104], b = a
                }
                Q = n.a, R = "span", S = "group/resource-card relative", T = "file-tile", U = b, P = n.h, W = "pointer-events-none relative z-10", ab[105] !== at ? (Z = (0, d.jsx)("span", {
                    className: "flex size-10 items-center justify-center overflow-hidden rounded-xl",
                    children: at
                }), ab[105] = at, ab[106] = Z) : Z = ab[106], O = i.a, V = (0, f.c)(a.category), ab[79] = ac.mimeType, ab[80] = ac.name, ab[81] = m, ab[82] = at, ab[83] = an, ab[84] = ar, ab[85] = as, ab[86] = J, ab[87] = O, ab[88] = P, ab[89] = Q, ab[90] = R, ab[91] = S, ab[92] = T, ab[93] = U, ab[94] = V, ab[95] = W, ab[96] = Z
            } else O = ab[87], P = ab[88], Q = ab[89], R = ab[90], S = ab[91], T = ab[92], U = ab[93], V = ab[94], W = ab[95], Z = ab[96];
            ab[107] !== O || ab[108] !== V ? ($ = (0, d.jsx)(O, {
                ...V
            }), ab[107] = O, ab[108] = V, ab[109] = $) : $ = ab[109];
            let au = null == J ? ac.name : void 0;
            return ab[110] !== P || ab[111] !== ac.name || ab[112] !== $ || ab[113] !== au || ab[114] !== W || ab[115] !== Z ? (_ = (0, d.jsx)(P, {
                className: W,
                icon: Z,
                subtitle: $,
                title: ac.name,
                titleTooltip: au,
                variant: "file-tile"
            }), ab[110] = P, ab[111] = ac.name, ab[112] = $, ab[113] = au, ab[114] = W, ab[115] = Z, ab[116] = _) : _ = ab[116], ab[117] !== Q || ab[118] !== R || ab[119] !== S || ab[120] !== T || ab[121] !== U || ab[122] !== _ ? (aa = (0, d.jsxs)(Q, {
                as: R,
                className: S,
                variant: T,
                children: [U, _]
            }), ab[117] = Q, ab[118] = R, ab[119] = S, ab[120] = T, ab[121] = U, ab[122] = _, ab[123] = aa) : aa = ab[123], aa
        }
    }),
    aPiu: (function(a, b, c) {
        var d = c("ABep"),
            e = c("QosV"),
            f = c("Q840"),
            g = c("Sd8U"),
            h = c("uHE8"),
            i = c("tSEg");
        c.d(b, {}, {
            a: function(a) {
                let b, c, j = (0, e.c)(7),
                    {
                        children: k
                    } = a,
                    l = (0, f.y)(i.a);
                if ("home" === l.value.routeKind) {
                    let a;
                    return j[0] !== k ? (a = (0, d.jsx)(h.a, {
                        children: k
                    }), j[0] = k, j[1] = a) : a = j[1], a
                }
                j[2] !== l ? (b = (0, g.q)(l)?.getOwnValue(g.a) ?? (0, g.c)(l.value, void 0, l.value.clientThreadId), j[2] = l, j[3] = b) : b = j[3];
                let m = b;
                return j[4] !== k || j[5] !== m ? (c = (0, d.jsx)(f.b, {
                    scope: g.a,
                    value: m,
                    children: k
                }), j[4] = k, j[5] = m, j[6] = c) : c = j[6], c
            }
        })
    }),
    R1rp: (function(a, b, c) {
        c.d(b, {
            a: () => j,
            b: () => k
        });
        var d = c("Q840"),
            e = c("OWtl"),
            f = c("twmu"),
            g = c("Cslg");
        let h = (0, d.c)(e.a, a => {
                let {
                    get: b
                } = a, c = b(g.f);
                if (null != c && "allowed" === b(g.o)) return b(f.b, c).data?.accounts[c]?.features
            }),
            i = (0, d.c)(e.a, a => {
                let {
                    get: b
                } = a, c = b(g.o);
                return "loading" === c || "allowed" === c && b(f.b, b(g.f)).isPending
            }),
            j = (0, d.c)(e.a, a => {
                let {
                    get: b
                } = a;
                return b(h)?.includes("library_shared_content_available") === !0
            }),
            k = (0, d.c)(e.a, a => {
                let {
                    get: b
                } = a;
                return !b(i) && !b(j)
            })
    }),
    qKAH: (function(a, b, c) {
        c.d(b, {
            a: () => s
        });
        var d = c("ABep"),
            e = c("QosV"),
            f = c("ZDhX"),
            g = c("on57"),
            h = c("Q840"),
            i = c("zd8w"),
            j = c("Wf1j"),
            k = c("oyxz"),
            l = c("Qgfj"),
            m = c("Sm6l"),
            n = c("JNtf"),
            o = c("bf6R"),
            p = c("RNul"),
            q = c("O666");
        let r = {
            default: void 0,
            transcript: void 0,
            image: "size-full",
            response: "p-5"
        };

        function s(a) {
            let b, c, f, i, l, m, n, o = (0, e.c)(25),
                {
                    ariaLabel: s,
                    children: u,
                    classicImagePreviewEligible: v,
                    expandedContent: w,
                    expandedContentLoad: x,
                    expandPreviewEventLogger: y,
                    isLoading: z,
                    presentation: B,
                    variant: C
                } = a,
                D = void 0 === x ? "immediate" : x,
                E = void 0 !== z && z,
                F = void 0 === C ? "default" : C,
                G = (0, j.a)();
            o[0] === Symbol.for("react.memo_cache_sentinel") ? (b = {
                layer: "3136899520",
                parameter: "classic_image_preview"
            }, o[0] = b) : b = o[0];
            let H = (0, h.x)(void 0 !== v && v ? q.b : null, b) ? "border-transparent bg-transparent" : "border-default bg-surface",
                I = "transcript" === F ? "h-auto" : "aspect-[1200/630]";
            o[1] !== H || o[2] !== I ? (c = (0, g.b)("relative min-h-56 overflow-hidden rounded-lg border select-none", H, I), o[1] = H, o[2] = I, o[3] = c) : c = o[3];
            let J = c;
            return null != B && (J = "imageSheetTwoRows" === B ? "imageSheetTwoRowsPreview-bFaioZ" : "imageSheetPreview-rzCCMf"), o[4] !== s || o[5] !== G || o[6] !== F ? (f = s ?? G.formatMessage(A["transcript" === F ? "default" : F]), o[4] = s, o[5] = G, o[6] = F, o[7] = f) : f = o[7], o[8] !== u || o[9] !== E || o[10] !== B || o[11] !== F ? (i = E ? (0, d.jsxs)("div", {
                className: "flex h-full items-center justify-center gap-2 text-sm text-secondary",
                children: [(0, d.jsx)(p.a, {
                    className: "icon-sm"
                }), (0, d.jsx)(k.a, {
                    ...A.loading
                })]
            }) : (0, d.jsxs)("div", {
                "aria-hidden": !0,
                className: r[F],
                inert: !0,
                children: [u, null == B && ("default" === F || "response" === F) && (0, d.jsx)("div", {
                    className: "pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent"
                })]
            }), o[8] = u, o[9] = E, o[10] = B, o[11] = F, o[12] = i) : i = o[12], o[13] !== i || o[14] !== f ? (l = (0, d.jsx)("div", {
                className: "h-full",
                role: "img",
                "aria-label": f,
                children: i
            }), o[13] = i, o[14] = f, o[15] = l) : l = o[15], o[16] !== y || o[17] !== w || o[18] !== D || o[19] !== E ? (m = !E && null != w && (0, d.jsx)(t, {
                className: "absolute! end-2 top-2",
                eventLogger: y,
                expandedContentLoad: D,
                children: w
            }), o[16] = y, o[17] = w, o[18] = D, o[19] = E, o[20] = m) : m = o[20], o[21] !== J || o[22] !== l || o[23] !== m ? (n = (0, d.jsxs)("div", {
                className: J,
                children: [l, m]
            }), o[21] = J, o[22] = l, o[23] = m, o[24] = n) : n = o[24], n
        }

        function t(a) {
            let b, c, g, l, p, r, s, t, w, B, C, D, E, F, G, H, I = (0, e.c)(33),
                {
                    className: J,
                    children: K,
                    eventLogger: L,
                    expandedContentLoad: M
                } = a,
                N = (0, j.a)();
            I[0] === Symbol.for("react.memo_cache_sentinel") ? (b = {
                layer: "3136899520",
                parameter: "expand_share_preview"
            }, I[0] = b) : b = I[0];
            let O = (0, h.x)(q.b, b);
            if (I[1] !== L ? (c = () => {
                    L?.eligible()
                }, g = [L], I[1] = L, I[2] = c, I[3] = g) : (c = I[2], g = I[3]), (0, i.useEffect)(c, g), I[4] !== O || I[5] !== L ? (l = () => {
                    O && L?.shown()
                }, p = [O, L], I[4] = O, I[5] = L, I[6] = l, I[7] = p) : (l = I[6], p = I[7]), (0, i.useEffect)(l, p), !O) return null;
            I[8] !== N ? (r = N.formatMessage(A.expand), I[8] = N, I[9] = r) : r = I[9];
            let P = r;
            I[10] === Symbol.for("react.memo_cache_sentinel") ? (s = {
                "aria-describedby": void 0
            }, I[10] = s) : s = I[10], I[11] !== L ? (t = a => {
                a && L?.selected()
            }, I[11] = L, I[12] = t) : t = I[12], I[13] === Symbol.for("react.memo_cache_sentinel") ? (w = (0, d.jsx)(o.Q, {}), I[13] = w) : w = I[13], I[14] !== J || I[15] !== P ? (B = (0, d.jsx)(m.a, {
                className: J,
                color: "mapSurface",
                radius: "full",
                size: "inputIcon",
                "aria-label": P,
                type: "button",
                children: w
            }), I[14] = J, I[15] = P, I[16] = B) : B = I[16], I[17] !== P || I[18] !== B ? (C = (0, d.jsx)(f.a, {
                content: P,
                children: B
            }), I[17] = P, I[18] = B, I[19] = C) : C = I[19], I[20] === Symbol.for("react.memo_cache_sentinel") ? (D = (0, d.jsx)(n.f, {
                className: "sr-only",
                children: (0, d.jsx)(k.a, {
                    ...A.expandedTitle
                })
            }), I[20] = D) : D = I[20], I[21] !== N ? (E = N.formatMessage(A.expandedTitle), I[21] = N, I[22] = E) : E = I[22];
            let Q = "immediate" === M ? L?.loaded : void 0;
            return I[23] !== K || I[24] !== Q ? (F = (0, d.jsx)("fieldset", {
                disabled: !0,
                ref: z,
                onFocusCapture: u,
                onPointerDownCapture: x,
                onPointerUpCapture: x,
                onPointerMoveCapture: x,
                onPointerOverCapture: x,
                onPointerOutCapture: x,
                onMouseDownCapture: x,
                onMouseUpCapture: x,
                onMouseMoveCapture: x,
                onMouseOverCapture: x,
                onMouseOutCapture: x,
                onTouchStartCapture: x,
                onTouchMoveCapture: x,
                onTouchEndCapture: x,
                onWheelCapture: x,
                onKeyDownCapture: x,
                onKeyUpCapture: x,
                onContextMenuCapture: y,
                onDragStartCapture: y,
                onDoubleClickCapture: y,
                onClickCapture: y,
                onAuxClickCapture: y,
                onSubmitCapture: y,
                children: (0, d.jsx)(v, {
                    onLoaded: Q,
                    children: K
                })
            }), I[23] = K, I[24] = Q, I[25] = F) : F = I[25], I[26] !== E || I[27] !== F ? (G = (0, d.jsx)("div", {
                className: "max-h-[80dvh] overflow-auto overscroll-contain px-5 pt-12 pb-5",
                "aria-label": E,
                role: "region",
                tabIndex: 0,
                children: F
            }), I[26] = E, I[27] = F, I[28] = G) : G = I[28], I[29] !== C || I[30] !== G || I[31] !== t ? (H = (0, d.jsxs)(n.a, {
                size: "wide",
                variant: "chatgpt",
                backdrop: "modal",
                autoFocusCloseButton: !0,
                contentProps: s,
                onOpenChange: t,
                triggerContent: C,
                children: [D, G]
            }), I[29] = C, I[30] = G, I[31] = t, I[32] = H) : H = I[32], H
        }

        function u(a) {
            a.stopPropagation(), w(a.target) || a.currentTarget.parentElement?.focus({
                preventScroll: !0
            })
        }

        function v(a) {
            let b, c, f, g = (0, e.c)(5),
                {
                    children: h,
                    onLoaded: j
                } = a;
            return g[0] !== j ? (b = () => {
                j?.()
            }, c = [j], g[0] = j, g[1] = b, g[2] = c) : (b = g[1], c = g[2]), (0, i.useEffect)(b, c), g[3] !== h ? (f = (0, d.jsx)("div", {
                children: h
            }), g[3] = h, g[4] = f) : f = g[4], f
        }

        function w(a) {
            if (!a.matches("div, pre, section, article, ul, ol, table") || !a.matches(":not([role]), [role=region], [role=group], [role=table]")) return !1;
            let {
                overflowX: b,
                overflowY: c
            } = getComputedStyle(a);
            return [b, c].some(a => "auto" === a || "scroll" === a)
        }

        function x(a) {
            a.stopPropagation()
        }

        function y(a) {
            a.preventDefault(), a.stopPropagation()
        }

        function z(a) {
            let b = "dil-renderer, a[href], area[href], [tabindex], [contenteditable], summary, iframe, object, embed, audio[controls], video[controls]";

            function c(a) {
                a.matches("a[href], area[href]") && a.removeAttribute("href"), a.hasAttribute("contenteditable") && "false" !== a.getAttribute("contenteditable") && a.setAttribute("contenteditable", "false"), a.matches("iframe, object, embed") && a.setAttribute("inert", ""), "-1" === a.getAttribute("tabindex") || w(a) || a.setAttribute("tabindex", "-1")
            }

            function d(a) {
                a.matches(b) && c(a), a.querySelectorAll(b).forEach(c)
            }
            d(a);
            let e = new MutationObserver(a => {
                for (let e of a)
                    for (let a of ("attributes" === e.type && e.target instanceof Element && e.target.matches(b) && c(e.target), e.addedNodes)) a instanceof Element && d(a)
            });
            return e.observe(a, {
                subtree: !0,
                childList: !0,
                attributes: !0,
                attributeFilter: ["href", "tabindex", "contenteditable", "controls"]
            }), () => e.disconnect()
        }
        let A = (0, l.f)({
            expand: {
                id: "shareDialog.preview.expand",
                defaultMessage: "Expand preview"
            },
            expandedTitle: {
                id: "shareDialog.preview.expandedTitle",
                defaultMessage: "Share preview"
            },
            default: {
                id: "shareDialog.thread.previewLabel",
                defaultMessage: "Preview of the beginning of the shared chat"
            },
            image: {
                id: "shareDialog.image.previewLabel",
                defaultMessage: "Preview of the shared image"
            },
            loading: {
                id: "shareDialog.thread.previewLoading",
                defaultMessage: "Loading preview\u2026"
            },
            response: {
                id: "shareDialog.response.previewLabel",
                defaultMessage: "Preview of the shared response"
            }
        })
    })
};