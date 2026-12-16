const { computed, ref, reactive, onMounted, watch, resolveComponent, openBlock, createElementBlock, Fragment, createVNode, withCtx, toDisplayString, createBlock, renderList, createElementVNode, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-form-wrapper" };
const _hoisted_2 = { key: 0 };
const _hoisted_3 = { key: 0 };
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { key: 0 };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { key: 0 };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_14 = { class: "lc-form-flow-pane" };
const _hoisted_15 = { class: "lc-form-flow-pane" };
const _hoisted_16 = {
  key: 0,
  class: "audit-panel-area"
};
const _hoisted_17 = { class: "audit-actions" };
const _hoisted_18 = {
  key: 1,
  class: "form-footer-actions"
};
const _hoisted_19 = { key: 0 };
const _hoisted_20 = { key: 0 };
const _hoisted_21 = { key: 0 };
const _hoisted_22 = { key: 0 };
const _hoisted_23 = { key: 0 };
const _hoisted_24 = { key: 0 };
const _hoisted_25 = { key: 0 };
const _hoisted_26 = { key: 0 };
const _hoisted_27 = { key: 0 };
const _hoisted_28 = { key: 0 };
const _hoisted_29 = { key: 0 };
const _hoisted_30 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_31 = {
  key: 0,
  class: "form-footer-actions"
};

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined } // add, edit, view, audit, copy
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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


useMetadataStore();

const props = __props;

const route = useRoute();
const router = useRouter();
computed(() => props.id || route.query.id || route.params.id || '');
const emit = __emit;

const normalizePageMode = (mode) => {
  const m = (mode ?? '').toString().toLowerCase().trim();
  if (['edit', 'update', 'modify'].includes(m)) return 'edit';
  if (['add', 'create', 'new'].includes(m)) return 'add';
  if (['copy', 'clone'].includes(m)) return 'copy';
  if (['view', 'detail', 'read'].includes(m)) return 'view';
  if (m === 'audit') return 'audit';
  return m || 'add';
};
const currentId = computed(() => {
  // 如果通过 Props 传入了模式，说明它是作为子表单操作，ID 必须来自 Props 或后续提交产生，绝不能读取全局路由
  if (props.mode) return props.id;
  return props.id || (route && route.path && route.path.includes('/dynamic/') ? route.query?.id : undefined);
});
const currentMode = computed(() => {
  const raw = props.mode || (route && route.path && route.path.includes('/dynamic/') ? route.query?.mode : undefined);
  if (raw != null && raw !== '') return normalizePageMode(raw);
  return currentId.value ? 'view' : 'add';
});

const formRef = ref();
const submitLoading = ref(false);
const modelId = ref('373144939284008960');
const tableName = ref('lc_jw_plan');
ref(sessionStorage.getItem('App-Id'));
// 默认无权，权限接口返回后再显示保存和编辑按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId.value,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      modelPerm.canView = Number(res.data.canView) === 1 ? 1 : 0;
      modelPerm.canAdd = Number(res.data.canAdd) === 1 ? 1 : 0;
      modelPerm.canEdit = Number(res.data.canEdit) === 1 ? 1 : 0;
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};



const termOptions = ref([]);
const collegeOptions = ref([]);
const plan_statusOptions = ref([]);

const form = reactive({
  plan_no: undefined,
  term: undefined,
  course_no: undefined,
  course_name: undefined,
  college: undefined,
  teacher_name: undefined,
  class_name: undefined,
  capacity: undefined,
  weeks: undefined,
  weekly_hours: undefined,
  plan_status: undefined,
  audit_opinion: undefined,
});

const rules = reactive({
  plan_no: [{ required: true, message: '请输入计划编号', trigger: 'blur' }],
  term: [{ required: true, message: '请输入学期', trigger: 'blur' }],
  course_no: [{ required: true, message: '请输入课程代码', trigger: 'blur' }],
  course_name: [{ required: true, message: '请输入课程名称', trigger: 'blur' }],
  college: [{ required: true, message: '请输入开课学院', trigger: 'blur' }],
  teacher_name: [{ required: true, message: '请输入任课教师', trigger: 'blur' }],
  class_name: [{ required: true, message: '请输入授课班级', trigger: 'blur' }],
  capacity: [{ required: true, message: '请输入选课人数上限', trigger: 'blur' }],
  weekly_hours: [{ required: true, message: '请输入周学时', trigger: 'blur' }],
  plan_status: [{ required: true, message: '请输入开课状态', trigger: 'blur' }],
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});

const viewActiveTab = ref('base');
const isViewMode = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isWorkflowEnabled = ref(true);
const instanceId = ref(null);
const resolvedTaskId = ref(null);
const submitReviewLoading = ref(false);
const auditForm = reactive({ message: '' });
const auditFormRef = ref(null);
const showViewTabs = computed(() => {
  if (!isViewMode.value || !currentId.value) return false;
  if (isWorkflowEnabled.value || instanceId.value) return true;
  return false;
});

const canShowEditInView = computed(() => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) return false;
  const status = form.audit_status;
  return !['1', '2', 1, 2].includes(status);
});
const canShowSubmitReview = computed(() => {
  if (!isViewMode.value || !isWorkflowEnabled.value) return false;
  const status = form.audit_status;
  return status == '0' || status === 0 || status == null || status === '';
});

const canShowAuditActions = computed(() => {
  if (!isWorkflowEnabled.value || !resolvedTaskId.value) return false;
  return isViewMode.value || currentMode.value === 'audit';
});

const loadInstanceId = async () => {
  if (!currentId.value || !isWorkflowEnabled.value || currentMode.value === 'add') {
    instanceId.value = null;
    return;
  }
  if (currentMode.value === 'audit' && route.query?.instanceId) {
    instanceId.value = route.query.instanceId;
    return;
  }
  try {
    const res = await request({
      url: '/api/lc/flow/instanceId',
      method: 'get',
      params: { tableName: tableName.value, recordId: currentId.value }
    });
    instanceId.value = (res.code === 200 && res.data) ? res.data : null;
  } catch (e) {
    console.error('获取工作流实例 ID 失败:', e);
    instanceId.value = null;
  }
};

const loadTodoTask = async () => {
  resolvedTaskId.value = null;
  if (!currentId.value || !modelId.value || !isWorkflowEnabled.value) return;
  if (['add', 'copy'].includes(currentMode.value)) return;
  try {
    const todoRes = await request({
      url: '/flow/execute/toDoPage',
      method: 'get',
      params: { pageNum: 1, pageSize: 999 }
    });
    const businessId = `${modelId.value}:${currentId.value}`;
    const hit = (todoRes.rows || []).find(task => String(task.businessId) === businessId);
    if (hit) resolvedTaskId.value = hit.id;
  } catch (e) {
    console.error('匹配待办任务失败:', e);
  }
};

const refreshFlowState = async () => {
  await loadInstanceId();
  await loadTodoTask();
};

const handleSubmitReview = async () => {
  if (!modelId.value || !currentId.value) {
    ElMessage.error('无法获取模型或记录信息，无法提审');
    return;
  }
  try {
    await ElMessageBox.confirm('确认提交审核吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    });
    submitReviewLoading.value = true;
    const res = await request({
      url: '/api/lc/flow/submit',
      method: 'post',
      data: { modelId: modelId.value, recordId: currentId.value }
    });
    if (res.code === 200) {
      ElMessage.success('提交审核成功');
      await loadDetail();
      await refreshFlowState();
    } else {
      ElMessage.error(res.msg || '提交审核失败');
    }
  } catch (e) {
    if (e !== 'cancel') console.error('提交审核失败:', e);
  } finally {
    submitReviewLoading.value = false;
  }
};

const handleAuditApprove = async () => {
  if (!auditFormRef.value || !resolvedTaskId.value) return;
  await auditFormRef.value.validate(async (valid) => {
    if (!valid) return;
    try {
      const res = await request({
        url: '/api/lc/flow/approve',
        method: 'post',
        data: {
          taskId: resolvedTaskId.value,
          modelId: modelId.value,
          recordId: currentId.value,
          message: auditForm.message,
          data: {}
        }
      });
      if (res.code === 200) {
        ElMessage.success('审批通过成功');
        await loadDetail();
        await refreshFlowState();
      }
    } catch (e) {
      console.error('审批通过失败:', e);
    }
  });
};

const handleAuditReject = async () => {
  if (!auditFormRef.value || !resolvedTaskId.value) return;
  await auditFormRef.value.validate(async (valid) => {
    if (!valid) return;
    try {
      const res = await request({
        url: '/api/lc/flow/reject',
        method: 'post',
        data: {
          taskId: resolvedTaskId.value,
          modelId: modelId.value,
          recordId: currentId.value,
          message: auditForm.message
        }
      });
      if (res.code === 200) {
        ElMessage.success('审批驳回成功');
        await loadDetail();
        await refreshFlowState();
      }
    } catch (e) {
      console.error('审批驳回失败:', e);
    }
  });
};

const loadOptions = async () => {
  termOptions.value = [{"id":"2025-2026-1","label":"2025-2026-1","name":"2025-2026-1"},{"id":"2025-2026-2","label":"2025-2026-2","name":"2025-2026-2"},{"id":"2026-2027-1","label":"2026-2027-1","name":"2026-2027-1"},{"id":"2026-2027-2","label":"2026-2027-2","name":"2026-2027-2"}];
  collegeOptions.value = [{"id":"计算机学院","label":"计算机学院","name":"计算机学院"},{"id":"经济管理学院","label":"经济管理学院","name":"经济管理学院"},{"id":"外国语学院","label":"外国语学院","name":"外国语学院"},{"id":"机械工程学院","label":"机械工程学院","name":"机械工程学院"},{"id":"数学与统计学院","label":"数学与统计学院","name":"数学与统计学院"},{"id":"马克思主义学院","label":"马克思主义学院","name":"马克思主义学院"}];
  plan_statusOptions.value = [{"id":"待审核","label":"待审核","name":"待审核"},{"id":"已发布","label":"已发布","name":"已发布"},{"id":"已停开","label":"已停开","name":"已停开"}];
};

const loadDetail = async () => {
  try {
    const res = await request({
      url: `/lowCode/data/${tableName.value}/${currentId.value}`,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const row = res.data;
      if (row.attachment && typeof row.attachment === 'string') {
        try { row.attachment = safeJsonParse(row.attachment); } catch (e) { row.attachment = []; }
      } else if (!row.attachment) {
        row.attachment = [];
      }
      Object.assign(form, row);
    }
  } catch (error) {
    // console.error('加载详情失败', error);
  }
};

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && !['add', 'relate'].includes(currentMode.value)) {
    await loadDetail();
    await refreshFlowState();
  }
});

watch(() => [currentId.value, currentMode.value], async ([newId, newMode]) => {
  if (newId && !['add', 'relate'].includes(newMode)) {
    await loadDetail();
    await refreshFlowState();
  }
}, { immediate: false });

const onSubmit = async () => {
  if (!formRef.value) return;
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    ElMessage.warning(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true;
      try {
        const postData = reactive({ ...form });
        if (Array.isArray(postData.attachment)) {
          postData.attachment = JSON.stringify(postData.attachment);
        }
        const isEdit = currentMode.value === 'edit';
        if (currentMode.value === 'copy') {
          delete postData.id;
        }
        const url = isEdit ? `/lowCode/data/${tableName.value}/${currentId.value}` : `/lowCode/data/${tableName.value}`;
        const method = isEdit ? 'put' : 'post';
        const res = await request({
          url,
          method,
          data: postData
        });

        if (res.code === 200) {
          const successText = isEdit ? '修改' : (currentMode.value === 'copy' ? '复制' : '提交');
          ElMessage.success(`${successText}成功`);
          const entryId = isEdit ? currentId.value : (res.data?.id || res.data || res.id);
          emit('success', entryId);
          // 如果是作为组件子项（有 props.mode）或者是关联新增/复制，则在此终止，防止对主路由产生副作用
          if (props.mode || ['relate', 'copy'].includes(currentMode.value)) return;

          emit('switch-mode', 'view', entryId);

          if (router && route && route.path && route.path.includes('/dynamic/')) {
            router.push({ path: route.path, query: { ...route.query, mode: 'view', id: entryId } });
          }
        } else {
          ElMessage.error(res.msg || '提交失败');
        }
      } catch (error) {
        // console.error('提交失败', error);
      } finally {
        submitLoading.value = false;
      }
    }
  });
};

const onReset = () => {
  formRef.value.resetFields();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    ElMessage.warning('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
  // 只有非组件形式（无 props.mode）且路由匹配时，才允许修改全局 url
  if (!props.mode && router && route && route.path && route.path.includes('/dynamic/')) {
    router.push({ path: route.path, query: { ...route.query, mode: 'edit', id: currentId.value } });
  }
};

const safeJsonParse = (str) => {
  if (!str) return [];
  try {
    const trimmed = str.trim();
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      const processedStr = trimmed
        .replace(/:\s*(-?\d{15,})(?=\s*[,}\]])/g, ': "$1"')
        .replace(/([\[,]\s*)(-?\d{15,})(?=\s*[,}\]])/g, '$1"$2"');
      return JSON.parse(processedStr);
    }
    return trimmed;
  } catch (e) {
    try {
      return JSON.parse(str);
    } catch (err) {
      return [];
    }
  }
};

const getLabel = (options, value) => {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value;
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = safeJsonParse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (String(node.id || node.value) === String(val)) return node.name || node.label;
      if (node.children && node.children.length > 0) stack.push(...node.children);
    }
    return val;
  };
  if (Array.isArray(valArr)) {
    return valArr.map(v => getValueLabel(v)).join(', ');
  }
  return getValueLabel(valArr);
};

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_LcAuditRecord = resolveComponent("LcAuditRecord");
  const _component_LcFlowChart = resolveComponent("LcFlowChart");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_divider = resolveComponent("el-divider");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_card = resolveComponent("el-card");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    (showViewTabs.value)
      ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createVNode(_component_el_tabs, {
            modelValue: viewActiveTab.value,
            "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((viewActiveTab).value = $event)),
            class: "lc-form-view-tabs"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                label: "基础信息",
                name: "base"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_form, {
                    model: form,
                    rules: rules,
                    ref_key: "formRef",
                    ref: formRef,
                    "label-width": "160px",
                    class: "lc-table-form",
                    disabled: isReadOnly.value
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_row, { gutter: 0 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "计划编号",
                                prop: "plan_no"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(form.plan_no), 1))
                                    : (openBlock(), createBlock(_component_el_input, {
                                        key: 1,
                                        modelValue: form.plan_no,
                                        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.plan_no) = $event)),
                                        placeholder: "请输入计划编号"
                                      }, null, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "学期",
                                prop: "term"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_3, toDisplayString(getLabel(termOptions.value, form.term)), 1))
                                    : (openBlock(), createBlock(_component_el_select, {
                                        key: 1,
                                        modelValue: form.term,
                                        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.term) = $event)),
                                        placeholder: "请选择学期",
                                        style: {"width":"100%"}
                                      }, {
                                        default: withCtx(() => [
                                          (openBlock(true), createElementBlock(Fragment, null, renderList(termOptions.value, (item) => {
                                            return (openBlock(), createBlock(_component_el_option, {
                                              key: item.id,
                                              label: item.label,
                                              value: item.id
                                            }, null, 8, ["label", "value"]))
                                          }), 128))
                                        ]),
                                        _: 1
                                      }, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "课程代码",
                                prop: "course_no"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(form.course_no), 1))
                                    : (openBlock(), createBlock(_component_el_input, {
                                        key: 1,
                                        modelValue: form.course_no,
                                        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.course_no) = $event)),
                                        placeholder: "请输入课程代码"
                                      }, null, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "课程名称",
                                prop: "course_name"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(form.course_name), 1))
                                    : (openBlock(), createBlock(_component_el_input, {
                                        key: 1,
                                        modelValue: form.course_name,
                                        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.course_name) = $event)),
                                        placeholder: "请输入课程名称"
                                      }, null, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "开课学院",
                                prop: "college"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(getLabel(collegeOptions.value, form.college)), 1))
                                    : (openBlock(), createBlock(_component_el_select, {
                                        key: 1,
                                        modelValue: form.college,
                                        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.college) = $event)),
                                        placeholder: "请选择开课学院",
                                        style: {"width":"100%"}
                                      }, {
                                        default: withCtx(() => [
                                          (openBlock(true), createElementBlock(Fragment, null, renderList(collegeOptions.value, (item) => {
                                            return (openBlock(), createBlock(_component_el_option, {
                                              key: item.id,
                                              label: item.label,
                                              value: item.id
                                            }, null, 8, ["label", "value"]))
                                          }), 128))
                                        ]),
                                        _: 1
                                      }, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "任课教师",
                                prop: "teacher_name"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(form.teacher_name), 1))
                                    : (openBlock(), createBlock(_component_el_input, {
                                        key: 1,
                                        modelValue: form.teacher_name,
                                        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.teacher_name) = $event)),
                                        placeholder: "请输入任课教师"
                                      }, null, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "授课班级",
                                prop: "class_name"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(form.class_name), 1))
                                    : (openBlock(), createBlock(_component_el_input, {
                                        key: 1,
                                        modelValue: form.class_name,
                                        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.class_name) = $event)),
                                        placeholder: "请输入授课班级"
                                      }, null, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "选课人数上限",
                                prop: "capacity"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(form.capacity), 1))
                                    : (openBlock(), createBlock(_component_el_input_number, {
                                        key: 1,
                                        modelValue: form.capacity,
                                        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.capacity) = $event)),
                                        placeholder: "请输入选课人数上限"
                                      }, null, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "上课周次",
                                prop: "weeks"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(form.weeks), 1))
                                    : (openBlock(), createBlock(_component_el_input, {
                                        key: 1,
                                        modelValue: form.weeks,
                                        "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.weeks) = $event)),
                                        placeholder: "请输入上课周次"
                                      }, null, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "周学时",
                                prop: "weekly_hours"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(form.weekly_hours), 1))
                                    : (openBlock(), createBlock(_component_el_input_number, {
                                        key: 1,
                                        modelValue: form.weekly_hours,
                                        "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.weekly_hours) = $event)),
                                        placeholder: "请输入周学时"
                                      }, null, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 12 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "开课状态",
                                prop: "plan_status"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(getLabel(plan_statusOptions.value, form.plan_status)), 1))
                                    : (openBlock(), createBlock(_component_el_select, {
                                        key: 1,
                                        modelValue: form.plan_status,
                                        "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.plan_status) = $event)),
                                        placeholder: "请选择开课状态",
                                        style: {"width":"100%"}
                                      }, {
                                        default: withCtx(() => [
                                          (openBlock(true), createElementBlock(Fragment, null, renderList(plan_statusOptions.value, (item) => {
                                            return (openBlock(), createBlock(_component_el_option, {
                                              key: item.id,
                                              label: item.label,
                                              value: item.id
                                            }, null, 8, ["label", "value"]))
                                          }), 128))
                                        ]),
                                        _: 1
                                      }, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_col, { span: 24 }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "审批意见",
                                prop: "audit_opinion"
                              }, {
                                default: withCtx(() => [
                                  (isReadOnly.value)
                                    ? (openBlock(), createElementBlock("div", _hoisted_13, toDisplayString(form.audit_opinion), 1))
                                    : (openBlock(), createBlock(_component_el_input, {
                                        key: 1,
                                        type: "textarea",
                                        modelValue: form.audit_opinion,
                                        "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.audit_opinion) = $event)),
                                        rows: 3,
                                        placeholder: "请输入审批意见"
                                      }, null, 8, ["modelValue"]))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["model", "rules", "disabled"])
                ]),
                _: 1
              }),
              (isWorkflowEnabled.value)
                ? (openBlock(), createBlock(_component_el_tab_pane, {
                    key: 0,
                    label: "审核记录",
                    name: "auditRecord",
                    lazy: ""
                  }, {
                    default: withCtx(() => [
                      createElementVNode("div", _hoisted_14, [
                        createVNode(_component_LcAuditRecord, { "instance-id": instanceId.value }, null, 8, ["instance-id"])
                      ])
                    ]),
                    _: 1
                  }))
                : createCommentVNode("", true),
              (isWorkflowEnabled.value)
                ? (openBlock(), createBlock(_component_el_tab_pane, {
                    key: 1,
                    label: "流程图",
                    name: "flowChart",
                    lazy: ""
                  }, {
                    default: withCtx(() => [
                      createElementVNode("div", _hoisted_15, [
                        (viewActiveTab.value === 'flowChart')
                          ? (openBlock(), createBlock(_component_LcFlowChart, {
                              "instance-id": instanceId.value,
                              key: instanceId.value || 'no-flow'
                            }, null, 8, ["instance-id"]))
                          : createCommentVNode("", true)
                      ])
                    ]),
                    _: 1
                  }))
                : createCommentVNode("", true)
            ]),
            _: 1
          }, 8, ["modelValue"]),
          (canShowAuditActions.value)
            ? (openBlock(), createElementBlock("div", _hoisted_16, [
                createVNode(_component_el_divider, { "content-position": "left" }, {
                  default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                    createTextVNode("工作流审批处理", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_form, {
                  model: auditForm,
                  ref_key: "auditFormRef",
                  ref: auditFormRef,
                  "label-width": "120px",
                  style: {"margin-top":"15px"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form_item, {
                      label: "审批意见",
                      prop: "message",
                      rules: [{ required: true, message: '请填写审批意见', trigger: 'blur' }]
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          type: "textarea",
                          rows: 3,
                          modelValue: auditForm.message,
                          "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((auditForm.message) = $event)),
                          placeholder: "请在此输入审核审批处理意见..."
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_form_item, null, {
                      default: withCtx(() => [
                        createElementVNode("div", _hoisted_17, [
                          createVNode(_component_el_button, {
                            type: "success",
                            icon: "Check",
                            onClick: handleAuditApprove
                          }, {
                            default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                              createTextVNode("审批通过", -1)
                            ]))]),
                            _: 1
                          }),
                          createVNode(_component_el_button, {
                            type: "danger",
                            icon: "Close",
                            onClick: handleAuditReject
                          }, {
                            default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                              createTextVNode("审批驳回", -1)
                            ]))]),
                            _: 1
                          })
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model"])
              ]))
            : createCommentVNode("", true),
          (canShowSubmitReview.value || canShowEditInView.value)
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                (canShowSubmitReview.value)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "success",
                      icon: "Promotion",
                      loading: submitReviewLoading.value,
                      onClick: handleSubmitReview
                    }, {
                      default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                        createTextVNode("提交审核", -1)
                      ]))]),
                      _: 1
                    }, 8, ["loading"]))
                  : createCommentVNode("", true),
                (canShowEditInView.value)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 1,
                      type: "primary",
                      icon: "Edit",
                      onClick: handleEdit
                    }, {
                      default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                        createTextVNode("修改", -1)
                      ]))]),
                      _: 1
                    }))
                  : createCommentVNode("", true)
              ]))
            : createCommentVNode("", true)
        ], 64))
      : createCommentVNode("", true),
    (!showViewTabs.value)
      ? (openBlock(), createBlock(_component_el_card, {
          key: 1,
          shadow: "hover"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: form,
              rules: rules,
              ref_key: "formRef",
              ref: formRef,
              "label-width": "160px",
              class: "lc-table-form",
              disabled: isReadOnly.value
            }, {
              default: withCtx(() => [
                createVNode(_component_el_row, { gutter: 0 }, {
                  default: withCtx(() => [
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "计划编号",
                          prop: "plan_no"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_19, toDisplayString(form.plan_no), 1))
                              : (openBlock(), createBlock(_component_el_input, {
                                  key: 1,
                                  modelValue: form.plan_no,
                                  "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.plan_no) = $event)),
                                  placeholder: "请输入计划编号"
                                }, null, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "学期",
                          prop: "term"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_20, toDisplayString(getLabel(termOptions.value, form.term)), 1))
                              : (openBlock(), createBlock(_component_el_select, {
                                  key: 1,
                                  modelValue: form.term,
                                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.term) = $event)),
                                  placeholder: "请选择学期",
                                  style: {"width":"100%"}
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(termOptions.value, (item) => {
                                      return (openBlock(), createBlock(_component_el_option, {
                                        key: item.id,
                                        label: item.label,
                                        value: item.id
                                      }, null, 8, ["label", "value"]))
                                    }), 128))
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "课程代码",
                          prop: "course_no"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_21, toDisplayString(form.course_no), 1))
                              : (openBlock(), createBlock(_component_el_input, {
                                  key: 1,
                                  modelValue: form.course_no,
                                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.course_no) = $event)),
                                  placeholder: "请输入课程代码"
                                }, null, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "课程名称",
                          prop: "course_name"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_22, toDisplayString(form.course_name), 1))
                              : (openBlock(), createBlock(_component_el_input, {
                                  key: 1,
                                  modelValue: form.course_name,
                                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((form.course_name) = $event)),
                                  placeholder: "请输入课程名称"
                                }, null, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "开课学院",
                          prop: "college"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_23, toDisplayString(getLabel(collegeOptions.value, form.college)), 1))
                              : (openBlock(), createBlock(_component_el_select, {
                                  key: 1,
                                  modelValue: form.college,
                                  "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((form.college) = $event)),
                                  placeholder: "请选择开课学院",
                                  style: {"width":"100%"}
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(collegeOptions.value, (item) => {
                                      return (openBlock(), createBlock(_component_el_option, {
                                        key: item.id,
                                        label: item.label,
                                        value: item.id
                                      }, null, 8, ["label", "value"]))
                                    }), 128))
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "任课教师",
                          prop: "teacher_name"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_24, toDisplayString(form.teacher_name), 1))
                              : (openBlock(), createBlock(_component_el_input, {
                                  key: 1,
                                  modelValue: form.teacher_name,
                                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((form.teacher_name) = $event)),
                                  placeholder: "请输入任课教师"
                                }, null, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "授课班级",
                          prop: "class_name"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_25, toDisplayString(form.class_name), 1))
                              : (openBlock(), createBlock(_component_el_input, {
                                  key: 1,
                                  modelValue: form.class_name,
                                  "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((form.class_name) = $event)),
                                  placeholder: "请输入授课班级"
                                }, null, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "选课人数上限",
                          prop: "capacity"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_26, toDisplayString(form.capacity), 1))
                              : (openBlock(), createBlock(_component_el_input_number, {
                                  key: 1,
                                  modelValue: form.capacity,
                                  "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((form.capacity) = $event)),
                                  placeholder: "请输入选课人数上限"
                                }, null, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "上课周次",
                          prop: "weeks"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_27, toDisplayString(form.weeks), 1))
                              : (openBlock(), createBlock(_component_el_input, {
                                  key: 1,
                                  modelValue: form.weeks,
                                  "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((form.weeks) = $event)),
                                  placeholder: "请输入上课周次"
                                }, null, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "周学时",
                          prop: "weekly_hours"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_28, toDisplayString(form.weekly_hours), 1))
                              : (openBlock(), createBlock(_component_el_input_number, {
                                  key: 1,
                                  modelValue: form.weekly_hours,
                                  "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((form.weekly_hours) = $event)),
                                  placeholder: "请输入周学时"
                                }, null, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 12 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "开课状态",
                          prop: "plan_status"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("span", _hoisted_29, toDisplayString(getLabel(plan_statusOptions.value, form.plan_status)), 1))
                              : (openBlock(), createBlock(_component_el_select, {
                                  key: 1,
                                  modelValue: form.plan_status,
                                  "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((form.plan_status) = $event)),
                                  placeholder: "请选择开课状态",
                                  style: {"width":"100%"}
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(plan_statusOptions.value, (item) => {
                                      return (openBlock(), createBlock(_component_el_option, {
                                        key: item.id,
                                        label: item.label,
                                        value: item.id
                                      }, null, 8, ["label", "value"]))
                                    }), 128))
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_col, { span: 24 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "审批意见",
                          prop: "audit_opinion"
                        }, {
                          default: withCtx(() => [
                            (isReadOnly.value)
                              ? (openBlock(), createElementBlock("div", _hoisted_30, toDisplayString(form.audit_opinion), 1))
                              : (openBlock(), createBlock(_component_el_input, {
                                  key: 1,
                                  type: "textarea",
                                  modelValue: form.audit_opinion,
                                  "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((form.audit_opinion) = $event)),
                                  rows: 3,
                                  placeholder: "请输入审批意见"
                                }, null, 8, ["modelValue"]))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model", "rules", "disabled"]),
            (canSubmit.value)
              ? (openBlock(), createElementBlock("div", _hoisted_31, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    onClick: onSubmit,
                    loading: submitLoading.value
                  }, {
                    default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                      createTextVNode("提交", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"]),
                  createVNode(_component_el_button, { onClick: onReset }, {
                    default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                      createTextVNode("重置", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : createCommentVNode("", true)
          ]),
          _: 1
        }))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-13f2094d"]]);

export { Page, Page as default };
