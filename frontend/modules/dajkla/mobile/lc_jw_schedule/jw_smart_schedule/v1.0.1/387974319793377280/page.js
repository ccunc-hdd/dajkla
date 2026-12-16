const { reactive, ref, computed, onMounted, openBlock, createElementBlock, createElementVNode, toDisplayString, withDirectives, Fragment, renderList, vModelSelect, vModelText, createCommentVNode, normalizeClass, createTextVNode, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "ms-page" };
const _hoisted_2 = { class: "ms-top" };
const _hoisted_3 = { class: "ms-top-main" };
const _hoisted_4 = { class: "ms-title" };
const _hoisted_5 = { class: "ms-actions" };
const _hoisted_6 = ["disabled"];
const _hoisted_7 = { class: "ms-chips" };
const _hoisted_8 = {
  key: 0,
  class: "ms-more"
};
const _hoisted_9 = { class: "ms-more-head" };
const _hoisted_10 = { class: "ms-form" };
const _hoisted_11 = ["value"];
const _hoisted_12 = ["disabled"];
const _hoisted_13 = { class: "ms-body" };
const _hoisted_14 = { class: "ms-grades" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = {
  key: 0,
  class: "ms-classes"
};
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "ms-summary" };
const _hoisted_19 = { class: "ms-days" };
const _hoisted_20 = ["onClick"];
const _hoisted_21 = { class: "ms-sections" };
const _hoisted_22 = { class: "ms-card-head" };
const _hoisted_23 = { class: "ms-course-list" };
const _hoisted_24 = { class: "ms-course-main" };
const _hoisted_25 = {
  key: 0,
  class: "ms-empty"
};
const _hoisted_26 = {
  key: 1,
  class: "ms-empty-page"
};
const _hoisted_27 = { class: "ms-dialog" };
const _hoisted_28 = { class: "ms-dialog-actions" };
const _hoisted_29 = ["disabled"];
const _hoisted_30 = {
  key: 1,
  class: "ms-toast"
};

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
const activeGrade = ref('');
const currentClass = ref('');
const gridRows = ref([]);
const activeDay = ref('星期一');
const moreOpen = ref(false);
const confirmOpen = ref(false);
const generating = ref(false);
const saving = ref(false);
const locked = ref(false);
const gridLoading = ref(false);
const toast = ref('');
let timer = null;

const activeClasses = computed(() => {
  const g = grades.value.find((x) => x.grade === activeGrade.value);
  return g ? g.classes : []
});

function call(url, data) {
  return request({ url, method: 'post', data: data || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}
function showToast(msg) {
  toast.value = msg;
  clearTimeout(timer);
  timer = setTimeout(() => { toast.value = ''; }, 2400);
}
async function loadRules() {
  try {
    const data = await call('/api/lc/data-service/jw_smart_schedule_rules', {});
    const row = Array.isArray(data) ? data[0] : data;
    if (row && row.id) Object.keys(DEFAULT_RULES).forEach((k) => { if (row[k] !== undefined && row[k] !== null) rules[k] = row[k]; });
  } catch (e) { showToast('规则读取失败'); }
}
async function loadTree() {
  try {
    const data = await call('/api/lc/data-service/jw_smart_schedule_tree', {});
    const list = Array.isArray(data) ? data : (data && data.rows) || [];
    const map = new Map();
    list.forEach((item) => {
      if (!map.has(item.grade)) map.set(item.grade, { grade: item.grade, classes: [] });
      map.get(item.grade).classes.push(item);
    });
    grades.value = Array.from(map.values()).sort((a, b) => String(a.grade).localeCompare(String(b.grade), 'zh'));
    if (grades.value.length) {
      activeGrade.value = grades.value[0].grade;
      currentClass.value = grades.value[0].classes[0].class_name;
      await loadGrid();
    }
  } catch (e) { grades.value = []; }
}
async function loadGrid() {
  if (!currentClass.value) return
  gridLoading.value = true;
  try {
    const data = await call('/api/lc/data-service/jw_smart_schedule_grid', { class_name: currentClass.value });
    gridRows.value = Array.isArray(data) ? data : (data && data.rows) || [];
    locked.value = gridRows.value.length > 0 && gridRows.value.every((r) => r.schedule_status === '已锁定');
  } catch (e) { gridRows.value = []; } finally { gridLoading.value = false; }
}
function selectGrade(g) { activeGrade.value = g.grade; }
function pickClass(c) { currentClass.value = c.class_name; loadGrid(); }
function cell(day, key) {
  const sec = sections.find((s) => s.key === key);
  return gridRows.value.filter((r) => r.weekday === day && sec.periods.includes(r.period))
}
function openConfirm() { if (!currentClass.value) { showToast('请先选择班级'); return } if (locked.value) { showToast('课表已锁定，请先解锁'); return } confirmOpen.value = true; }
function closeConfirm() { if (!generating.value) confirmOpen.value = false; }
async function doGenerate() {
  if (generating.value) return
  generating.value = true;
  try {
    await call('/api/lc/data-service/jw_smart_schedule_clear', { class_name: currentClass.value });
    await call('/api/lc/data-service/jw_smart_schedule_generate', { class_name: currentClass.value, term: rules.term });
    confirmOpen.value = false;
    await loadGrid();
    showToast(gridRows.value.length ? '课表已重新生成' : '未能生成课表');
  } catch (e) { showToast('生成失败'); } finally { generating.value = false; }
}
async function saveGrid() {
  if (locked.value) { showToast('课表已锁定'); return }
  if (!gridRows.value.length) { showToast('当前没有可保存的课表'); return }
  saving.value = true;
  try {
    for (const item of gridRows.value) {
      await call('/api/lc/data-service/jw_smart_schedule_move', {
        id: item.id, weekday: item.weekday, period: item.period, sort_no: item.sort_no || 0
      });
    }
    showToast('课表已保存');
  } catch (e) { showToast('保存失败'); } finally { saving.value = false; }
}

async function toggleLock() {
  if (!currentClass.value) { showToast('请先选择班级'); return }
  try {
    const next = locked.value ? '正常' : '已锁定';
    await call('/api/lc/data-service/jw_smart_schedule_lock', { class_name: currentClass.value, status: next });
    await loadGrid();
    showToast(next === '已锁定' ? '课表已锁定' : '课表已解锁');
  } catch (e) { showToast('操作失败'); }
}

async function saveRules() {
  if (!rules.id) { showToast('未找到规则配置'); return }
  saving.value = true;
  try {
    await call('/api/lc/data-service/jw_smart_schedule_save_rule', {
      id: rules.id, term: rules.term, morning_start: rules.morning_start, morning_end: rules.morning_end,
      afternoon_start: rules.afternoon_start, afternoon_end: rules.afternoon_end,
      evening_start: rules.evening_start, evening_end: rules.evening_end,
      max_daily: rules.max_daily, avoid_weekend: rules.avoid_weekend,
      teacher_check: rules.teacher_check, room_check: rules.room_check, gap_minutes: rules.gap_minutes
    });
    await loadRules(); showToast('排课规则已保存');
  } catch (e) { showToast('保存失败'); } finally { saving.value = false; }
}
onMounted(async () => { await loadRules(); await loadTree(); });

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[14] || (_cache[14] = createElementVNode("b", null, "智能排课", -1)),
          createElementVNode("span", null, toDisplayString(rules.term), 1)
        ]),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("button", {
            class: "mbtn primary",
            onClick: openConfirm
          }, "生成"),
          createElementVNode("button", {
            class: "mbtn success",
            disabled: locked.value || saving.value,
            onClick: saveGrid
          }, "保存", 8, _hoisted_6),
          createElementVNode("button", {
            class: "mbtn warn",
            onClick: toggleLock
          }, toDisplayString(locked.value ? '解锁' : '锁定'), 1),
          createElementVNode("button", {
            class: "mbtn ghost",
            onClick: _cache[0] || (_cache[0] = $event => (moreOpen.value = !moreOpen.value))
          }, toDisplayString(moreOpen.value ? '收起' : '更多'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", null, "每天 " + toDisplayString(rules.max_daily) + " 门", 1),
        createElementVNode("span", null, toDisplayString(rules.avoid_weekend === '是' ? '周末不排' : '周末可排'), 1),
        createElementVNode("span", null, "冲突" + toDisplayString(rules.teacher_check === '是' ? '校验' : '忽略'), 1)
      ]),
      (moreOpen.value)
        ? (openBlock(), createElementBlock("div", _hoisted_8, [
            createElementVNode("div", _hoisted_9, [
              _cache[15] || (_cache[15] = createElementVNode("b", null, "排课规则", -1)),
              createElementVNode("span", {
                onClick: _cache[1] || (_cache[1] = $event => (moreOpen.value = false))
              }, "收起")
            ]),
            createElementVNode("div", _hoisted_10, [
              createElementVNode("label", null, [
                _cache[16] || (_cache[16] = createElementVNode("span", null, "学期", -1)),
                withDirectives(createElementVNode("select", {
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((rules.term) = $event))
                }, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(terms, (t) => {
                    return createElementVNode("option", {
                      key: t,
                      value: t
                    }, toDisplayString(t), 9, _hoisted_11)
                  }), 64))
                ], 512), [
                  [vModelSelect, rules.term]
                ])
              ]),
              createElementVNode("label", null, [
                _cache[17] || (_cache[17] = createElementVNode("span", null, "每天最大课时", -1)),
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
              createElementVNode("label", null, [
                _cache[18] || (_cache[18] = createElementVNode("span", null, "上午开始", -1)),
                withDirectives(createElementVNode("input", {
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((rules.morning_start) = $event)),
                  type: "time"
                }, null, 512), [
                  [vModelText, rules.morning_start]
                ])
              ]),
              createElementVNode("label", null, [
                _cache[19] || (_cache[19] = createElementVNode("span", null, "上午结束", -1)),
                withDirectives(createElementVNode("input", {
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((rules.morning_end) = $event)),
                  type: "time"
                }, null, 512), [
                  [vModelText, rules.morning_end]
                ])
              ]),
              createElementVNode("label", null, [
                _cache[20] || (_cache[20] = createElementVNode("span", null, "下午开始", -1)),
                withDirectives(createElementVNode("input", {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((rules.afternoon_start) = $event)),
                  type: "time"
                }, null, 512), [
                  [vModelText, rules.afternoon_start]
                ])
              ]),
              createElementVNode("label", null, [
                _cache[21] || (_cache[21] = createElementVNode("span", null, "下午结束", -1)),
                withDirectives(createElementVNode("input", {
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((rules.afternoon_end) = $event)),
                  type: "time"
                }, null, 512), [
                  [vModelText, rules.afternoon_end]
                ])
              ]),
              createElementVNode("label", null, [
                _cache[22] || (_cache[22] = createElementVNode("span", null, "晚间开始", -1)),
                withDirectives(createElementVNode("input", {
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((rules.evening_start) = $event)),
                  type: "time"
                }, null, 512), [
                  [vModelText, rules.evening_start]
                ])
              ]),
              createElementVNode("label", null, [
                _cache[23] || (_cache[23] = createElementVNode("span", null, "晚间结束", -1)),
                withDirectives(createElementVNode("input", {
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((rules.evening_end) = $event)),
                  type: "time"
                }, null, 512), [
                  [vModelText, rules.evening_end]
                ])
              ]),
              createElementVNode("label", null, [
                _cache[24] || (_cache[24] = createElementVNode("span", null, "课间间隔", -1)),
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
              createElementVNode("label", null, [
                _cache[26] || (_cache[26] = createElementVNode("span", null, "避开周末", -1)),
                withDirectives(createElementVNode("select", {
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((rules.avoid_weekend) = $event))
                }, [...(_cache[25] || (_cache[25] = [
                  createElementVNode("option", { value: "是" }, "是", -1),
                  createElementVNode("option", { value: "否" }, "否", -1)
                ]))], 512), [
                  [vModelSelect, rules.avoid_weekend]
                ])
              ]),
              createElementVNode("label", null, [
                _cache[28] || (_cache[28] = createElementVNode("span", null, "教师冲突校验", -1)),
                withDirectives(createElementVNode("select", {
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((rules.teacher_check) = $event))
                }, [...(_cache[27] || (_cache[27] = [
                  createElementVNode("option", { value: "是" }, "是", -1),
                  createElementVNode("option", { value: "否" }, "否", -1)
                ]))], 512), [
                  [vModelSelect, rules.teacher_check]
                ])
              ]),
              createElementVNode("label", null, [
                _cache[30] || (_cache[30] = createElementVNode("span", null, "教室冲突校验", -1)),
                withDirectives(createElementVNode("select", {
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((rules.room_check) = $event))
                }, [...(_cache[29] || (_cache[29] = [
                  createElementVNode("option", { value: "是" }, "是", -1),
                  createElementVNode("option", { value: "否" }, "否", -1)
                ]))], 512), [
                  [vModelSelect, rules.room_check]
                ])
              ])
            ]),
            createElementVNode("button", {
              class: "mbtn primary block",
              disabled: saving.value,
              onClick: saveRules
            }, toDisplayString(saving.value ? '保存中…' : '保存规则'), 9, _hoisted_12)
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("main", _hoisted_13, [
      createElementVNode("div", _hoisted_14, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(grades.value, (g) => {
          return (openBlock(), createElementBlock("button", {
            key: g.grade,
            class: normalizeClass(["grade-chip", { on: activeGrade.value === g.grade }]),
            onClick: $event => (selectGrade(g))
          }, [
            createTextVNode(toDisplayString(g.grade) + " ", 1),
            createElementVNode("em", null, toDisplayString(g.classes.length), 1)
          ], 10, _hoisted_15))
        }), 128))
      ]),
      (activeGrade.value)
        ? (openBlock(), createElementBlock("div", _hoisted_16, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(activeClasses.value, (c) => {
              return (openBlock(), createElementBlock("button", {
                key: c.class_name,
                class: normalizeClass(["class-chip", { on: c.class_name === currentClass.value }]),
                onClick: $event => (pickClass(c))
              }, toDisplayString(c.class_name), 11, _hoisted_17))
            }), 128))
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_18, [
        createElementVNode("b", null, toDisplayString(currentClass.value || '请选择班级'), 1),
        createElementVNode("span", null, "已排 " + toDisplayString(gridRows.value.length) + " 门", 1),
        createElementVNode("button", {
          class: "refresh",
          onClick: loadGrid
        }, "刷新")
      ]),
      createElementVNode("div", _hoisted_19, [
        (openBlock(), createElementBlock(Fragment, null, renderList(days, (d) => {
          return createElementVNode("button", {
            key: d,
            class: normalizeClass(["day-chip", { on: activeDay.value === d }]),
            onClick: $event => (activeDay.value = d)
          }, toDisplayString(d.replace('星期', '周')), 11, _hoisted_20)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_21, [
        (openBlock(), createElementBlock(Fragment, null, renderList(sections, (sec) => {
          return createElementVNode("div", {
            key: sec.key,
            class: "ms-card"
          }, [
            createElementVNode("div", _hoisted_22, [
              createElementVNode("b", null, toDisplayString(sec.label), 1),
              createElementVNode("span", null, toDisplayString(sec.time), 1)
            ]),
            createElementVNode("div", _hoisted_23, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(cell(activeDay.value, sec.key), (item) => {
                return (openBlock(), createElementBlock("div", {
                  key: item.id,
                  class: "ms-course"
                }, [
                  createElementVNode("div", _hoisted_24, [
                    createElementVNode("b", null, toDisplayString(item.course_name), 1),
                    createElementVNode("span", null, toDisplayString(item.teacher_name || '待定') + " · " + toDisplayString(item.room_name || '待定'), 1)
                  ]),
                  createElementVNode("em", null, toDisplayString(item.period), 1)
                ]))
              }), 128)),
              (!cell(activeDay.value, sec.key).length)
                ? (openBlock(), createElementBlock("div", _hoisted_25, "本时段无课"))
                : createCommentVNode("", true)
            ])
          ])
        }), 64))
      ]),
      (!gridLoading.value && !gridRows.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_26, [...(_cache[31] || (_cache[31] = [
            createElementVNode("p", null, "当前班级还没有课表", -1),
            createElementVNode("span", null, "点击右上角“一键生成”，按规则生成初始化课表", -1)
          ]))]))
        : createCommentVNode("", true)
    ]),
    (confirmOpen.value)
      ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "ms-mask",
          onClick: withModifiers(closeConfirm, ["self"])
        }, [
          createElementVNode("div", _hoisted_27, [
            _cache[32] || (_cache[32] = createElementVNode("h3", null, "重新生成课表", -1)),
            _cache[33] || (_cache[33] = createElementVNode("p", null, "系统将重新生成初始化课表", -1)),
            createElementVNode("div", _hoisted_28, [
              createElementVNode("button", {
                class: "mbtn ghost",
                onClick: closeConfirm
              }, "取消"),
              createElementVNode("button", {
                class: "mbtn primary",
                disabled: generating.value,
                onClick: doGenerate
              }, toDisplayString(generating.value ? '生成中…' : '确认'), 9, _hoisted_29)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (toast.value)
      ? (openBlock(), createElementBlock("div", _hoisted_30, toDisplayString(toast.value), 1))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ad9a41aa"]]);

export { Page, Page as default };
