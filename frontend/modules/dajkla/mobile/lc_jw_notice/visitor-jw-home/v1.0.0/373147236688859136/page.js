const { ref, onMounted, openBlock, createElementBlock, createElementVNode, withModifiers, normalizeClass, createCommentVNode, createTextVNode, Fragment, renderList, toDisplayString  } = window.__HC_VUE__ || {};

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
const _hoisted_10 = { class: "vp-hero" };
const _hoisted_11 = { class: "vp-wrap vp-hero-in" };
const _hoisted_12 = { class: "vp-hero-btns" };
const _hoisted_13 = { class: "vp-hero-side" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { key: 0 };
const _hoisted_16 = { class: "vp-section" };
const _hoisted_17 = { class: "vp-wrap" };
const _hoisted_18 = { class: "vp-sec-head" };
const _hoisted_19 = { class: "vp-cards" };
const _hoisted_20 = ["onClick"];
const _hoisted_21 = { class: "tag" };
const _hoisted_22 = { class: "d" };
const _hoisted_23 = {
  key: 0,
  class: "vp-card"
};
const _hoisted_24 = { class: "vp-section alt" };
const _hoisted_25 = { class: "vp-wrap" };
const _hoisted_26 = { class: "vp-split" };
const _hoisted_27 = { class: "vp-list" };
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "t" };
const _hoisted_30 = { class: "d" };
const _hoisted_31 = {
  key: 0,
  class: "vp-row"
};
const _hoisted_32 = { id: "guides" };
const _hoisted_33 = {
  class: "vp-grid3",
  style: {"grid-template-columns":"1fr 1fr"}
};
const _hoisted_34 = { class: "vp-section" };
const _hoisted_35 = { class: "vp-wrap" };
const _hoisted_36 = { class: "vp-faq" };
const _hoisted_37 = {
  key: 0,
  class: "vp-guide"
};
const _hoisted_38 = { class: "vp-foot" };
const _hoisted_39 = { class: "vp-wrap vp-foot-in" };
const _hoisted_40 = { class: "vp-foot-links" };

// --- Browser Console & Prototype Safeguards ---
const page = 'home';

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

const notices = ref([]), guides = ref([]), publics = ref([]), faqs = ref([]);
function openNotice(n) { location.href = '/app/' + appId + '/portal/dynamic/lc_jw_notice/visitor-jw-notice-detail?id=' + n.id; }
function scrollTo(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
onMounted(async () => {
  try { notices.value = listOf(await callService('visitor_jw_notice_list', { keyword: '', notice_type: '', page: 1, perPage: 20 })); } catch (e) { notices.value = []; }
  try { guides.value = listOf(await callService('visitor_jw_guide_list', {})); } catch (e) { guides.value = []; }
  try { publics.value = listOf(await callService('visitor_jw_public_list', {})); } catch (e) { publics.value = []; }
  try { faqs.value = listOf(await callService('visitor_jw_faq_list', {})); } catch (e) { faqs.value = []; }
});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("a", {
          class: "vp-logo",
          href: "#",
          onClick: _cache[0] || (_cache[0] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
        }, [...(_cache[24] || (_cache[24] = [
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
            _cache[25] || (_cache[25] = createElementVNode("a", { href: "#" }, "公开公示 ▾", -1)),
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
    createElementVNode("section", _hoisted_10, [
      _cache[31] || (_cache[31] = createElementVNode("div", { class: "vp-hero-grid" }, null, -1)),
      createElementVNode("div", _hoisted_11, [
        createElementVNode("div", null, [
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "vp-hero-tag" }, "高校教务 · 一站式服务", -1)),
          _cache[27] || (_cache[27] = createElementVNode("h1", null, [
            createTextVNode("让每一次选课、考试与毕业"),
            createElementVNode("br"),
            createTextVNode("都有据可查、有迹可循")
          ], -1)),
          _cache[28] || (_cache[28] = createElementVNode("p", null, "学籍、教学计划、排课、选课、成绩、考务、毕业与教学质量评价在同一条数据链上运行。师生可在线查询教务通知、办事指南与公开公示，按流程自助办理。", -1)),
          createElementVNode("div", _hoisted_12, [
            createElementVNode("a", {
              class: "vp-btn vp-btn-primary",
              href: "#",
              onClick: _cache[18] || (_cache[18] = withModifiers($event => (go('visitor-jw-notice')), ["prevent"]))
            }, "查看教务通知"),
            createElementVNode("a", {
              class: "vp-btn vp-btn-ghost",
              href: "#",
              onClick: _cache[19] || (_cache[19] = withModifiers($event => (scrollTo('guides')), ["prevent"]))
            }, "办事指南")
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_13, [
        _cache[30] || (_cache[30] = createElementVNode("h4", null, "最新发布", -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList(notices.value.slice(0,3), (n) => {
          return (openBlock(), createElementBlock("a", {
            key: n.id,
            href: "#",
            onClick: withModifiers($event => (openNotice(n)), ["prevent"])
          }, [
            createElementVNode("span", null, toDisplayString(n.notice_title), 1),
            createElementVNode("span", null, toDisplayString(fmtDate(n.publish_time)), 1)
          ], 8, _hoisted_14))
        }), 128)),
        (!notices.value.length)
          ? (openBlock(), createElementBlock("a", _hoisted_15, [...(_cache[29] || (_cache[29] = [
              createElementVNode("span", null, "暂无公开通知", -1),
              createElementVNode("span", null, "-", -1)
            ]))]))
          : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("section", _hoisted_16, [
      createElementVNode("div", _hoisted_17, [
        createElementVNode("div", _hoisted_18, [
          _cache[32] || (_cache[32] = createElementVNode("div", null, [
            createElementVNode("h2", null, "教务通知"),
            createElementVNode("p", null, "考试安排、选课通知与学籍通知集中发布")
          ], -1)),
          createElementVNode("a", {
            class: "vp-more",
            href: "#",
            onClick: _cache[20] || (_cache[20] = withModifiers($event => (go('visitor-jw-notice')), ["prevent"]))
          }, "全部通知 →")
        ]),
        createElementVNode("div", _hoisted_19, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(notices.value.slice(0,4), (n) => {
            return (openBlock(), createElementBlock("article", {
              key: n.id,
              class: "vp-card",
              onClick: $event => (openNotice(n))
            }, [
              createElementVNode("span", _hoisted_21, toDisplayString(n.notice_type), 1),
              createElementVNode("h3", null, toDisplayString(n.notice_title), 1),
              createElementVNode("p", null, toDisplayString(n.summary_text || '点击查看通知详情'), 1),
              createElementVNode("div", _hoisted_22, toDisplayString(fmtDate(n.publish_time)) + " · " + toDisplayString(n.publish_dept), 1)
            ], 8, _hoisted_20))
          }), 128)),
          (!notices.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_23, [...(_cache[33] || (_cache[33] = [
                createElementVNode("h3", null, "暂无公开通知", -1),
                createElementVNode("p", null, "通知发布后将在此展示", -1)
              ]))]))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_24, [
      createElementVNode("div", _hoisted_25, [
        createElementVNode("div", _hoisted_26, [
          createElementVNode("div", null, [
            _cache[35] || (_cache[35] = createElementVNode("div", { class: "vp-sec-head" }, [
              createElementVNode("div", null, [
                createElementVNode("h2", null, "公开公示"),
                createElementVNode("p", null, "评奖评优、学籍处理与收费信息")
              ])
            ], -1)),
            createElementVNode("div", _hoisted_27, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(publics.value, (p) => {
                return (openBlock(), createElementBlock("a", {
                  key: p.id,
                  class: "vp-row",
                  href: "#",
                  onClick: withModifiers($event => (openNotice(p)), ["prevent"])
                }, [
                  createElementVNode("span", _hoisted_29, toDisplayString(p.public_title), 1),
                  createElementVNode("span", _hoisted_30, toDisplayString(fmtDate(p.start_date)), 1)
                ], 8, _hoisted_28))
              }), 128)),
              (!publics.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_31, [...(_cache[34] || (_cache[34] = [
                    createElementVNode("span", { class: "t" }, "暂无公示中信息", -1)
                  ]))]))
                : createCommentVNode("", true)
            ])
          ]),
          createElementVNode("div", _hoisted_32, [
            _cache[36] || (_cache[36] = createElementVNode("div", { class: "vp-sec-head" }, [
              createElementVNode("div", null, [
                createElementVNode("h2", null, "办事指南"),
                createElementVNode("p", null, "材料、流程、地点一次看清")
              ])
            ], -1)),
            createElementVNode("div", _hoisted_33, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(guides.value.slice(0,4), (g) => {
                return (openBlock(), createElementBlock("div", {
                  key: g.id,
                  class: "vp-guide"
                }, [
                  createElementVNode("h4", null, toDisplayString(g.guide_name), 1),
                  createElementVNode("p", null, toDisplayString(g.service_item) + " · " + toDisplayString(g.place || '教务处服务大厅'), 1)
                ]))
              }), 128))
            ])
          ])
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_34, [
      createElementVNode("div", _hoisted_35, [
        _cache[38] || (_cache[38] = createElementVNode("div", { class: "vp-sec-head" }, [
          createElementVNode("div", null, [
            createElementVNode("h2", null, "常见问题"),
            createElementVNode("p", null, "学籍、选课、成绩、考试与毕业高频问答")
          ])
        ], -1)),
        createElementVNode("div", _hoisted_36, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(faqs.value.slice(0,6), (f) => {
            return (openBlock(), createElementBlock("details", {
              key: f.id
            }, [
              createElementVNode("summary", null, toDisplayString(f.faq_title), 1),
              createElementVNode("p", null, toDisplayString(f.answer), 1)
            ]))
          }), 128)),
          (!faqs.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_37, [...(_cache[37] || (_cache[37] = [
                createElementVNode("p", null, "暂无公开问答", -1)
              ]))]))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_38, [
      createElementVNode("div", _hoisted_39, [
        _cache[39] || (_cache[39] = createElementVNode("div", null, [
          createElementVNode("div", { class: "vp-foot-t" }, "高校教务管理处"),
          createElementVNode("p", null, "学籍 · 排课 · 选课 · 成绩 · 考务 · 毕业 · 质量评价 · 教务服务")
        ], -1)),
        createElementVNode("div", _hoisted_40, [
          createElementVNode("a", {
            href: "#",
            onClick: _cache[21] || (_cache[21] = withModifiers($event => (go('visitor-jw-notice')), ["prevent"]))
          }, "教务通知"),
          createElementVNode("a", {
            href: "#",
            onClick: _cache[22] || (_cache[22] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
          }, "办事指南"),
          createElementVNode("a", {
            href: "#",
            onClick: _cache[23] || (_cache[23] = withModifiers($event => (go('visitor-jw-home')), ["prevent"]))
          }, "常见问题")
        ]),
        _cache[40] || (_cache[40] = createElementVNode("div", { class: "vp-foot-c" }, "© 2026 高校教务管理处 · 信息公开范围以页面标注为准", -1))
      ])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-2b2847c8"]]);

export { Page, Page as default };
