const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, withModifiers, normalizeClass, createCommentVNode, withDirectives, withKeys, vModelText, Fragment, renderList, toDisplayString, vModelSelect, nextTick  } = window.__HC_VUE__ || {};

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
const _hoisted_10 = { class: "vp-wrap vp-channel" };
const _hoisted_11 = { class: "vp-filter" };
const _hoisted_12 = ["value"];
const _hoisted_13 = { class: "vp-cat" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "vp-nlist" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "top" };
const _hoisted_18 = { class: "tag" };
const _hoisted_19 = {
  class: "d",
  style: {"font-size":"12px","color":"#9aa8bb","margin-top":"10px"}
};
const _hoisted_20 = {
  key: 0,
  class: "vp-news"
};
const _hoisted_21 = { class: "vp-pager" };
const _hoisted_22 = ["disabled"];
const _hoisted_23 = ["disabled"];
const _hoisted_24 = { class: "vp-foot" };
const _hoisted_25 = { class: "vp-wrap vp-foot-in" };
const _hoisted_26 = { class: "vp-foot-links" };

// --- Browser Console & Prototype Safeguards ---
const page = 'notice';
const pageSize = 10;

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


const types = ['教务通知', '考试安排', '选课通知', '学籍通知', '其他'];
const rows = ref([]); const total = ref(0); const pageNo = ref(1); const query = reactive({ keyword: '', notice_type: (new URLSearchParams(location.search)).get('notice_type') || '' });
const totalPages = ref(1);
async function load() {
  try {
    const d = await callService('visitor_jw_notice_list', { keyword: query.keyword || '', notice_type: query.notice_type || '', page: pageNo.value, perPage: pageSize });
    rows.value = listOf(d); total.value = (d && d.total) || rows.value.length;
    totalPages.value = Math.max(1, Math.ceil(total.value / pageSize));
  } catch (e) { rows.value = []; total.value = 0; totalPages.value = 1; }
}
function reload() { pageNo.value = 1; load(); }
function pickType(t) { query.notice_type = t; reload(); }
function turn(step) { pageNo.value = Math.min(Math.max(1, pageNo.value + step), totalPages.value); load(); nextTick(() => window.scrollTo({ top: 0, behavior: 'smooth' })); }
function openDetail(n) { location.href = '/app/' + appId + '/portal/dynamic/lc_jw_notice/visitor-jw-notice-detail?id=' + n.id; }
onMounted(load);

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("a", {
          class: "vp-logo",
          href: "#",
          onClick: _cache[0] || (_cache[0] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
        }, [...(_cache[26] || (_cache[26] = [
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
            _cache[27] || (_cache[27] = createElementVNode("a", { href: "#" }, "公开公示 ▾", -1)),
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
    _cache[33] || (_cache[33] = createElementVNode("section", { class: "vp-banner" }, [
      createElementVNode("div", { class: "vp-wrap" }, [
        createElementVNode("h1", null, "教务通知"),
        createElementVNode("p", null, "考试安排、选课通知、学籍通知与教务公告，面向师生与社会公开")
      ])
    ], -1)),
    createElementVNode("div", _hoisted_10, [
      createElementVNode("aside", _hoisted_11, [
        _cache[29] || (_cache[29] = createElementVNode("h4", null, "筛选", -1)),
        withDirectives(createElementVNode("input", {
          "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((query.keyword) = $event)),
          placeholder: "输入标题关键词",
          onKeyup: withKeys(reload, ["enter"])
        }, null, 544), [
          [vModelText, query.keyword]
        ]),
        withDirectives(createElementVNode("select", {
          "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((query.notice_type) = $event)),
          onChange: reload
        }, [
          _cache[28] || (_cache[28] = createElementVNode("option", { value: "" }, "全部类型", -1)),
          (openBlock(), createElementBlock(Fragment, null, renderList(types, (t) => {
            return createElementVNode("option", {
              key: t,
              value: t
            }, toDisplayString(t), 9, _hoisted_12)
          }), 64))
        ], 544), [
          [vModelSelect, query.notice_type]
        ]),
        createElementVNode("button", { onClick: reload }, "查询"),
        createElementVNode("div", _hoisted_13, [
          createElementVNode("a", {
            class: normalizeClass({on: !query.notice_type}),
            onClick: _cache[20] || (_cache[20] = $event => (pickType('')))
          }, "全部", 2),
          (openBlock(), createElementBlock(Fragment, null, renderList(types, (t) => {
            return createElementVNode("a", {
              key: t,
              class: normalizeClass({on: query.notice_type===t}),
              onClick: $event => (pickType(t))
            }, toDisplayString(t), 11, _hoisted_14)
          }), 64))
        ])
      ]),
      createElementVNode("main", null, [
        createElementVNode("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (n) => {
            return (openBlock(), createElementBlock("article", {
              key: n.id,
              class: "vp-news",
              onClick: $event => (openDetail(n))
            }, [
              createElementVNode("div", _hoisted_17, [
                createElementVNode("span", _hoisted_18, toDisplayString(n.notice_type), 1),
                createElementVNode("span", null, toDisplayString(fmtDate(n.publish_time)), 1)
              ]),
              createElementVNode("h3", null, toDisplayString(n.notice_title), 1),
              createElementVNode("p", null, toDisplayString(n.summary_text || '点击查看通知详情'), 1),
              createElementVNode("div", _hoisted_19, toDisplayString(n.publish_dept), 1)
            ], 8, _hoisted_16))
          }), 128)),
          (!rows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_20, [...(_cache[30] || (_cache[30] = [
                createElementVNode("h3", null, "暂无符合条件的数据", -1),
                createElementVNode("p", null, "换一个关键词或类型试试", -1)
              ]))]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_21, [
          createElementVNode("button", {
            disabled: pageNo.value<=1,
            onClick: _cache[21] || (_cache[21] = $event => (turn(-1)))
          }, "上一页", 8, _hoisted_22),
          createElementVNode("span", null, "第 " + toDisplayString(pageNo.value) + " / " + toDisplayString(totalPages.value) + " 页 · 共 " + toDisplayString(total.value) + " 条", 1),
          createElementVNode("button", {
            disabled: pageNo.value>=totalPages.value,
            onClick: _cache[22] || (_cache[22] = $event => (turn(1)))
          }, "下一页", 8, _hoisted_23)
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_24, [
      createElementVNode("div", _hoisted_25, [
        _cache[31] || (_cache[31] = createElementVNode("div", null, [
          createElementVNode("div", { class: "vp-foot-t" }, "高校教务管理处"),
          createElementVNode("p", null, "学籍 · 排课 · 选课 · 成绩 · 考务 · 毕业 · 质量评价 · 教务服务")
        ], -1)),
        createElementVNode("div", _hoisted_26, [
          createElementVNode("a", {
            href: "#",
            onClick: _cache[23] || (_cache[23] = withModifiers($event => (go('visitor-jw-notice')), ["prevent"]))
          }, "教务通知"),
          createElementVNode("a", {
            href: "#",
            onClick: _cache[24] || (_cache[24] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
          }, "办事指南"),
          createElementVNode("a", {
            href: "#",
            onClick: _cache[25] || (_cache[25] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
          }, "常见问题")
        ]),
        _cache[32] || (_cache[32] = createElementVNode("div", { class: "vp-foot-c" }, "© 2026 高校教务管理处 · 信息公开范围以页面标注为准", -1))
      ])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8e530163"]]);

export { Page, Page as default };
