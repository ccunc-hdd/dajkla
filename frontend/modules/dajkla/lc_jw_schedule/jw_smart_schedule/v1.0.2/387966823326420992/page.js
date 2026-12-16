const { reactive, ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, createVNode, Transition, withCtx, withDirectives, Fragment, renderList, vModelSelect, vModelText, createCommentVNode, normalizeClass, normalizeStyle, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "ss-page" };
const _hoisted_2 = { class: "ss-top" };
const _hoisted_3 = { class: "ss-top-left" };
const _hoisted_4 = { class: "ss-chips" };
const _hoisted_5 = { class: "chip" };
const _hoisted_6 = { class: "chip" };
const _hoisted_7 = { class: "chip" };
const _hoisted_8 = { class: "chip" };
const _hoisted_9 = { class: "chip" };
const _hoisted_10 = { class: "ss-top-actions" };
const _hoisted_11 = {
  key: 0,
  class: "ss-more"
};
const _hoisted_12 = { class: "more-head" };
const _hoisted_13 = { class: "rule-grid" };
const _hoisted_14 = { class: "rule-item" };
const _hoisted_15 = ["value"];
const _hoisted_16 = { class: "rule-item" };
const _hoisted_17 = { class: "rule-item" };
const _hoisted_18 = { class: "time-pair" };
const _hoisted_19 = { class: "rule-item" };
const _hoisted_20 = { class: "time-pair" };
const _hoisted_21 = { class: "rule-item" };
const _hoisted_22 = { class: "time-pair" };
const _hoisted_23 = { class: "rule-item" };
const _hoisted_24 = { class: "rule-item" };
const _hoisted_25 = { class: "rule-item" };
const _hoisted_26 = { class: "rule-item" };
const _hoisted_27 = { class: "more-foot" };
const _hoisted_28 = ["disabled"];
const _hoisted_29 = { class: "ss-body" };
const _hoisted_30 = { class: "ss-tree" };
const _hoisted_31 = { class: "tree-head" };
const _hoisted_32 = { class: "tree-scroll" };
const _hoisted_33 = ["onClick"];
const _hoisted_34 = { class: "grade-arrow" };
const _hoisted_35 = { class: "grade-name" };
const _hoisted_36 = {
  key: 0,
  class: "class-list"
};
const _hoisted_37 = ["onClick"];
const _hoisted_38 = { class: "class-name" };
const _hoisted_39 = { class: "class-major" };
const _hoisted_40 = {
  key: 0,
  class: "tree-empty"
};
const _hoisted_41 = { class: "ss-main" };
const _hoisted_42 = { class: "ss-main-head" };
const _hoisted_43 = { class: "main-title" };
const _hoisted_44 = { class: "ss-grid-wrap" };
const _hoisted_45 = { class: "ss-grid" };
const _hoisted_46 = { class: "grid-row grid-head-row" };
const _hoisted_47 = { class: "grid-sec" };
const _hoisted_48 = {
  key: 0,
  class: "cell-empty"
};
const _hoisted_49 = {
  key: 0,
  class: "grid-empty"
};
const _hoisted_50 = {
  key: 1,
  class: "grid-loading"
};
const _hoisted_51 = { class: "dialog" };
const _hoisted_52 = { class: "dialog-actions" };
const _hoisted_53 = ["disabled"];

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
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


const days = ['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日'];
const terms = ['2025-2026-1', '2025-2026-2', '2026-2027-1', '2026-2027-2'];
const sections = [
  { key: 'morning', label: '上午', periods: ['第1-2节', '第3-4节'] },
  { key: 'afternoon', label: '下午', periods: ['第5-6节', '第7-8节'] },
  { key: 'evening', label: '晚上', periods: ['第9-10节'] }
];
const DEFAULT_RULES = {
  id: '', rule_no: '', term: '2025-2026-1',
  morning_start: '08:00', morning_end: '12:00',
  afternoon_start: '14:00', afternoon_end: '18:00',
  evening_start: '19:00', evening_end: '21:30',
  max_daily: 6, avoid_weekend: '是', teacher_check: '是', room_check: '是', gap_minutes: 10
};

const rules = reactive({ ...DEFAULT_RULES });
const grades = ref([]);
const currentClass = ref('');
const gridRows = ref([]);
const moreOpen = ref(false);
const confirmOpen = ref(false);
const generating = ref(false);
const saving = ref(false);
const gridLoading = ref(false);
const treeLoading = ref(false);
const toast = ref('');
const toastType = ref('ok');
let toastTimer = null;

const classTotal = computed(() => grades.value.reduce((n, g) => n + g.classes.length, 0));

function call(url, data) {
  return request({ url, method: 'post', data: data || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}
function showToast(msg, type) {
  toast.value = msg;
  toastType.value = type || 'ok';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.value = ''; }, 2600);
}

async function loadRules() {
  try {
    const data = await call('/api/lc/data-service/jw_smart_schedule_rules', {});
    const row = Array.isArray(data) ? data[0] : data;
    if (row && row.id) {
      Object.keys(DEFAULT_RULES).forEach((k) => {
        if (row[k] !== undefined && row[k] !== null) rules[k] = row[k];
      });
    }
  } catch (e) {
    showToast('排课规则读取失败，已使用默认规则', 'warn');
  }
}

async function loadTree() {
  treeLoading.value = true;
  try {
    const data = await call('/api/lc/data-service/jw_smart_schedule_tree', {});
    const list = Array.isArray(data) ? data : (data && data.rows) || [];
    const map = new Map();
    list.forEach((item) => {
      if (!map.has(item.grade)) map.set(item.grade, { grade: item.grade, open: false, classes: [] });
      map.get(item.grade).classes.push(item);
    });
    const arr = Array.from(map.values()).sort((a, b) => String(a.grade).localeCompare(String(b.grade), 'zh'));
    if (arr.length) {
      arr[0].open = true;
      currentClass.value = arr[0].classes[0].class_name;
    }
    grades.value = arr;
    if (currentClass.value) await loadGrid();
  } catch (e) {
    grades.value = [];
    showToast('班级数据加载失败', 'warn');
  } finally {
    treeLoading.value = false;
  }
}

async function loadGrid() {
  if (!currentClass.value) return
  gridLoading.value = true;
  try {
    const data = await call('/api/lc/data-service/jw_smart_schedule_grid', { class_name: currentClass.value });
    gridRows.value = Array.isArray(data) ? data : (data && data.rows) || [];
  } catch (e) {
    gridRows.value = [];
    showToast('课表加载失败，请重试', 'warn');
  } finally {
    gridLoading.value = false;
  }
}

function toggleGrade(g) { g.open = !g.open; }
function pickClass(c) {
  if (c.class_name === currentClass.value) return
  currentClass.value = c.class_name;
  loadGrid();
}
function cell(day, secKey) {
  const sec = sections.find((s) => s.key === secKey);
  return gridRows.value.filter((r) => r.weekday === day && sec.periods.includes(r.period))
}
function courseStyle(name) {
  const palette = [
    ['#eaf2ff', '#1f6feb'], ['#e6fcf5', '#0ca678'], ['#fff4e6', '#e8590c'],
    ['#f3f0ff', '#5f3dc4'], ['#e7f5ff', '#1971c2'], ['#fff0f6', '#c2255c']
  ];
  let hash = 0;
  String(name || '').split('').forEach((ch) => { hash = (hash * 31 + ch.charCodeAt(0)) % 997; });
  const p = palette[hash % palette.length];
  return { background: p[0], color: p[1], borderColor: p[0] }
}

function openConfirm() {
  if (!currentClass.value) { showToast('请先选择班级', 'warn'); return }
  confirmOpen.value = true;
}
function closeConfirm() { if (!generating.value) confirmOpen.value = false; }

async function doGenerate() {
  if (generating.value) return
  generating.value = true;
  try {
    await call('/api/lc/data-service/jw_smart_schedule_clear', { class_name: currentClass.value });
    await call('/api/lc/data-service/jw_smart_schedule_generate', {
      class_name: currentClass.value,
      term: rules.term
    });
    confirmOpen.value = false;
    await loadGrid();
    if (!gridRows.value.length) {
      showToast('课程资源为空，未能生成课表', 'warn');
    } else {
      showToast('课表已重新生成');
    }
  } catch (e) {
    showToast('生成失败，请检查课程与规则配置', 'warn');
  } finally {
    generating.value = false;
  }
}

async function saveRules() {
  if (!rules.id) { showToast('未找到排课规则配置', 'warn'); return }
  saving.value = true;
  try {
    await call('/api/lc/data-service/jw_smart_schedule_save_rule', {
      id: rules.id,
      term: rules.term,
      morning_start: rules.morning_start,
      morning_end: rules.morning_end,
      afternoon_start: rules.afternoon_start,
      afternoon_end: rules.afternoon_end,
      evening_start: rules.evening_start,
      evening_end: rules.evening_end,
      max_daily: rules.max_daily,
      avoid_weekend: rules.avoid_weekend,
      teacher_check: rules.teacher_check,
      room_check: rules.room_check,
      gap_minutes: rules.gap_minutes
    });
    await loadRules();
    showToast('排课规则已保存');
  } catch (e) {
    showToast('规则保存失败，请重试', 'warn');
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  await loadRules();
  await loadTree();
});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[20] || (_cache[20] = createElementVNode("div", { class: "ss-title" }, [
          createTextVNode("智能排课"),
          createElementVNode("span", null, "初始化课表")
        ], -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, [
            _cache[15] || (_cache[15] = createTextVNode("学期", -1)),
            createElementVNode("b", null, toDisplayString(rules.term), 1)
          ]),
          createElementVNode("span", _hoisted_6, [
            _cache[16] || (_cache[16] = createTextVNode("每天最多", -1)),
            createElementVNode("b", null, toDisplayString(rules.max_daily) + " 门", 1)
          ]),
          createElementVNode("span", _hoisted_7, [
            _cache[17] || (_cache[17] = createTextVNode("周末", -1)),
            createElementVNode("b", null, toDisplayString(rules.avoid_weekend === '是' ? '不排课' : '可排课'), 1)
          ]),
          createElementVNode("span", _hoisted_8, [
            _cache[18] || (_cache[18] = createTextVNode("教师冲突", -1)),
            createElementVNode("b", null, toDisplayString(rules.teacher_check === '是' ? '校验' : '忽略'), 1)
          ]),
          createElementVNode("span", _hoisted_9, [
            _cache[19] || (_cache[19] = createTextVNode("教室冲突", -1)),
            createElementVNode("b", null, toDisplayString(rules.room_check === '是' ? '校验' : '忽略'), 1)
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("button", {
          class: "btn primary",
          onClick: openConfirm
        }, "一键生成课表"),
        createElementVNode("button", {
          class: "btn ghost",
          onClick: _cache[0] || (_cache[0] = $event => (moreOpen.value = !moreOpen.value))
        }, toDisplayString(moreOpen.value ? '收起' : '更多'), 1)
      ]),
      createVNode(Transition, { name: "drop" }, {
        default: withCtx(() => [
          (moreOpen.value)
            ? (openBlock(), createElementBlock("div", _hoisted_11, [
                createElementVNode("div", _hoisted_12, [
                  _cache[21] || (_cache[21] = createElementVNode("div", null, [
                    createElementVNode("b", null, "排课规则配置"),
                    createElementVNode("span", null, "规则保存后立即生效，重新生成课表时按此执行")
                  ], -1)),
                  createElementVNode("button", {
                    class: "link",
                    onClick: _cache[1] || (_cache[1] = $event => (moreOpen.value = false))
                  }, "收起")
                ]),
                createElementVNode("div", _hoisted_13, [
                  createElementVNode("label", _hoisted_14, [
                    _cache[22] || (_cache[22] = createElementVNode("span", null, "学期", -1)),
                    withDirectives(createElementVNode("select", {
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((rules.term) = $event))
                    }, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(terms, (t) => {
                        return createElementVNode("option", {
                          key: t,
                          value: t
                        }, toDisplayString(t), 9, _hoisted_15)
                      }), 64))
                    ], 512), [
                      [vModelSelect, rules.term]
                    ])
                  ]),
                  createElementVNode("label", _hoisted_16, [
                    _cache[23] || (_cache[23] = createElementVNode("span", null, "每天最大课时", -1)),
                    withDirectives(createElementVNode("input", {
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((rules.max_daily) = $event)),
                      type: "number",
                      min: "1",
                      max: "10"
                    }, null, 512), [
                      [
                        vModelText,
                        rules.max_daily,
                        void 0,
                        { number: true }
                      ]
                    ])
                  ]),
                  createElementVNode("label", _hoisted_17, [
                    _cache[25] || (_cache[25] = createElementVNode("span", null, "上午时段", -1)),
                    createElementVNode("div", _hoisted_18, [
                      withDirectives(createElementVNode("input", {
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((rules.morning_start) = $event)),
                        type: "time"
                      }, null, 512), [
                        [vModelText, rules.morning_start]
                      ]),
                      _cache[24] || (_cache[24] = createElementVNode("em", null, "至", -1)),
                      withDirectives(createElementVNode("input", {
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((rules.morning_end) = $event)),
                        type: "time"
                      }, null, 512), [
                        [vModelText, rules.morning_end]
                      ])
                    ])
                  ]),
                  createElementVNode("label", _hoisted_19, [
                    _cache[27] || (_cache[27] = createElementVNode("span", null, "下午时段", -1)),
                    createElementVNode("div", _hoisted_20, [
                      withDirectives(createElementVNode("input", {
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((rules.afternoon_start) = $event)),
                        type: "time"
                      }, null, 512), [
                        [vModelText, rules.afternoon_start]
                      ]),
                      _cache[26] || (_cache[26] = createElementVNode("em", null, "至", -1)),
                      withDirectives(createElementVNode("input", {
                        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((rules.afternoon_end) = $event)),
                        type: "time"
                      }, null, 512), [
                        [vModelText, rules.afternoon_end]
                      ])
                    ])
                  ]),
                  createElementVNode("label", _hoisted_21, [
                    _cache[29] || (_cache[29] = createElementVNode("span", null, "晚间时段", -1)),
                    createElementVNode("div", _hoisted_22, [
                      withDirectives(createElementVNode("input", {
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((rules.evening_start) = $event)),
                        type: "time"
                      }, null, 512), [
                        [vModelText, rules.evening_start]
                      ]),
                      _cache[28] || (_cache[28] = createElementVNode("em", null, "至", -1)),
                      withDirectives(createElementVNode("input", {
                        "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((rules.evening_end) = $event)),
                        type: "time"
                      }, null, 512), [
                        [vModelText, rules.evening_end]
                      ])
                    ])
                  ]),
                  createElementVNode("label", _hoisted_23, [
                    _cache[30] || (_cache[30] = createElementVNode("span", null, "课间间隔", -1)),
                    withDirectives(createElementVNode("input", {
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((rules.gap_minutes) = $event)),
                      type: "number",
                      min: "0",
                      max: "60"
                    }, null, 512), [
                      [
                        vModelText,
                        rules.gap_minutes,
                        void 0,
                        { number: true }
                      ]
                    ])
                  ]),
                  createElementVNode("label", _hoisted_24, [
                    _cache[32] || (_cache[32] = createElementVNode("span", null, "避开周末", -1)),
                    withDirectives(createElementVNode("select", {
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((rules.avoid_weekend) = $event))
                    }, [...(_cache[31] || (_cache[31] = [
                      createElementVNode("option", { value: "是" }, "是", -1),
                      createElementVNode("option", { value: "否" }, "否", -1)
                    ]))], 512), [
                      [vModelSelect, rules.avoid_weekend]
                    ])
                  ]),
                  createElementVNode("label", _hoisted_25, [
                    _cache[34] || (_cache[34] = createElementVNode("span", null, "教师冲突校验", -1)),
                    withDirectives(createElementVNode("select", {
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((rules.teacher_check) = $event))
                    }, [...(_cache[33] || (_cache[33] = [
                      createElementVNode("option", { value: "是" }, "是", -1),
                      createElementVNode("option", { value: "否" }, "否", -1)
                    ]))], 512), [
                      [vModelSelect, rules.teacher_check]
                    ])
                  ]),
                  createElementVNode("label", _hoisted_26, [
                    _cache[36] || (_cache[36] = createElementVNode("span", null, "教室冲突校验", -1)),
                    withDirectives(createElementVNode("select", {
                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((rules.room_check) = $event))
                    }, [...(_cache[35] || (_cache[35] = [
                      createElementVNode("option", { value: "是" }, "是", -1),
                      createElementVNode("option", { value: "否" }, "否", -1)
                    ]))], 512), [
                      [vModelSelect, rules.room_check]
                    ])
                  ])
                ]),
                createElementVNode("div", _hoisted_27, [
                  createElementVNode("span", null, "规则编号：" + toDisplayString(rules.rule_no || '未配置'), 1),
                  createElementVNode("div", null, [
                    createElementVNode("button", {
                      class: "btn ghost",
                      onClick: _cache[14] || (_cache[14] = $event => (moreOpen.value = false))
                    }, "取消"),
                    createElementVNode("button", {
                      class: "btn primary",
                      disabled: saving.value,
                      onClick: saveRules
                    }, toDisplayString(saving.value ? '保存中…' : '保存规则'), 9, _hoisted_28)
                  ])
                ])
              ]))
            : createCommentVNode("", true)
        ]),
        _: 1
      })
    ]),
    createElementVNode("div", _hoisted_29, [
      createElementVNode("aside", _hoisted_30, [
        createElementVNode("div", _hoisted_31, [
          _cache[37] || (_cache[37] = createElementVNode("span", null, "年级与班级", -1)),
          createElementVNode("em", null, toDisplayString(classTotal.value) + " 个班", 1)
        ]),
        createElementVNode("div", _hoisted_32, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(grades.value, (g) => {
            return (openBlock(), createElementBlock("div", {
              key: g.grade,
              class: "grade"
            }, [
              createElementVNode("div", {
                class: normalizeClass(["grade-card", { open: g.open }]),
                onClick: $event => (toggleGrade(g))
              }, [
                createElementVNode("span", _hoisted_34, toDisplayString(g.open ? '▾' : '▸'), 1),
                createElementVNode("span", _hoisted_35, toDisplayString(g.grade), 1),
                createElementVNode("em", null, toDisplayString(g.classes.length), 1)
              ], 10, _hoisted_33),
              (g.open)
                ? (openBlock(), createElementBlock("div", _hoisted_36, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(g.classes, (c) => {
                      return (openBlock(), createElementBlock("div", {
                        key: c.class_name,
                        class: normalizeClass(["class-card", { active: c.class_name === currentClass.value }]),
                        onClick: $event => (pickClass(c))
                      }, [
                        createElementVNode("div", _hoisted_38, toDisplayString(c.class_name), 1),
                        createElementVNode("div", _hoisted_39, toDisplayString(c.major_name || '—'), 1)
                      ], 10, _hoisted_37))
                    }), 128))
                  ]))
                : createCommentVNode("", true)
            ]))
          }), 128)),
          (!grades.value.length && !treeLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_40, "暂无可排课班级"))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("main", _hoisted_41, [
        createElementVNode("div", _hoisted_42, [
          createElementVNode("div", _hoisted_43, [
            createElementVNode("b", null, toDisplayString(currentClass.value || '请选择班级'), 1),
            createElementVNode("span", null, toDisplayString(rules.term), 1),
            _cache[38] || (_cache[38] = createElementVNode("span", { class: "dot" }, "·", -1)),
            createElementVNode("span", null, "已排 " + toDisplayString(gridRows.value.length) + " 门课程", 1)
          ]),
          createElementVNode("div", { class: "main-actions" }, [
            createElementVNode("button", {
              class: "btn mini",
              onClick: loadGrid
            }, "刷新")
          ])
        ]),
        createElementVNode("div", _hoisted_44, [
          createElementVNode("div", _hoisted_45, [
            createElementVNode("div", _hoisted_46, [
              _cache[39] || (_cache[39] = createElementVNode("div", { class: "grid-corner" }, "节次", -1)),
              (openBlock(), createElementBlock(Fragment, null, renderList(days, (d) => {
                return createElementVNode("div", {
                  key: d,
                  class: "grid-head"
                }, toDisplayString(d), 1)
              }), 64))
            ]),
            (openBlock(), createElementBlock(Fragment, null, renderList(sections, (sec) => {
              return createElementVNode("div", {
                key: sec.key,
                class: "grid-row"
              }, [
                createElementVNode("div", _hoisted_47, [
                  createElementVNode("b", null, toDisplayString(sec.label), 1),
                  createElementVNode("small", null, toDisplayString(sec.time), 1)
                ]),
                (openBlock(), createElementBlock(Fragment, null, renderList(days, (d) => {
                  return createElementVNode("div", {
                    key: sec.key + d,
                    class: normalizeClass(["grid-cell", { weekend: d === '星期六' || d === '星期日' }])
                  }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(cell(d, sec.key), (item) => {
                      return (openBlock(), createElementBlock("div", {
                        key: item.id,
                        class: "course",
                        style: normalizeStyle(courseStyle(item.course_name))
                      }, [
                        createElementVNode("b", null, toDisplayString(item.course_name), 1),
                        createElementVNode("span", null, toDisplayString(item.teacher_name || '待定') + " · " + toDisplayString(item.room_name || '待定'), 1),
                        createElementVNode("em", null, toDisplayString(item.period), 1)
                      ], 4))
                    }), 128)),
                    (!cell(d, sec.key).length)
                      ? (openBlock(), createElementBlock("div", _hoisted_48, "—"))
                      : createCommentVNode("", true)
                  ], 2)
                }), 64))
              ])
            }), 64))
          ]),
          (!gridLoading.value && !gridRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_49, [...(_cache[40] || (_cache[40] = [
                createElementVNode("div", { class: "empty-icon" }, "▦", -1),
                createElementVNode("p", null, "当前班级还没有课表", -1),
                createElementVNode("span", null, "点击右上角“一键生成课表”，按规则生成初始化课表", -1)
              ]))]))
            : createCommentVNode("", true),
          (gridLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_50, "课表加载中…"))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    (confirmOpen.value)
      ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "mask",
          onClick: withModifiers(closeConfirm, ["self"])
        }, [
          createElementVNode("div", _hoisted_51, [
            _cache[41] || (_cache[41] = createElementVNode("div", { class: "dialog-icon" }, "!", -1)),
            _cache[42] || (_cache[42] = createElementVNode("h3", null, "重新生成课表", -1)),
            _cache[43] || (_cache[43] = createElementVNode("p", null, "系统将重新生成初始化课表", -1)),
            createElementVNode("div", _hoisted_52, [
              createElementVNode("button", {
                class: "btn ghost",
                onClick: closeConfirm
              }, "取消"),
              createElementVNode("button", {
                class: "btn primary",
                disabled: generating.value,
                onClick: doGenerate
              }, toDisplayString(generating.value ? '生成中…' : '确认'), 9, _hoisted_53)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (toast.value)
      ? (openBlock(), createElementBlock("div", {
          key: 1,
          class: normalizeClass(["toast", toastType.value])
        }, toDisplayString(toast.value), 3))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-4cc2bfb6"]]);

export { Page, Page as default };
