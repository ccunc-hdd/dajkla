const { ref, reactive, onMounted, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, withDirectives, withKeys, vModelText, vModelSelect, createTextVNode, withModifiers, nextTick  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "fd" };
const _hoisted_2 = { class: "fd-metrics" };
const _hoisted_3 = { class: "fd-metric-value" };
const _hoisted_4 = { class: "fd-metric-label" };
const _hoisted_5 = { class: "fd-metric-icon" };
const _hoisted_6 = {
  viewBox: "0 0 24 24",
  width: "24",
  height: "24"
};
const _hoisted_7 = ["d"];
const _hoisted_8 = {
  key: 0,
  class: "fd-charts"
};
const _hoisted_9 = { class: "fd-chart-head" };
const _hoisted_10 = { class: "fd-chart-title" };
const _hoisted_11 = { class: "fd-chart-sub" };
const _hoisted_12 = ["id"];
const _hoisted_13 = { class: "fd-body" };
const _hoisted_14 = { class: "fd-left fd-card" };
const _hoisted_15 = { class: "fd-left-head" };
const _hoisted_16 = ["placeholder"];
const _hoisted_17 = ["value"];
const _hoisted_18 = {
  key: 0,
  class: "fd-picker"
};
const _hoisted_19 = { class: "fd-picker-label" };
const _hoisted_20 = ["value"];
const _hoisted_21 = { class: "fd-left-bar" };
const _hoisted_22 = { class: "fd-count" };
const _hoisted_23 = { class: "fd-list" };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "fd-item-line" };
const _hoisted_26 = { class: "fd-item-title" };
const _hoisted_27 = { class: "fd-item-sub" };
const _hoisted_28 = {
  key: 0,
  class: "fd-empty"
};
const _hoisted_29 = { class: "fd-right" };
const _hoisted_30 = { class: "fd-card fd-head" };
const _hoisted_31 = { class: "fd-head-top" };
const _hoisted_32 = { class: "fd-head-title" };
const _hoisted_33 = { class: "fd-head-actions" };
const _hoisted_34 = ["onClick"];
const _hoisted_35 = { class: "fd-head-fields" };
const _hoisted_36 = { class: "fd-head-label" };
const _hoisted_37 = { class: "fd-head-value" };
const _hoisted_38 = {
  key: 1,
  class: "fd-empty"
};
const _hoisted_39 = { class: "fd-card fd-tabs-card" };
const _hoisted_40 = { class: "fd-tabs" };
const _hoisted_41 = ["onClick"];
const _hoisted_42 = {
  key: 0,
  class: "fd-tab-num"
};
const _hoisted_43 = { class: "fd-tab-body" };
const _hoisted_44 = {
  key: 0,
  class: "fd-info"
};
const _hoisted_45 = { class: "fd-info-label" };
const _hoisted_46 = { class: "fd-info-value" };
const _hoisted_47 = {
  key: 0,
  class: "fd-table"
};
const _hoisted_48 = { key: 1 };
const _hoisted_49 = {
  key: 1,
  class: "fd-empty"
};
const _hoisted_50 = { class: "fd-dialog" };
const _hoisted_51 = { class: "fd-dialog-head" };
const _hoisted_52 = { class: "fd-dialog-body" };
const _hoisted_53 = { class: "fd-dialog-label" };
const _hoisted_54 = { class: "fd-dialog-value" };
const _hoisted_55 = { class: "fd-dialog-foot" };
const _hoisted_56 = { class: "fd-confirm" };
const _hoisted_57 = { class: "fd-confirm-body" };
const _hoisted_58 = { class: "fd-confirm-foot" };
const _hoisted_59 = ["disabled"];
const _hoisted_60 = { class: "fd-form" };
const _hoisted_61 = { class: "fd-dialog-head" };
const _hoisted_62 = { class: "fd-form-body" };
const _hoisted_63 = { class: "fd-form-label" };
const _hoisted_64 = { key: 0 };
const _hoisted_65 = ["onUpdate:modelValue"];
const _hoisted_66 = ["value"];
const _hoisted_67 = ["onUpdate:modelValue"];
const _hoisted_68 = ["onUpdate:modelValue", "placeholder"];
const _hoisted_69 = { class: "fd-dialog-foot" };
const _hoisted_70 = ["disabled"];

// --- Browser Console & Prototype Safeguards ---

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


const cfg = {"code": "jw_student_board", "name": "学籍结构与生源看板", "table": "lc_jw_student", "tpl": "board", "fn": 2246, "hint": "搜索学号 / 姓名", "listTitle": "student_no", "listStatus": "student_status", "statusOptions": ["在读", "休学", "退学", "毕业", "保留学籍"], "listMeta": [{"prop": "student_name", "label": "姓名"}, {"prop": "gender", "label": "性别"}, {"prop": "college", "label": "所属学院"}], "headFields": [{"prop": "student_no", "label": "学号"}, {"prop": "student_name", "label": "姓名"}, {"prop": "gender", "label": "性别"}, {"prop": "id_card", "label": "身份证号"}], "detailFields": [{"prop": "student_no", "label": "学号"}, {"prop": "student_name", "label": "姓名"}, {"prop": "gender", "label": "性别"}, {"prop": "id_card", "label": "身份证号"}, {"prop": "college", "label": "所属学院"}, {"prop": "major", "label": "专业"}, {"prop": "class_name", "label": "班级"}, {"prop": "grade", "label": "年级"}, {"prop": "school_length", "label": "学制"}, {"prop": "enroll_date", "label": "入学日期", "date": true}, {"prop": "student_status", "label": "学生状态"}, {"prop": "phone", "label": "联系电话"}, {"prop": "email", "label": "电子邮箱"}, {"prop": "address", "label": "家庭住址"}, {"prop": "student_photo", "label": "学生照片"}, {"prop": "remark", "label": "备注"}], "metrics": [{"key": "m1", "label": "学生总数", "icon": "M9 11a4 4 0 100-8 4 4 0 000 8zm0 2c-3.3 0-6 1.8-6 4v3h12v-3c0-2.2-2.7-4-6-4zm8-2a3 3 0 100-6 3 3 0 000 6zm0 2c-.8 0-1.6.1-2.2.4 1.3 1 2.2 2.3 2.2 3.6v3h5v-3c0-2.2-2.2-4-5-4z"}, {"key": "m2", "label": "学院数", "icon": "M12 2a10 10 0 100 20 10 10 0 000-20zm-1 14.2l-3.6-3.6 1.4-1.4 2.2 2.2 4.6-4.6 1.4 1.4-6 6z"}, {"key": "m3", "label": "专业数", "icon": "M12 2l10 18H2L12 2zm-1 6v6h2V8h-2zm0 8v2h2v-2h-2z"}, {"key": "m4", "label": "休退学人数", "icon": "M4 20V4h2v14h14v2H4zm4-3V9h2v8H8zm4 0V6h2v11h-2zm4 0v-5h2v5h-2z"}], "charts": [{"key": "c1", "title": "按所属学院分布", "sub": "全部记录", "type": "bar", "x": "college", "agg": "count", "color": "#1f6feb", "code": "jw_student_board_c1"}, {"key": "c2", "title": "按学生状态构成", "sub": "占比", "type": "pie", "x": "student_status", "agg": "count", "code": "jw_student_board_c2"}], "tabs": [{"name": "基本信息", "type": "info"}, {"name": "学籍异动", "code": "jw_student_board_t1", "columns": [{"prop": "change_no", "label": "异动编号", "width": "18%"}, {"prop": "student_no", "label": "学号", "width": "18%"}, {"prop": "student_name", "label": "姓名", "width": "18%"}, {"prop": "college", "label": "所属学院"}, {"prop": "change_type", "label": "异动类型", "tag": 1}]}], "actions": [], "statCode": "jw_student_board_stat", "listCode": "jw_student_board_list", "searchHint": "搜索学号 / 姓名", "dialogTitle": "学籍结构与生源看板详情", "mainIdParam": "mainId"};
const route = useRoute();
const stat = ref({});
const rows = ref([]);
const current = ref(null);
const tabRows = reactive({});
const activeTab = ref(0);
const loading = ref(false);
const detailOpen = ref(false);
const actionAsk = ref(null);
const acting = ref(false);
const formOpen = ref(false);
const form = reactive({});
const query = reactive({ keyword: '', status: '' });
const pickerVal = ref('');
const pickerOptions = ref([]);
ref([]);
const appId = (route.path.match(/^\/app\/([^/]+)/) || [])[1] || '';
const apiUrl = (p) => (window.__HC_API_URL__ ? window.__HC_API_URL__(p) : p);
const charts = {};

function withScope(body) {
  const b = Object.assign({}, body || {});
  if (cfg.picker) b[cfg.picker.param] = pickerVal.value || '';
  return b;
}
async function callService(code, body) {
  const resp = await fetch(apiUrl('/api/lc/data-service/' + code), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-App-Id': appId },
    body: JSON.stringify(withScope(body))
  });
  const json = await resp.json();
  if (!json || json.code !== 200) throw new Error((json && json.msg) || '服务调用失败');
  return json.data;
}
function listOf(d) {
  if (Array.isArray(d)) return d;
  return (d && (d.rows || d.records)) || [];
}
function fmt(v, f) {
  if (v === null || v === undefined || v === '') return '-';
  if (f && f.fmt === 'money') return Number(v).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const s = String(v);
  if (f && f.date) return s.length > 10 ? s.slice(0, 10) : s;
  return s;
}
function metricText(v, m) {
  if (v === null || v === undefined || v === '') return '0';
  if (m && m.percent) return Number(v).toFixed(1) + '%';
  if (m && m.hours) return Number(v).toFixed(1);
  return String(v);
}
function statusClassOf(v0) {
  const v = String(v0 || '');
  if (/(已完成|已缴清|已公示|已归档|已确认|已处理|已修复|优秀|良好|合格|已入住|已下发|已退宿|启用|已整改|已核销|已通过|已批准|正常)/.test(v)) return 'ok';
  if (/(不合格|待整改|退回|逾期|超时|异常|欠费|未归|夜不归宿|特急|停用|待配件|无法修复|不达标|超时未离)/.test(v)) return 'danger';
  if (/(待|草稿|维修|预留|部分|处理中|执行中|进行中|一般|紧急|待核查)/.test(v)) return 'warn';
  return 'info';
}
function statusClass(row) { return statusClassOf(row && row[cfg.listStatus]); }
function reload() {
  loadStat();
  loadList();
  if (cfg.charts && cfg.charts.length) loadCharts();
}
async function loadStat() {
  try { const d = await callService(cfg.statCode, {}); stat.value = (listOf(d)[0] || {}); } catch (e) { stat.value = {}; }
}
async function loadList() {
  loading.value = true;
  try {
    rows.value = listOf(await callService(cfg.listCode, { keyword: query.keyword || '', status: query.status || '' }));
    if (current.value) {
      const hit = rows.value.find(r => String(r.id) === String(current.value.id));
      current.value = hit || (rows.value.length ? rows.value[0] : null);
    }
    if (!current.value && rows.value.length) pick(rows.value[0]);
  } catch (e) { rows.value = []; } finally { loading.value = false; }
}
async function loadTabs() {
  if (!current.value) return;
  const params = {}; params[cfg.mainIdParam] = current.value.id;  for (const t of cfg.tabs) {
    if (t.type === 'info') continue;
    if (t.params) { for (const k in t.params) params[k] = current.value[t.params[k]] || ''; }
    try { tabRows[t.code] = listOf(await callService(t.code, params)); } catch (e) { tabRows[t.code] = []; }
  }
}
function pick(row) { current.value = row; loadTabs(); }
function switchTab(i) { activeTab.value = i; }
function openDetail(row) { current.value = row; detailOpen.value = true; }
function reset() { query.keyword = ''; query.status = ''; reload(); }
function askAction(a) { actionAsk.value = a; }
async function runAction() {
  if (!current.value || !actionAsk.value) return;
  acting.value = true;
  try {
    const a = actionAsk.value;
    const body = { id: current.value.id, field: a.field, value: a.value };
    const r = await callService(a.code, body);
    actionAsk.value = null;
    reload();
    setTimeout(loadTabs, 300);
    const affected = Array.isArray(r) ? (r[0] || {}) : r;
    if (affected && affected.affectedRows === 0) console.warn('未更新任何行');
  } catch (e) { console.error(e); } finally { acting.value = false; }
}
async function openForm() {
  Object.keys(form).forEach(k => delete form[k]);
  for (const f of cfg.form.fields) form[f.prop] = f.default || '';
  formOpen.value = true;
}
async function submitForm() {
  acting.value = true;
  try {
    const body = {};
    for (const f of cfg.form.fields) body[f.prop] = form[f.prop] || '';
    await callService(cfg.form.code, body);
    formOpen.value = false;
    reload();
  } catch (e) { console.error(e); } finally { acting.value = false; }
}
async function loadCharts() {
  const ec = window.__HC_ECHART__;
  if (!ec) return;
  await nextTick();
  for (const c of cfg.charts) {
    const el = document.getElementById('fdchart-' + c.key);
    if (!el) continue;
    let data = [];
    try { data = listOf(await callService(c.code, {})); } catch (e) { data = []; }
    if (!charts[c.key]) charts[c.key] = ec.init(el);
    const chart = charts[c.key];
    const names = data.map(x => x.name || x.label || '');
    const values = data.map(x => Number(x.value || x.cnt || 0));
    let option;
    if (c.type === 'pie') {
      option = { tooltip: { trigger: 'item' }, legend: { bottom: 0, type: 'scroll' }, color: c.colors || undefined,
        series: [{ type: 'pie', radius: ['42%', '68%'], center: ['50%', '45%'], data: data.map(x => ({ name: x.name, value: Number(x.value || 0) })),
          label: { formatter: '{b}\n{c}' } }] };
    } else if (c.type === 'line') {
      option = { tooltip: { trigger: 'axis' }, grid: { left: 44, right: 18, top: 22, bottom: 30 },
        xAxis: { type: 'category', data: names, axisLabel: { fontSize: 11 } },
        yAxis: { type: 'value', axisLabel: { fontSize: 11 } },
        series: [{ type: 'line', smooth: true, areaStyle: { opacity: 0.15 }, data: values, itemStyle: { color: c.color || '#1f6feb' } }] };
    } else {
      option = { tooltip: { trigger: 'axis' }, grid: { left: 44, right: 18, top: 22, bottom: 30 },
        xAxis: { type: 'category', data: names, axisLabel: { fontSize: 11, rotate: names.some(n => String(n).length > 6) ? 20 : 0 } },
        yAxis: { type: 'value', axisLabel: { fontSize: 11 } },
        series: [{ type: 'bar', barMaxWidth: 28, data: values, itemStyle: { color: c.color || '#1f6feb', borderRadius: [4, 4, 0, 0] } }] };
    }
    chart.setOption(option, true);
    chart.resize();
  }
}
async function loadPicker() {
  if (!cfg.picker) return;
  try {
    pickerOptions.value = listOf(await callService(cfg.picker.code, {}));
    if (pickerOptions.value.length && !pickerVal.value) pickerVal.value = pickerOptions.value[0][cfg.picker.valueProp];
  } catch (e) { pickerOptions.value = []; }
}
onMounted(async () => { await loadPicker(); loadStat(); loadList(); if (cfg.charts && cfg.charts.length) loadCharts(); });
window.addEventListener('resize', () => { Object.values(charts).forEach(c => c.resize && c.resize()); });

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.metrics, (m, i) => {
        return (openBlock(), createElementBlock("div", {
          key: m.key,
          class: normalizeClass(["fd-metric", 'fd-g' + (i % 4)])
        }, [
          createElementVNode("div", null, [
            createElementVNode("div", _hoisted_3, toDisplayString(metricText(stat.value[m.key], m)), 1),
            createElementVNode("div", _hoisted_4, toDisplayString(m.label), 1)
          ]),
          createElementVNode("div", _hoisted_5, [
            (openBlock(), createElementBlock("svg", _hoisted_6, [
              createElementVNode("path", {
                d: m.icon,
                fill: "currentColor"
              }, null, 8, _hoisted_7)
            ]))
          ])
        ], 2))
      }), 128))
    ]),
    (cfg.charts && cfg.charts.length)
      ? (openBlock(), createElementBlock("div", _hoisted_8, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.charts, (c) => {
            return (openBlock(), createElementBlock("div", {
              key: c.key,
              class: "fd-card fd-chart-card"
            }, [
              createElementVNode("div", _hoisted_9, [
                createElementVNode("span", _hoisted_10, toDisplayString(c.title), 1),
                createElementVNode("span", _hoisted_11, toDisplayString(c.sub), 1)
              ]),
              createElementVNode("div", {
                id: 'fdchart-' + c.key,
                class: "fd-chart"
              }, null, 8, _hoisted_12)
            ]))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_13, [
      createElementVNode("div", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((query.keyword) = $event)),
            class: "fd-input",
            placeholder: cfg.searchHint,
            onKeyup: withKeys(reload, ["enter"])
          }, null, 40, _hoisted_16), [
            [vModelText, query.keyword]
          ]),
          (cfg.statusOptions && cfg.statusOptions.length)
            ? withDirectives((openBlock(), createElementBlock("select", {
                key: 0,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((query.status) = $event)),
                class: "fd-select",
                onChange: reload
              }, [
                _cache[12] || (_cache[12] = createElementVNode("option", { value: "" }, "全部状态", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.statusOptions, (s) => {
                  return (openBlock(), createElementBlock("option", {
                    key: s,
                    value: s
                  }, toDisplayString(s), 9, _hoisted_17))
                }), 128))
              ], 544)), [
                [vModelSelect, query.status]
              ])
            : createCommentVNode("", true)
        ]),
        (cfg.picker)
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              createElementVNode("span", _hoisted_19, toDisplayString(cfg.picker.label), 1),
              withDirectives(createElementVNode("select", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((pickerVal).value = $event)),
                class: "fd-select",
                onChange: reload
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(pickerOptions.value, (o) => {
                  return (openBlock(), createElementBlock("option", {
                    key: o[cfg.picker.valueProp],
                    value: o[cfg.picker.valueProp]
                  }, toDisplayString(o[cfg.picker.labelProp]), 9, _hoisted_20))
                }), 128))
              ], 544), [
                [vModelSelect, pickerVal.value]
              ])
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_21, [
          createElementVNode("span", _hoisted_22, "共 " + toDisplayString(rows.value.length) + " 条", 1),
          createElementVNode("button", {
            class: "fd-btn fd-btn-primary",
            onClick: reload
          }, "查询"),
          createElementVNode("button", {
            class: "fd-btn",
            onClick: reset
          }, "重置"),
          (cfg.form)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "fd-btn fd-btn-accent",
                onClick: openForm
              }, "新增"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_23, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(rows.value, (row) => {
            return (openBlock(), createElementBlock("div", {
              key: row.id,
              class: normalizeClass(["fd-item", { active: current.value && current.value.id === row.id }]),
              onClick: $event => (pick(row))
            }, [
              createElementVNode("div", _hoisted_25, [
                createElementVNode("span", {
                  class: normalizeClass(["fd-dot", statusClass(row)])
                }, null, 2),
                createElementVNode("span", _hoisted_26, toDisplayString(row[cfg.listTitle]), 1),
                createElementVNode("span", {
                  class: normalizeClass(["fd-tag", statusClass(row)])
                }, toDisplayString(row[cfg.listStatus]), 3)
              ]),
              createElementVNode("div", _hoisted_27, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.listMeta, (f) => {
                  return (openBlock(), createElementBlock("span", {
                    key: f.prop
                  }, toDisplayString(f.label) + "：" + toDisplayString(fmt(row[f.prop], f)), 1))
                }), 128))
              ])
            ], 10, _hoisted_24))
          }), 128)),
          (!loading.value && !rows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_28, "暂无符合条件的数据"))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          (current.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createElementVNode("div", _hoisted_31, [
                  createElementVNode("div", _hoisted_32, [
                    createElementVNode("span", {
                      class: normalizeClass(["fd-dot big", statusClass(current.value)])
                    }, null, 2),
                    createTextVNode(" " + toDisplayString(current.value[cfg.listTitle]) + " ", 1),
                    createElementVNode("span", {
                      class: normalizeClass(["fd-tag", statusClass(current.value)])
                    }, toDisplayString(current.value[cfg.listStatus]), 3)
                  ]),
                  createElementVNode("div", _hoisted_33, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.actions, (a) => {
                      return (openBlock(), createElementBlock("button", {
                        key: a.label,
                        class: normalizeClass(["fd-btn", a.tone === 'primary' ? 'fd-btn-primary' : 'fd-btn-accent']),
                        onClick: $event => (askAction(a))
                      }, toDisplayString(a.label), 11, _hoisted_34))
                    }), 128)),
                    createElementVNode("button", {
                      class: "fd-btn",
                      onClick: _cache[3] || (_cache[3] = $event => (openDetail(current.value)))
                    }, "查看详情"),
                    createElementVNode("button", {
                      class: "fd-btn",
                      onClick: reload
                    }, "刷新")
                  ])
                ]),
                createElementVNode("div", _hoisted_35, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.headFields, (f) => {
                    return (openBlock(), createElementBlock("div", {
                      key: f.prop,
                      class: "fd-head-field"
                    }, [
                      createElementVNode("span", _hoisted_36, toDisplayString(f.label), 1),
                      createElementVNode("span", _hoisted_37, toDisplayString(fmt(current.value[f.prop], f)), 1)
                    ]))
                  }), 128))
                ])
              ], 64))
            : (openBlock(), createElementBlock("div", _hoisted_38, "请选择左侧一条记录"))
        ]),
        createElementVNode("div", _hoisted_39, [
          createElementVNode("div", _hoisted_40, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.tabs, (t, ti) => {
              return (openBlock(), createElementBlock("button", {
                key: t.name,
                class: normalizeClass(["fd-tab", { active: activeTab.value === ti }]),
                onClick: $event => (switchTab(ti))
              }, [
                createTextVNode(toDisplayString(t.name), 1),
                (t.code)
                  ? (openBlock(), createElementBlock("span", _hoisted_42, toDisplayString(tabRows[t.code] ? tabRows[t.code].length : 0), 1))
                  : createCommentVNode("", true)
              ], 10, _hoisted_41))
            }), 128))
          ]),
          createElementVNode("div", _hoisted_43, [
            (cfg.tabs[activeTab.value])
              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  (cfg.tabs[activeTab.value].type === 'info')
                    ? (openBlock(), createElementBlock("div", _hoisted_44, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.detailFields, (f) => {
                          return (openBlock(), createElementBlock("div", {
                            key: f.prop,
                            class: "fd-info-item"
                          }, [
                            createElementVNode("span", _hoisted_45, toDisplayString(f.label), 1),
                            createElementVNode("span", _hoisted_46, toDisplayString(current.value ? fmt(current.value[f.prop], f) : '-'), 1)
                          ]))
                        }), 128))
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        (tabRows[cfg.tabs[activeTab.value].code] && tabRows[cfg.tabs[activeTab.value].code].length)
                          ? (openBlock(), createElementBlock("table", _hoisted_47, [
                              createElementVNode("thead", null, [
                                createElementVNode("tr", null, [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.tabs[activeTab.value].columns, (c) => {
                                    return (openBlock(), createElementBlock("th", {
                                      key: c.prop
                                    }, toDisplayString(c.label), 1))
                                  }), 128))
                                ])
                              ]),
                              createElementVNode("tbody", null, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(tabRows[cfg.tabs[activeTab.value].code], (r) => {
                                  return (openBlock(), createElementBlock("tr", {
                                    key: r.id
                                  }, [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.tabs[activeTab.value].columns, (c) => {
                                      return (openBlock(), createElementBlock("td", {
                                        key: c.prop
                                      }, [
                                        (c.tag)
                                          ? (openBlock(), createElementBlock("span", {
                                              key: 0,
                                              class: normalizeClass(["fd-tag", statusClassOf(r[c.prop])])
                                            }, toDisplayString(fmt(r[c.prop])), 3))
                                          : (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString(fmt(r[c.prop], c)), 1))
                                      ]))
                                    }), 128))
                                  ]))
                                }), 128))
                              ])
                            ]))
                          : (openBlock(), createElementBlock("div", _hoisted_49, "暂无关联数据"))
                      ], 64))
                ], 64))
              : createCommentVNode("", true)
          ])
        ])
      ])
    ]),
    (detailOpen.value)
      ? (openBlock(), createElementBlock("div", {
          key: 1,
          class: "fd-mask",
          onClick: _cache[6] || (_cache[6] = withModifiers($event => (detailOpen.value = false), ["self"]))
        }, [
          createElementVNode("div", _hoisted_50, [
            createElementVNode("div", _hoisted_51, [
              createElementVNode("span", null, toDisplayString(cfg.dialogTitle), 1),
              createElementVNode("button", {
                class: "fd-close",
                onClick: _cache[4] || (_cache[4] = $event => (detailOpen.value = false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_52, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.detailFields, (f) => {
                return (openBlock(), createElementBlock("div", {
                  key: f.prop,
                  class: "fd-dialog-row"
                }, [
                  createElementVNode("span", _hoisted_53, toDisplayString(f.label), 1),
                  createElementVNode("span", _hoisted_54, toDisplayString(current.value ? fmt(current.value[f.prop], f) : '-'), 1)
                ]))
              }), 128))
            ]),
            createElementVNode("div", _hoisted_55, [
              createElementVNode("button", {
                class: "fd-btn fd-btn-primary",
                onClick: _cache[5] || (_cache[5] = $event => (detailOpen.value = false))
              }, "关闭")
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (actionAsk.value)
      ? (openBlock(), createElementBlock("div", {
          key: 2,
          class: "fd-mask",
          onClick: _cache[8] || (_cache[8] = withModifiers($event => (actionAsk.value = null), ["self"]))
        }, [
          createElementVNode("div", _hoisted_56, [
            _cache[13] || (_cache[13] = createElementVNode("div", { class: "fd-confirm-title" }, "操作确认", -1)),
            createElementVNode("div", _hoisted_57, "确认对「" + toDisplayString(current.value && current.value[cfg.listTitle]) + "」执行「" + toDisplayString(actionAsk.value.label) + "」？操作结果将直接写入业务数据。", 1),
            createElementVNode("div", _hoisted_58, [
              createElementVNode("button", {
                class: "fd-btn",
                onClick: _cache[7] || (_cache[7] = $event => (actionAsk.value = null))
              }, "取消"),
              createElementVNode("button", {
                class: "fd-btn fd-btn-primary",
                disabled: acting.value,
                onClick: runAction
              }, toDisplayString(acting.value ? '处理中…' : '确认执行'), 9, _hoisted_59)
            ])
          ])
        ]))
      : createCommentVNode("", true),
    (formOpen.value)
      ? (openBlock(), createElementBlock("div", {
          key: 3,
          class: "fd-mask",
          onClick: _cache[11] || (_cache[11] = withModifiers($event => (formOpen.value = false), ["self"]))
        }, [
          createElementVNode("div", _hoisted_60, [
            createElementVNode("div", _hoisted_61, [
              createElementVNode("span", null, toDisplayString(cfg.form.title), 1),
              createElementVNode("button", {
                class: "fd-close",
                onClick: _cache[9] || (_cache[9] = $event => (formOpen.value = false))
              }, "×")
            ]),
            createElementVNode("div", _hoisted_62, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(cfg.form.fields, (f) => {
                return (openBlock(), createElementBlock("div", {
                  key: f.prop,
                  class: "fd-form-row"
                }, [
                  createElementVNode("label", _hoisted_63, [
                    createTextVNode(toDisplayString(f.label), 1),
                    (f.required)
                      ? (openBlock(), createElementBlock("em", _hoisted_64, "*"))
                      : createCommentVNode("", true)
                  ]),
                  (f.type === 'select')
                    ? withDirectives((openBlock(), createElementBlock("select", {
                        key: 0,
                        "onUpdate:modelValue": $event => ((form[f.prop]) = $event),
                        class: "fd-input"
                      }, [
                        _cache[14] || (_cache[14] = createElementVNode("option", { value: "" }, "请选择", -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(f.options, (o) => {
                          return (openBlock(), createElementBlock("option", {
                            key: o,
                            value: o
                          }, toDisplayString(o), 9, _hoisted_66))
                        }), 128))
                      ], 8, _hoisted_65)), [
                        [vModelSelect, form[f.prop]]
                      ])
                    : (f.type === 'textarea')
                      ? withDirectives((openBlock(), createElementBlock("textarea", {
                          key: 1,
                          "onUpdate:modelValue": $event => ((form[f.prop]) = $event),
                          class: "fd-textarea",
                          rows: "3"
                        }, null, 8, _hoisted_67)), [
                          [vModelText, form[f.prop]]
                        ])
                      : withDirectives((openBlock(), createElementBlock("input", {
                          key: 2,
                          "onUpdate:modelValue": $event => ((form[f.prop]) = $event),
                          class: "fd-input",
                          placeholder: f.placeholder || ''
                        }, null, 8, _hoisted_68)), [
                          [vModelText, form[f.prop]]
                        ])
                ]))
              }), 128))
            ]),
            createElementVNode("div", _hoisted_69, [
              createElementVNode("button", {
                class: "fd-btn",
                onClick: _cache[10] || (_cache[10] = $event => (formOpen.value = false))
              }, "取消"),
              createElementVNode("button", {
                class: "fd-btn fd-btn-primary",
                disabled: acting.value,
                onClick: submitForm
              }, toDisplayString(acting.value ? '提交中…' : '提交'), 9, _hoisted_70)
            ])
          ])
        ]))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-05b4ac4f"]]);

export { Page, Page as default };
