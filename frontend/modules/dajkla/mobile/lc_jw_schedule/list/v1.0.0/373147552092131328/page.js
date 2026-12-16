const { ref, reactive, onMounted, computed, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, withModifiers, createTextVNode, createCommentVNode, toDisplayString, normalizeClass, normalizeStyle, unref  } = window.__HC_VUE__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-list-container" };
const _hoisted_2 = { class: "ml-topbar" };
const _hoisted_3 = { class: "custom-title" };
const _hoisted_4 = { class: "custom-label" };
const _hoisted_5 = { class: "custom-label" };
const _hoisted_6 = { class: "custom-label" };
const _hoisted_7 = { class: "ml-drawer-head" };
const _hoisted_8 = { class: "ml-cat-list" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = {
  key: 0,
  class: "ml-cat-empty"
};
const _hoisted_11 = { class: "ml-drawer-head" };
const _hoisted_12 = { class: "ml-adv-body" };
const _hoisted_13 = { class: "ml-adv-field" };
const _hoisted_14 = { class: "ml-adv-field" };
const _hoisted_15 = { class: "ml-adv-field" };
const _hoisted_16 = { class: "ml-adv-actions" };
const tableName = 'lc_jw_schedule';
const modelId = '373144939753771008';
// 默认无权，权限加载完成后再显示按钮

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
const DynamicRenderer = window.DynamicRenderer || (window.__HC_VUE__ ? window.__HC_VUE__.resolveComponent("DynamicRenderer") : "DynamicRenderer");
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


const metadataStore = useMetadataStore();
const dataList = ref([]);
const loading = ref(false);
const finished = ref(false);
const refreshing = ref(false);
const queryParams = reactive({
  schedule_no: '',
  term: '',
  weekday: '',
  period: '',
  schedule_status: '',
  pageNum: 1,
  pageSize: 20
});

// 通用工具：把树形选项展平（分类抽屉 / 选择器共用）
const flattenOptions = (list, depth) => {
  const out = [];
  (list || []).forEach(n => {
    out.push({ id: n.id, label: n.name || n.label || n.id, _depth: depth || 0 });
    if (n.children && n.children.length) out.push(...flattenOptions(n.children, (depth || 0) + 1));
  });
  return out;
};


const termOptions = ref([]);
const category_idOptions = ref([]);
const weekdayOptions = ref([]);
const periodOptions = ref([]);
const campusOptions = ref([]);
const schedule_statusOptions = ref([]);

const showDetail = ref(false);
const currentId = ref(null);
const formMode = ref('view');

const modelPerm = reactive({
  loaded: false,
  canList: 0,
  canView: 0,
  canAdd: 0,
  canEdit: 0,
  canDelete: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      Object.keys(modelPerm).forEach((key) => {
        if (key === 'loaded') return;
        if (res.data[key] !== undefined && res.data[key] !== null) {
          modelPerm[key] = Number(res.data[key]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList == null) {
        modelPerm.canList = Number(res.data.canView) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};

const confirmVisible = ref(false);
const confirmMsg = ref('');
const confirmAction = ref(null);

onMounted(async () => {
  const appId = sessionStorage.getItem('App-Id');
  termOptions.value = [{"id":"2025-2026-1","label":"2025-2026-1","name":"2025-2026-1"},{"id":"2025-2026-2","label":"2025-2026-2","name":"2025-2026-2"},{"id":"2026-2027-1","label":"2026-2027-1","name":"2026-2027-1"},{"id":"2026-2027-2","label":"2026-2027-2","name":"2026-2027-2"}];
  metadataStore.getCategoryTree(tableName + '_category_id', appId).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group'].includes('cascader')) {
      category_idOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      category_idOptions.value = data || [];
    }
  });
  weekdayOptions.value = [{"id":"星期一","label":"星期一","name":"星期一"},{"id":"星期二","label":"星期二","name":"星期二"},{"id":"星期三","label":"星期三","name":"星期三"},{"id":"星期四","label":"星期四","name":"星期四"},{"id":"星期五","label":"星期五","name":"星期五"},{"id":"星期六","label":"星期六","name":"星期六"},{"id":"星期日","label":"星期日","name":"星期日"}];
  periodOptions.value = [{"id":"第1-2节","label":"第1-2节","name":"第1-2节"},{"id":"第3-4节","label":"第3-4节","name":"第3-4节"},{"id":"第5-6节","label":"第5-6节","name":"第5-6节"},{"id":"第7-8节","label":"第7-8节","name":"第7-8节"},{"id":"第9-10节","label":"第9-10节","name":"第9-10节"}];
  campusOptions.value = [{"id":"主校区","label":"主校区","name":"主校区"},{"id":"东校区","label":"东校区","name":"东校区"},{"id":"南校区","label":"南校区","name":"南校区"}];
  schedule_statusOptions.value = [{"id":"正常","label":"正常","name":"正常"},{"id":"冲突","label":"冲突","name":"冲突"},{"id":"停课","label":"停课","name":"停课"}];
  await loadModelPermission();
  onRefresh();
});

/** 收集请求参数：空值不下发，范围字段拼为 begin,end */
const buildQueryParams = () => {
  const params = { pageNum: queryParams.pageNum, pageSize: queryParams.pageSize };
  if (queryParams.schedule_no !== '' && queryParams.schedule_no != null) params.schedule_no = queryParams.schedule_no;
  if (queryParams.term !== '' && queryParams.term != null) params.term = queryParams.term;
  if (queryParams.weekday !== '' && queryParams.weekday != null) params.weekday = queryParams.weekday;
  if (queryParams.period !== '' && queryParams.period != null) params.period = queryParams.period;
  if (queryParams.schedule_status !== '' && queryParams.schedule_status != null) params.schedule_status = queryParams.schedule_status;
  return params;
};

const onLoad = async () => {
  loading.value = true;
  if (queryParams.pageNum === 1) {
    dataList.value = [];
    refreshing.value = false;
  }
  try {
    const res = await request({ url: `/lowCode/data/${tableName}/list`, method: 'get', params: buildQueryParams() });
    if (res.code === 200) {
      dataList.value.push(...res.rows);
      if (dataList.value.length >= (res.total || 0)) finished.value = true;
      queryParams.pageNum++;
    }
  } finally {
    loading.value = false;
  }
};

const onSearch = () => {
  onRefresh();
};

const onRefresh = () => {
  // 已有请求在加载中（如首次 van-list 自动加载）时跳过，避免并发重复请求
  if (loading.value) {
    refreshing.value = false;
    return;
  }
  queryParams.pageNum = 1;
  finished.value = false;
  loading.value = true;
  onLoad();
};

const catDrawerVisible = ref(false);
const flatTreeOptions = computed(() => flattenOptions(termOptions.value));
const selectCat = (id) => {
  queryParams.term = id;
  catDrawerVisible.value = false;
  onRefresh();
};

const advDrawerVisible = ref(false);
const showWeekdayPicker = ref(false);
const pickerColumnsWeekday = computed(() => flattenOptions(weekdayOptions.value).map(o => ({ text: o.label, value: o.id })));
const showPeriodPicker = ref(false);
const pickerColumnsPeriod = computed(() => flattenOptions(periodOptions.value).map(o => ({ text: o.label, value: o.id })));
const showScheduleStatusPicker = ref(false);
const pickerColumnsScheduleStatus = computed(() => flattenOptions(schedule_statusOptions.value).map(o => ({ text: o.label, value: o.id })));
const applyAdvanced = () => {
  advDrawerVisible.value = false;
  onRefresh();
};
const resetAdvanced = () => {
  queryParams.weekday = '';
  queryParams.period = '';
  queryParams.schedule_status = '';
};


const handleAdd = () => {
  if (!modelPerm.loaded || modelPerm.canAdd !== 1) {
    vant.showToast('没有新增权限');
    return;
  }
  currentId.value = null;
  formMode.value = 'add';
  showDetail.value = true;
};

const handleView = (item) => {
  if (!modelPerm.loaded || modelPerm.canView !== 1) {
    vant.showToast('没有查看详情权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'view';
  showDetail.value = true;
};

/** 详情弹窗内切换表单模式（如详情页点「编辑」） */
const handleSwitchMode = (mode) => {
  formMode.value = mode;
};

const handleUpdate = (item) => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  currentId.value = item.id;
  formMode.value = 'edit';
  showDetail.value = true;
};

const handleDelete = (item) => {
  if (!modelPerm.loaded || modelPerm.canDelete !== 1) {
    vant.showToast('没有删除权限');
    return;
  }
  confirmMsg.value = '确定要删除该数据吗？';
  confirmAction.value = async () => {
    const res = await request({ url: `/lowCode/data/${tableName}/${item.id}`, method: 'delete' });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('删除成功');
      onRefresh();
    }
  };
  confirmVisible.value = true;
};



const onConfirmAction = () => {
  if (confirmAction.value) confirmAction.value();
};

const handleSuccess = () => {
  showDetail.value = false;
  onRefresh();
};

const getFormPath = () => {
  const path = `/dynamic/${tableName}/form`;
  const appId = sessionStorage.getItem('App-Id');
  const base = appId ? `/app/${appId}` : '';
  return `${base}/mobile${path}`;
};

const getLabel = (options, value) => {
  if (!options || !Array.isArray(options) || value === undefined || value === null) return value;
  const findItem = (list, val) => {
    for (const item of list) {
      if (String(item.id) === String(val)) return item;
      if (item.children && item.children.length > 0) {
        const found = findItem(item.children, val);
        if (found) return found;
      }
    }
    return null;
  };
  const item = findItem(options, value);
  return item ? item.name : value;
};

return (_ctx, _cache) => {
  const _component_van_search = resolveComponent("van-search");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_list = resolveComponent("van-list");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createVNode(_component_van_search, {
        modelValue: queryParams.schedule_no,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((queryParams.schedule_no) = $event)),
        placeholder: "请输入排课编号",
        onSearch: onSearch
      }, null, 8, ["modelValue"]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[1] || (_cache[1] = $event => (catDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "apps-o" }),
        _cache[26] || (_cache[26] = createElementVNode("span", null, "分类", -1))
      ]),
      createElementVNode("div", {
        class: "ml-topbar-btn",
        onClick: _cache[2] || (_cache[2] = $event => (advDrawerVisible.value = true))
      }, [
        createVNode(_component_van_icon, { name: "filter-o" }),
        _cache[27] || (_cache[27] = createElementVNode("span", null, "筛选", -1))
      ])
    ]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh
    }, {
      default: withCtx(() => [
        createVNode(_component_van_list, {
          loading: loading.value,
          "onUpdate:loading": _cache[4] || (_cache[4] = $event => ((loading).value = $event)),
          finished: finished.value,
          "finished-text": "没有更多了",
          onLoad: onLoad
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(dataList.value, (item) => {
              return (openBlock(), createBlock(_component_van_cell, {
                key: item.id,
                class: "list-item",
                onClick: $event => (handleView(item))
              }, {
                title: withCtx(() => [
                  createElementVNode("span", _hoisted_3, toDisplayString(item.schedule_no || '业务单据'), 1)
                ]),
                label: withCtx(() => [
                  createElementVNode("div", _hoisted_4, "学期: " + toDisplayString(getLabel(termOptions.value, item.term) || '无'), 1),
                  createElementVNode("div", _hoisted_5, "班级: " + toDisplayString(item.class_name || '无'), 1),
                  createElementVNode("div", _hoisted_6, "课程名称: " + toDisplayString(item.course_name || '无'), 1)
                ]),
                value: withCtx(() => [
                  createElementVNode("div", {
                    class: "item-ops",
                    onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
                  }, [
                    (modelPerm.canEdit === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 0,
                          size: "mini",
                          type: "primary",
                          plain: "",
                          onClick: $event => (handleUpdate(item))
                        }, {
                          default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true),
                    (modelPerm.canDelete === 1)
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 1,
                          size: "mini",
                          type: "danger",
                          plain: "",
                          onClick: $event => (handleDelete(item))
                        }, {
                          default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : createCommentVNode("", true)
                  ])
                ]),
                _: 2
              }, 1032, ["onClick"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["loading", "finished"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    (modelPerm.canAdd === 1)
      ? (openBlock(), createBlock(_component_van_button, {
          key: 0,
          icon: "plus",
          type: "primary",
          round: "",
          class: "add-btn",
          onClick: handleAdd
        }))
      : createCommentVNode("", true),
    createVNode(_component_van_popup, {
      show: catDrawerVisible.value,
      "onUpdate:show": _cache[8] || (_cache[8] = $event => ((catDrawerVisible).value = $event)),
      position: "left",
      style: { width: '78%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_7, [
          _cache[30] || (_cache[30] = createElementVNode("span", null, "分类筛选", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[6] || (_cache[6] = $event => (catDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("div", {
            class: normalizeClass(["ml-cat-item", { active: queryParams.term === '' }]),
            onClick: _cache[7] || (_cache[7] = $event => (selectCat('')))
          }, "全部", 2),
          (openBlock(true), createElementBlock(Fragment, null, renderList(flatTreeOptions.value, (cat) => {
            return (openBlock(), createElementBlock("div", {
              key: cat.id,
              class: normalizeClass(["ml-cat-item", { active: String(queryParams.term) === String(cat.id) }]),
              style: normalizeStyle({ paddingLeft: (14 + cat._depth * 16) + 'px' }),
              onClick: $event => (selectCat(cat.id))
            }, toDisplayString(cat.label), 15, _hoisted_9))
          }), 128)),
          (!flatTreeOptions.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_10, "暂无分类数据"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: advDrawerVisible.value,
      "onUpdate:show": _cache[22] || (_cache[22] = $event => ((advDrawerVisible).value = $event)),
      position: "right",
      style: { width: '86%', height: '100%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_11, [
          _cache[31] || (_cache[31] = createElementVNode("span", null, "高级查询", -1)),
          createVNode(_component_van_icon, {
            name: "cross",
            onClick: _cache[9] || (_cache[9] = $event => (advDrawerVisible.value = false))
          })
        ]),
        createElementVNode("div", _hoisted_12, [
          createElementVNode("div", _hoisted_13, [
            _cache[32] || (_cache[32] = createElementVNode("div", { class: "ml-adv-label" }, "星期", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(weekdayOptions.value, queryParams.weekday),
              readonly: "",
              "is-link": "",
              placeholder: "请选择星期",
              onClick: _cache[10] || (_cache[10] = $event => (showWeekdayPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showWeekdayPicker.value,
            "onUpdate:show": _cache[13] || (_cache[13] = $event => ((showWeekdayPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsWeekday.value,
                title: '选择星期',
                onConfirm: _cache[11] || (_cache[11] = (val) => { queryParams.weekday = val.selectedValues[0]; showWeekdayPicker.value = false; }),
                onCancel: _cache[12] || (_cache[12] = $event => (showWeekdayPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_14, [
            _cache[33] || (_cache[33] = createElementVNode("div", { class: "ml-adv-label" }, "节次", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(periodOptions.value, queryParams.period),
              readonly: "",
              "is-link": "",
              placeholder: "请选择节次",
              onClick: _cache[14] || (_cache[14] = $event => (showPeriodPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showPeriodPicker.value,
            "onUpdate:show": _cache[17] || (_cache[17] = $event => ((showPeriodPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsPeriod.value,
                title: '选择节次',
                onConfirm: _cache[15] || (_cache[15] = (val) => { queryParams.period = val.selectedValues[0]; showPeriodPicker.value = false; }),
                onCancel: _cache[16] || (_cache[16] = $event => (showPeriodPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_15, [
            _cache[34] || (_cache[34] = createElementVNode("div", { class: "ml-adv-label" }, "排课状态", -1)),
            createVNode(_component_van_field, {
              "model-value": getLabel(schedule_statusOptions.value, queryParams.schedule_status),
              readonly: "",
              "is-link": "",
              placeholder: "请选择排课状态",
              onClick: _cache[18] || (_cache[18] = $event => (showScheduleStatusPicker.value = true))
            }, null, 8, ["model-value"])
          ]),
          createVNode(_component_van_popup, {
            show: showScheduleStatusPicker.value,
            "onUpdate:show": _cache[21] || (_cache[21] = $event => ((showScheduleStatusPicker).value = $event)),
            position: "bottom",
            round: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_van_picker, {
                columns: pickerColumnsScheduleStatus.value,
                title: '选择排课状态',
                onConfirm: _cache[19] || (_cache[19] = (val) => { queryParams.schedule_status = val.selectedValues[0]; showScheduleStatusPicker.value = false; }),
                onCancel: _cache[20] || (_cache[20] = $event => (showScheduleStatusPicker.value = false))
              }, null, 8, ["columns"])
            ]),
            _: 1
          }, 8, ["show"]),
          createElementVNode("div", _hoisted_16, [
            createVNode(_component_van_button, {
              block: "",
              plain: "",
              onClick: resetAdvanced
            }, {
              default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              block: "",
              type: "primary",
              onClick: applyAdvanced
            }, {
              default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: showDetail.value,
      "onUpdate:show": _cache[24] || (_cache[24] = $event => ((showDetail).value = $event)),
      position: "right",
      style: { width: '100%', height: '100%' }
    }, {
      default: withCtx(() => [
        (showDetail.value)
          ? (openBlock(), createBlock(unref(DynamicRenderer), {
              key: 0,
              path: getFormPath(),
              id: currentId.value,
              mode: formMode.value,
              onSuccess: handleSuccess,
              onCancel: _cache[23] || (_cache[23] = $event => (showDetail.value = false)),
              onSwitchMode: handleSwitchMode
            }, null, 8, ["path", "id", "mode"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_dialog, {
      show: confirmVisible.value,
      "onUpdate:show": _cache[25] || (_cache[25] = $event => ((confirmVisible).value = $event)),
      title: "提示",
      message: confirmMsg.value,
      "show-cancel-button": "",
      onConfirm: onConfirmAction
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-3ab5bd04"]]);

export { Page, Page as default };
