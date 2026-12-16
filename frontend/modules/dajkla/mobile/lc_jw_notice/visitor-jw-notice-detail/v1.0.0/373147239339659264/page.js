const { ref, onMounted, openBlock, createElementBlock, createElementVNode, withModifiers, normalizeClass, createCommentVNode, Fragment, toDisplayString, createTextVNode, renderList  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "vp" };
const _hoisted_2 = { class: "vp-head" };
const _hoisted_3 = { class: "vp-wrap vp-head-in" };
const _hoisted_4 = { class: "vp-nav" };
const _hoisted_5 = { class: "vp-drop" };
const _hoisted_6 = { class: "vp-drop-menu" };
const _hoisted_7 = { class: "vp-drop" };
const _hoisted_8 = { class: "vp-drop-menu" };
const _hoisted_9 = {
  key: 0,
  class: "vp-mobile-nav"
};
const _hoisted_10 = { class: "vp-wrap vp-detail" };
const _hoisted_11 = { class: "vp-art" };
const _hoisted_12 = {
  class: "vp-meta",
  style: {"border":"none","padding":"0","margin":"0 0 10px"}
};
const _hoisted_13 = { class: "vp-meta" };
const _hoisted_14 = { class: "vp-fields" };
const _hoisted_15 = { class: "vp-field" };
const _hoisted_16 = { class: "vp-field" };
const _hoisted_17 = { class: "vp-field" };
const _hoisted_18 = { class: "vp-field" };
const _hoisted_19 = { class: "vp-content" };
const _hoisted_20 = ["href"];
const _hoisted_21 = {
  key: 1,
  class: "vp-content",
  style: {"color":"#9aa8bb"}
};
const _hoisted_22 = { class: "vp-side" };
const _hoisted_23 = { class: "vp-list" };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "t" };
const _hoisted_26 = {
  key: 0,
  class: "vp-row"
};
const _hoisted_27 = { class: "vp-foot" };
const _hoisted_28 = { class: "vp-wrap vp-foot-in" };
const _hoisted_29 = { class: "vp-foot-links" };

// --- Browser Console & Prototype Safeguards ---
const page = 'notice';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();



const menuOpen = ref(false);
const appId = (location.pathname.match(/^\/app\/([^/]+)/) || [])[1] || '';
const apiUrl = (p) => (window.__HC_API_URL__ ? window.__HC_API_URL__(p) : p);
function go(code, type) {
  const q = type ? ('?notice_type=' + encodeURIComponent(type)) : '';
  location.href = '/app/' + appId + '/portal/dynamic/lc_jw_notice/' + code + q;
}
function fmtDate(v) { return v ? String(v).slice(0, 10) : '-'; }
async function callService(code, body) {
  const resp = await fetch(apiUrl('/api/lc/data-service/' + code), {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-App-Id': appId },
    body: JSON.stringify(body || {})
  });
  const json = await resp.json();
  if (!json || json.code !== 200) throw new Error((json && json.msg) || '服务调用失败');
  return json.data;
}
function listOf(d) { if (Array.isArray(d)) return d; return (d && (d.rows || d.records)) || []; }

const route = useRoute();
const record = ref(null); const others = ref([]);
function plain(html) { return html ? String(html).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ') : ''; }
function openOther(n) { location.href = '/app/' + appId + '/portal/dynamic/lc_jw_notice/visitor-jw-notice-detail?id=' + n.id; }
onMounted(async () => {
  const id = route.query.id || (new URLSearchParams(location.search)).get('id') || '';
  if (id) {
    try { const d = await callService('visitor_jw_notice_detail', { id }); record.value = listOf(d)[0] || null; } catch (e) { record.value = null; }
  }
  try { others.value = listOf(await callService('visitor_jw_notice_list', { keyword: '', notice_type: '', page: 1, perPage: 6 })); } catch (e) { others.value = []; }
});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("a", {
          class: "vp-logo",
          href: "#",
          onClick: _cache[0] || (_cache[0] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
        }, [...(_cache[22] || (_cache[22] = [
          createElementVNode("span", { class: "vp-logo-mark" }, [
            createElementVNode("svg", {
              viewBox: "0 0 24 24",
              width: "26",
              height: "26"
            }, [
              createElementVNode("path", {
                d: "M12 3L2 8l10 5 10-5-10-5zm-6 8.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5l-6 3-6-3z",
                fill: "currentColor"
              })
            ])
          ], -1),
          createElementVNode("span", { class: "vp-logo-t" }, "高校教务管理处", -1)
        ]))]),
        createElementVNode("nav", _hoisted_4, [
          createElementVNode("a", {
            href: "#",
            class: normalizeClass({on: page==='home'}),
            onClick: _cache[1] || (_cache[1] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
          }, "首页", 2),
          createElementVNode("div", _hoisted_5, [
            createElementVNode("a", {
              href: "#",
              class: normalizeClass({on: page==='notice'}),
              onClick: _cache[2] || (_cache[2] = withModifiers($event => (go('visitor-jw-notice')), ["prevent"]))
            }, "教务通知 ▾", 2),
            createElementVNode("div", _hoisted_6, [
              createElementVNode("a", {
                href: "#",
                onClick: _cache[3] || (_cache[3] = withModifiers($event => (go('visitor-jw-notice')), ["prevent"]))
              }, "全部通知"),
              createElementVNode("a", {
                href: "#",
                onClick: _cache[4] || (_cache[4] = withModifiers($event => (go('visitor-jw-notice','教务通知')), ["prevent"]))
              }, "教务通知"),
              createElementVNode("a", {
                href: "#",
                onClick: _cache[5] || (_cache[5] = withModifiers($event => (go('visitor-jw-notice','考试安排')), ["prevent"]))
              }, "考试安排"),
              createElementVNode("a", {
                href: "#",
                onClick: _cache[6] || (_cache[6] = withModifiers($event => (go('visitor-jw-notice','选课通知')), ["prevent"]))
              }, "选课通知")
            ])
          ]),
          createElementVNode("div", _hoisted_7, [
            _cache[23] || (_cache[23] = createElementVNode("a", { href: "#" }, "公开公示 ▾", -1)),
            createElementVNode("div", _hoisted_8, [
              createElementVNode("a", {
                href: "#",
                onClick: _cache[7] || (_cache[7] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
              }, "评奖评优"),
              createElementVNode("a", {
                href: "#",
                onClick: _cache[8] || (_cache[8] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
              }, "学籍处理"),
              createElementVNode("a", {
                href: "#",
                onClick: _cache[9] || (_cache[9] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
              }, "收费公示")
            ])
          ]),
          createElementVNode("a", {
            href: "#",
            onClick: _cache[10] || (_cache[10] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
          }, "办事指南"),
          createElementVNode("a", {
            href: "#",
            onClick: _cache[11] || (_cache[11] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
          }, "常见问题")
        ]),
        createElementVNode("button", {
          class: "vp-menu-btn",
          onClick: _cache[12] || (_cache[12] = $event => (menuOpen.value = !menuOpen.value))
        }, "☰")
      ]),
      (menuOpen.value)
        ? (openBlock(), createElementBlock("div", _hoisted_9, [
            createElementVNode("a", {
              href: "#",
              onClick: _cache[13] || (_cache[13] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
            }, "首页"),
            createElementVNode("a", {
              href: "#",
              onClick: _cache[14] || (_cache[14] = withModifiers($event => (go('visitor-jw-notice')), ["prevent"]))
            }, "教务通知"),
            createElementVNode("a", {
              href: "#",
              onClick: _cache[15] || (_cache[15] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
            }, "公开公示"),
            createElementVNode("a", {
              href: "#",
              onClick: _cache[16] || (_cache[16] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
            }, "办事指南"),
            createElementVNode("a", {
              href: "#",
              onClick: _cache[17] || (_cache[17] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
            }, "常见问题")
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("div", _hoisted_10, [
      createElementVNode("article", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          createElementVNode("a", {
            href: "#",
            style: {"color":"#1f6feb","text-decoration":"none"},
            onClick: _cache[18] || (_cache[18] = withModifiers($event => (go('visitor-jw-notice')), ["prevent"]))
          }, "← 返回通知列表")
        ]),
        (record.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createElementVNode("h1", null, toDisplayString(record.value.notice_title), 1),
              createElementVNode("div", _hoisted_13, [
                createElementVNode("span", null, toDisplayString(record.value.notice_type), 1),
                createElementVNode("span", null, toDisplayString(record.value.publish_dept), 1),
                createElementVNode("span", null, toDisplayString(fmtDate(record.value.publish_time)), 1)
              ]),
              createElementVNode("div", _hoisted_14, [
                createElementVNode("div", _hoisted_15, [
                  _cache[24] || (_cache[24] = createElementVNode("b", null, "公告编号", -1)),
                  createElementVNode("span", null, toDisplayString(record.value.notice_no), 1)
                ]),
                createElementVNode("div", _hoisted_16, [
                  _cache[25] || (_cache[25] = createElementVNode("b", null, "公开范围", -1)),
                  createElementVNode("span", null, toDisplayString(record.value.open_scope), 1)
                ]),
                createElementVNode("div", _hoisted_17, [
                  _cache[26] || (_cache[26] = createElementVNode("b", null, "发布部门", -1)),
                  createElementVNode("span", null, toDisplayString(record.value.publish_dept), 1)
                ]),
                createElementVNode("div", _hoisted_18, [
                  _cache[27] || (_cache[27] = createElementVNode("b", null, "发布时间", -1)),
                  createElementVNode("span", null, toDisplayString(fmtDate(record.value.publish_time)), 1)
                ])
              ]),
              createElementVNode("div", _hoisted_19, toDisplayString(plain(record.value.content) || record.value.summary_text || '暂无正文'), 1),
              (record.value.attachment)
                ? (openBlock(), createElementBlock("a", {
                    key: 0,
                    class: "vp-attach",
                    href: record.value.attachment,
                    target: "_blank"
                  }, [...(_cache[28] || (_cache[28] = [
                    createElementVNode("svg", {
                      viewBox: "0 0 24 24",
                      width: "16",
                      height: "16"
                    }, [
                      createElementVNode("path", {
                        d: "M16 6v9a4 4 0 01-8 0V5a2 2 0 014 0v9a1 1 0 01-2 0V6H8v8a3 3 0 006 0V6h-2z",
                        fill: "currentColor"
                      })
                    ], -1),
                    createTextVNode(" 查看附件 ", -1)
                  ]))], 8, _hoisted_20))
                : createCommentVNode("", true)
            ], 64))
          : (openBlock(), createElementBlock("div", _hoisted_21, "未找到该通知，或该通知已下线。"))
      ]),
      createElementVNode("aside", _hoisted_22, [
        createElementVNode("div", _hoisted_23, [
          _cache[30] || (_cache[30] = createElementVNode("div", { class: "vp-list-h" }, [
            createElementVNode("b", null, "最新通知")
          ], -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(others.value, (n) => {
            return (openBlock(), createElementBlock("a", {
              key: n.id,
              class: "vp-row",
              href: "#",
              onClick: withModifiers($event => (openOther(n)), ["prevent"])
            }, [
              createElementVNode("span", _hoisted_25, toDisplayString(n.notice_title), 1)
            ], 8, _hoisted_24))
          }), 128)),
          (!others.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_26, [...(_cache[29] || (_cache[29] = [
                createElementVNode("span", { class: "t" }, "暂无其它通知", -1)
              ]))]))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_27, [
      createElementVNode("div", _hoisted_28, [
        _cache[31] || (_cache[31] = createElementVNode("div", null, [
          createElementVNode("div", { class: "vp-foot-t" }, "高校教务管理处"),
          createElementVNode("p", null, "学籍 · 排课 · 选课 · 成绩 · 考务 · 毕业 · 质量评价 · 教务服务")
        ], -1)),
        createElementVNode("div", _hoisted_29, [
          createElementVNode("a", {
            href: "#",
            onClick: _cache[19] || (_cache[19] = withModifiers($event => (go('visitor-jw-notice')), ["prevent"]))
          }, "教务通知"),
          createElementVNode("a", {
            href: "#",
            onClick: _cache[20] || (_cache[20] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
          }, "办事指南"),
          createElementVNode("a", {
            href: "#",
            onClick: _cache[21] || (_cache[21] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
          }, "常见问题")
        ]),
        _cache[32] || (_cache[32] = createElementVNode("div", { class: "vp-foot-c" }, "© 2026 高校教务管理处 · 信息公开范围以页面标注为准", -1))
      ])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8fddb208"]]);

export { Page, Page as default };
