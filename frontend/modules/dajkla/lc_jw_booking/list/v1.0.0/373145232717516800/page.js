const { computed, ref, reactive, toRefs, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createVNode, withCtx, createBlock, createElementVNode, Fragment, renderList, normalizeStyle, normalizeClass, withModifiers, createCommentVNode, toDisplayString, resolveDynamicComponent, withDirectives, unref, withKeys, vShow, createTextVNode  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "app-container",
  style: {"padding":"20px"}
};
const _hoisted_2 = { class: "head-container" };
const _hoisted_3 = { class: "head-container" };
const _hoisted_4 = { class: "category-cards" };
const _hoisted_5 = ["onClick"];
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "node-title" };
const _hoisted_8 = { class: "operation-toolbar mb8" };
const _hoisted_9 = { class: "import-area" };
const _hoisted_10 = {
  class: "preview-container",
  style: {"height":"85vh"}
};
const _hoisted_11 = ["src"];

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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

useRouter();

const props = typeof __props !== 'undefined' ? __props : {};
computed(() => props.id || route.query.id || route.params.id || '');
const getToken = () => { const m = document.cookie.match(/Admin-Token=([^;]+)/); return m ? decodeURIComponent(m[1]) : ((window.__HC_STORES__ && window.__HC_STORES__.user && window.__HC_STORES__.user.token) || ''); };
const uploadHeaders = computed(() => { const h = { Authorization: 'Bearer ' + getToken(), Accept: 'application/json' }; const appId = sessionStorage.getItem('App-Id'); if (appId) h['X-App-Id'] = appId; return h; });
const rowSelectionTableRef = ref();
const handleTableRowClick = (row, column, event) => {
  if (event && event.target && event.target.closest && event.target.closest('button,a,input,textarea,select,.el-checkbox,.el-switch,.el-button,.el-link,.el-dropdown,.el-select,.el-table__expand-icon,.drag-handle')) {
    return;
  }
  if (rowSelectionTableRef.value) rowSelectionTableRef.value.toggleRowSelection(row);
};
const loading = ref(true);
const showSearch = ref(true);
const showTree = ref(true);
const ids = ref([]);
const selectedRows = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const dataList = ref([]);
const filterText = ref('');

// 表单对话框状态
const formOpen = ref(false);
const formId = ref(null);
const formMode = ref('add');
const formTitle = ref('');

// 导入状态
const importDialogVisible = ref(false);
const importLoading = ref(false);
const uploadRef = ref(null);
const importFile = ref(null);

// 批量操作状态
const showBatchDialog = ref(false);
const batchSubmitting = ref(false);
const batchForm = reactive({ field: 'service_item', scope: 'selected', value: '' });

// 预览状态
const previewOpen = ref(false);
const previewSrc = ref("");
const previewTitle = ref("");

const modelId = ref('373145057315917824');
const tableName = ref('lc_jw_booking');
ref(sessionStorage.getItem('App-Id'));
// 默认无权，权限接口返回后再显示对应按钮
const modelPerm = reactive({
  loaded: false,
  canList: 0,
  canView: 0,
  canAdd: 0,
  canEdit: 0,
  canDelete: 0,
  canImport: 0,
  canExport: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId.value,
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

const importUploadUrl = computed(() => {
  const path = `/lowCode/data/${tableName.value}/import`;
  if (typeof window.__HC_API_URL__ === 'function') return window.__HC_API_URL__(path);
  return ((window.__HC_BASE_API__ || '') || '') + path;
});

const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    booking_no: undefined,
    service_item: undefined,
    time_slot: undefined,
    booking_status: undefined,

    audit_status: undefined,
  }
});
const { queryParams } = toRefs(data);

const service_itemOptions = ref([]);
const time_slotOptions = ref([]);
const booking_statusOptions = ref([]);

onMounted(async () => {
  loadOptions();
  await loadModelPermission();
  getList();
});

const activeTreeNodeKey = ref('');
// 默认全部展开（与原 default-expand-all 一致），仅记录被收起的节点
const collapsedTreeNodeKeys = ref([]);

const treeNodeLabel = (node) => String(node.label || node.name || '');

const treeNodeMatched = (node) => {
  if (!filterText.value) return true;
  if (treeNodeLabel(node).indexOf(filterText.value) !== -1) return true;
  return (node.children || []).some(treeNodeMatched);
};

const collectTreeNodeCards = (nodes, level, out) => {
  (nodes || []).forEach((node) => {
    if (!treeNodeMatched(node)) return;
    const children = Array.isArray(node.children) ? node.children : [];
    const key = node.id === undefined || node.id === null ? '' : String(node.id);
    const expanded = filterText.value ? true : !collapsedTreeNodeKeys.value.includes(key);
    out.push({ key: key, label: treeNodeLabel(node), level: level, hasChildren: children.length > 0, expanded: expanded, data: node });
    if (children.length > 0 && expanded) collectTreeNodeCards(children, level + 1, out);
  });
  return out;
};

const treeCards = computed(() => collectTreeNodeCards(service_itemOptions.value, 0, []));

const toggleTreeNode = (node) => {
  if (!node.hasChildren) return;
  const keys = collapsedTreeNodeKeys.value.slice();
  const idx = keys.indexOf(node.key);
  if (idx >= 0) {
    keys.splice(idx, 1);
  } else {
    keys.push(node.key);
  }
  collapsedTreeNodeKeys.value = keys;
};

const handleNodeClick = (node) => {
  activeTreeNodeKey.value = node.key;
  queryParams.value.service_item = node.data.id;
  handleQuery();
};

const resetTreeNodeSelection = () => {
  activeTreeNodeKey.value = '';
};

const loadOptions = async () => {
  service_itemOptions.value = [{"id":"成绩单打印","label":"成绩单打印","name":"成绩单打印"},{"id":"学籍证明","label":"学籍证明","name":"学籍证明"},{"id":"毕业证明","label":"毕业证明","name":"毕业证明"},{"id":"学历认证","label":"学历认证","name":"学历认证"},{"id":"其他","label":"其他","name":"其他"}];
  time_slotOptions.value = [{"id":"上午","label":"上午","name":"上午"},{"id":"下午","label":"下午","name":"下午"}];
  booking_statusOptions.value = [{"id":"待受理","label":"待受理","name":"待受理"},{"id":"已受理","label":"已受理","name":"已受理"},{"id":"已完成","label":"已完成","name":"已完成"},{"id":"已取消","label":"已取消","name":"已取消"}];
};

const getList = () => {
  loading.value = true;
  request({
    url: `/lowCode/data/${tableName.value}/list`,
    method: 'get',
    params: queryParams.value
  }).then(res => {
    dataList.value = res.rows;
    total.value = res.total;
    loading.value = false;
  });
};

const handleQuery = () => {
  queryParams.value.pageNum = 1;
  getList();
};

const resetQuery = () => {
  queryParams.value.pageNum = 1;
  queryParams.value.pageSize = 10;
  queryParams.value.booking_no = undefined;
  queryParams.value.service_item = undefined;
  queryParams.value.time_slot = undefined;
  queryParams.value.booking_status = undefined;
  queryParams.value.audit_status = undefined;
  advancedParams.booking_no = undefined;
  advancedParams.service_item = undefined;
  advancedParams.time_slot = undefined;
  advancedParams.booking_status = undefined;
  advancedParams.audit_status = undefined;
  resetTreeNodeSelection();
  handleQuery();
};

const showAdvancedQuery = ref(false);
const advancedParams = reactive({
    booking_no: undefined,
    service_item: undefined,
    time_slot: undefined,
    booking_status: undefined,
    audit_status: undefined,
});

const openAdvancedQuery = () => {
  advancedParams.booking_no = queryParams.value.booking_no;
  advancedParams.service_item = queryParams.value.service_item;
  advancedParams.time_slot = queryParams.value.time_slot;
  advancedParams.booking_status = queryParams.value.booking_status;
  advancedParams.audit_status = queryParams.value.audit_status;
  showAdvancedQuery.value = true;
};

const applyAdvancedSearch = () => {
  queryParams.value.booking_no = advancedParams.booking_no || undefined;
  queryParams.value.service_item = advancedParams.service_item || undefined;
  queryParams.value.time_slot = advancedParams.time_slot || undefined;
  queryParams.value.booking_status = advancedParams.booking_status || undefined;
  queryParams.value.audit_status = advancedParams.audit_status || undefined;
};

const handleAdvancedQuery = () => {
  applyAdvancedSearch();
  showAdvancedQuery.value = false;
  queryParams.value.pageNum = 1;
  getList();
};

const handleAdvancedReset = () => {
  advancedParams.booking_no = undefined;
  advancedParams.service_item = undefined;
  advancedParams.time_slot = undefined;
  advancedParams.booking_status = undefined;
  advancedParams.audit_status = undefined;
};

const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
  ids.value = selection.map(item => item.id);
  single.value = selection.length !== 1;
  multiple.value = !selection.length;
};

const openForm = (mode, id, title) => {
  formMode.value = mode;
  formId.value = id;
  formTitle.value = title;
  formOpen.value = true;
};

const handleFormSuccess = () => {
  formOpen.value = false;
  getList();
};

const handleDialogClose = () => {
  getList();
};

const handleSwitchMode = (mode, id) => {
  formMode.value = mode;
  if (id) formId.value = id;
};

const getFormPath = () => {
  const path = `/dynamic/${tableName.value}/form`;
  const appId = sessionStorage.getItem('App-Id');
  if (appId) return `/app/${appId}${path}`;
  return path;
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

const handleAdd = () => {
  if (!modelPerm.loaded || modelPerm.canAdd !== 1) {
    ElMessage.warning('没有新增权限');
    return;
  }
  openForm('add', null, '新增');
};

const handleUpdate = (row) => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    ElMessage.warning('没有修改权限');
    return;
  }
  const id = (ids.value.length === 1 ? ids.value[0] : null);
  if (!id) {
    ElMessage.warning('请选择一条数据');
    return;
  }
  openForm('edit', id, '修改');
};

const handleCopy = (row) => {
  if (!modelPerm.loaded || modelPerm.canAdd !== 1) {
    ElMessage.warning('没有新增权限');
    return;
  }
  const id = (ids.value.length === 1 ? ids.value[0] : null);
  if (!id) {
    ElMessage.warning('请选择一条数据');
    return;
  }
  openForm('copy', id, '复制');
};

const handleView = (row) => {
  if (!modelPerm.loaded || modelPerm.canView !== 1) {
    ElMessage.warning('没有查看详情权限');
    return;
  }
  openForm('view', row?.id, '查看');
};

const handleImport = () => {
  if (!modelPerm.loaded || modelPerm.canImport !== 1) {
    ElMessage.warning('没有导入权限');
    return;
  }
  importFile.value = null;
  uploadRef.value?.clearFiles?.();
  importDialogVisible.value = true;
};

const buildExportUrl = (mode) => {
  const params = new URLSearchParams();
  if (mode === 'selected') {
    params.set('ids', ids.value.join(','));
  }
  Object.entries(queryParams.value).forEach(([key, val]) => {
    if (['pageNum', 'pageSize'].includes(key)) return;
    if (val !== undefined && val !== null && val !== '') {
      params.set(key, val);
    }
  });
  const qs = params.toString();
  const path = `/lowCode/data/${tableName.value}/export${qs ? `?${qs}` : ''}`;
  return typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path;
};

const handleExport = (mode) => {
  if (!modelPerm.loaded || modelPerm.canExport !== 1) {
    ElMessage.warning('没有导出权限');
    return;
  }
  if (mode === 'selected') {
    if (ids.value.length === 0) {
      ElMessage.warning('请先勾选要导出的数据');
      return;
    }
  }
  window.open(buildExportUrl(mode), '_blank');
};

const downloadTemplate = () => {
  const path = `/lowCode/data/${tableName.value}/importTemplate`;
  const url = typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path;
  window.open(url, '_blank');
};

const handleImportFileChange = (file) => {
  importFile.value = file.raw;
};

const handleImportSubmit = async () => {
  if (!importFile.value) {
    ElMessage.warning('请选择文件');
    return;
  }
  importLoading.value = true;
  try {
    const formData = new FormData();
    formData.append('file', importFile.value);
    const res = await request({
      url: `/lowCode/data/${tableName.value}/import`,
      method: 'post',
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    if (res.code === 200) {
      ElMessage.success('导入成功');
      importDialogVisible.value = false;
      getList();
    } else {
      ElMessage.error(res.msg || '导入失败');
    }
  } catch (e) {
    ElMessage.error('导入失败');
  } finally {
    importLoading.value = false;
  }
};

const handleBatchSubmit = async () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    ElMessage.warning('没有修改权限');
    return;
  }
  if (!batchForm.field || batchForm.value === '' || batchForm.value === undefined) {
    ElMessage.warning('请选择字段和值');
    return;
  }
  let targetIds = [];
  if (batchForm.scope === 'selected') {
    targetIds = [...ids.value];
    if (targetIds.length === 0) {
      ElMessage.warning('请选择数据');
      return;
    }
  } else {
    targetIds = dataList.value.map(item => item.id);
    if (targetIds.length === 0) {
      ElMessage.warning('当前列表无数据');
      return;
    }
  }
  batchSubmitting.value = true;
  try {
    const payload = targetIds.map(id => ({ id, [batchForm.field]: batchForm.value }));
    const res = await request({
      url: `/lowCode/data/${tableName.value}/batch`,
      method: 'put',
      data: payload
    });
    if (res.code === 200) {
      ElMessage.success('批量更新成功');
      showBatchDialog.value = false;
      getList();
    } else {
      ElMessage.error(res.msg || '批量更新失败');
    }
  } finally {
    batchSubmitting.value = false;
  }
};

const showBatchFlowResult = (res, actionLabel) => {
  if (res.code !== 200) {
    ElMessage.error(res.msg || `${actionLabel}失败`);
    return;
  }
  const result = res.data || {};
  const successCount = result.successCount || 0;
  const failCount = result.failCount || 0;
  if (failCount > 0) {
    ElMessage.warning(`${actionLabel}完成：成功 ${successCount} 条，失败 ${failCount} 条`);
  } else {
    ElMessage.success(`${actionLabel}成功，共 ${successCount} 条`);
  }
  getList();
};

const handleBatchSubmitReview = () => {
  const rows = selectedRows.value.filter(row => row.audit_status == '0' || !row.audit_status);
  if (rows.length === 0) {
    ElMessage.warning('请勾选待提交状态的数据');
    return;
  }
  ElMessageBox.confirm(`确认批量提交 ${rows.length} 条数据审核吗？`, '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' }).then(() => {
    return request({
      url: '/api/lc/flow/batchSubmit',
      method: 'post',
      data: { modelId: modelId.value, recordIds: rows.map(row => row.id) }
    });
  }).then((res) => {
    showBatchFlowResult(res, '批量提审');
  }).catch(() => {});
};

const handleBatchAudit = async () => {
  const rows = selectedRows.value.filter(row => row.audit_status == '1');
  if (rows.length === 0) {
    ElMessage.warning('请勾选审核中状态的数据');
    return;
  }
  try {
    const todoRes = await request({
      url: '/flow/execute/toDoPage',
      method: 'get',
      params: { pageNum: 1, pageSize: 999 }
    });
    const todoList = todoRes.rows || [];
    const businessIdSet = new Set(rows.map(row => `${modelId.value}:${row.id}`));
    const taskMap = new Map();
    todoList.forEach(task => {
      if (task.businessId && businessIdSet.has(task.businessId)) {
        taskMap.set(task.businessId, task.id);
      }
    });
    const paramsList = [];
    const missingIds = [];
    rows.forEach(row => {
      const businessId = `${modelId.value}:${row.id}`;
      const taskId = taskMap.get(businessId);
      if (taskId) {
        paramsList.push({
          modelId: modelId.value,
          recordId: row.id,
          taskId,
          message: '同意',
          data: {}
        });
      } else {
        missingIds.push(row.id);
      }
    });
    if (paramsList.length === 0) {
      ElMessage.warning('未找到可办理的待办任务，请确认当前用户有审批权限');
      return;
    }
    const confirmMsg = missingIds.length > 0
      ? `共选中 ${rows.length} 条，可办理 ${paramsList.length} 条（${missingIds.length} 条无待办任务将跳过），确认批量审核通过吗？`
      : `确认批量审核通过 ${paramsList.length} 条数据吗？`;
    ElMessageBox.confirm(confirmMsg, '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' }).then(() => {
      return request({
        url: '/api/lc/flow/batchApprove',
        method: 'post',
        data: paramsList
      });
    }).then((res) => {
      showBatchFlowResult(res, '批量审核');
    }).catch(() => {});
  } catch (e) {
    ElMessage.error('获取待办任务失败，无法批量审核');
  }
};

const moreActionHandlers = {
  copy: () => handleCopy(),
  batchOperate: () => {
    showBatchDialog.value = true;
  },
  batchSubmitReview: () => handleBatchSubmitReview(),
  batchAudit: () => handleBatchAudit()
};

const handleMoreAction = (command) => {
  const handler = moreActionHandlers[command];
  if (handler) handler();
};

const handleDelete = (row) => {
  if (!modelPerm.loaded || modelPerm.canDelete !== 1) {
    ElMessage.warning('没有删除权限');
    return;
  }
  const delIds = row?.id || ids.value.join(',');
  ElMessageBox.confirm('是否确认删除选中的数据项？', '提示', { confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning' }).then(() => {
    return request({ url: `/lowCode/data/${tableName.value}/${delIds}`, method: 'delete' });
  }).then(() => {
    getList();
    ElMessage.success('删除成功');
  }).catch(() => {});
};

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_ArrowRight = resolveComponent("ArrowRight");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_button = resolveComponent("el-button");
  const _component_ArrowDown = resolveComponent("ArrowDown");
  const _component_el_dropdown_item = resolveComponent("el-dropdown-item");
  const _component_el_dropdown_menu = resolveComponent("el-dropdown-menu");
  const _component_el_dropdown = resolveComponent("el-dropdown");
  const _component_right_toolbar = resolveComponent("right-toolbar");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_table = resolveComponent("el-table");
  const _component_pagination = resolveComponent("pagination");
  const _component_el_row = resolveComponent("el-row");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_UploadFilled = resolveComponent("UploadFilled");
  const _component_el_upload = resolveComponent("el-upload");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_el_row, { gutter: 20 }, {
      default: withCtx(() => [
        (showTree.value)
          ? (openBlock(), createBlock(_component_el_col, {
              key: 0,
              span: showTree.value ? 4 : 0,
              xs: 24,
              class: "tree-column"
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_2, [
                  createVNode(_component_el_input, {
                    modelValue: filterText.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filterText).value = $event)),
                    placeholder: "搜索内容",
                    clearable: "",
                    "prefix-icon": "Search",
                    style: {"margin-bottom":"16px"}
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_3, [
                  createElementVNode("div", _hoisted_4, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(treeCards.value, (node) => {
                      return (openBlock(), createElementBlock("div", {
                        key: node.key,
                        class: normalizeClass(["tree-node-card", { 'has-children': node.hasChildren, active: node.key === activeTreeNodeKey.value }]),
                        style: normalizeStyle({ paddingLeft: 12 + node.level * 14 + 'px' }),
                        onClick: $event => (handleNodeClick(node))
                      }, [
                        createElementVNode("span", {
                          class: normalizeClass(["node-arrow", { expanded: node.expanded, hidden: !node.hasChildren }]),
                          onClick: withModifiers($event => (toggleTreeNode(node)), ["stop"])
                        }, [
                          (node.hasChildren)
                            ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                                default: withCtx(() => [
                                  createVNode(_component_ArrowRight)
                                ]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ], 10, _hoisted_6),
                        createElementVNode("span", _hoisted_7, toDisplayString(node.label), 1)
                      ], 14, _hoisted_5))
                    }), 128)),
                    (treeCards.value.length === 0)
                      ? (openBlock(), createBlock(_component_el_empty, {
                          key: 0,
                          description: "暂无分类",
                          "image-size": 60
                        }))
                      : createCommentVNode("", true)
                  ])
                ])
              ]),
              _: 1
            }, 8, ["span"]))
          : createCommentVNode("", true),
        createVNode(_component_el_col, {
          span: showTree.value ? 20 : 24,
          xs: 24,
          style: {"position":"relative"}
        }, {
          default: withCtx(() => [
            createElementVNode("div", {
              class: "toggle-tree",
              onClick: _cache[1] || (_cache[1] = $event => (showTree.value = !showTree.value)),
              style: normalizeStyle({ left: showTree.value ? '-7px' : '0' })
            }, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(showTree.value ? 'ArrowLeft' : 'ArrowRight')))
                ]),
                _: 1
              })
            ], 4),
            withDirectives(createVNode(_component_el_form, {
              model: unref(queryParams),
              ref: "queryRef",
              inline: true,
              class: "query-form"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, { prop: "booking_no" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: unref(queryParams).booking_no,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((unref(queryParams).booking_no) = $event)),
                      placeholder: "请输入预约单号",
                      clearable: "",
                      onKeyup: withKeys(handleQuery, ["enter"])
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { prop: "service_item" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: unref(queryParams).service_item,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((unref(queryParams).service_item) = $event)),
                      placeholder: "请选择服务事项",
                      clearable: "",
                      style: {"width":"200px"}
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "全部",
                          value: ""
                        }),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(service_itemOptions.value, (opt) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: opt.id,
                            label: opt.name,
                            value: opt.id
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { prop: "time_slot" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: unref(queryParams).time_slot,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((unref(queryParams).time_slot) = $event)),
                      placeholder: "请选择时间段",
                      clearable: "",
                      style: {"width":"200px"}
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "全部",
                          value: ""
                        }),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(time_slotOptions.value, (opt) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: opt.id,
                            label: opt.name,
                            value: opt.id
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { prop: "booking_status" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: unref(queryParams).booking_status,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((unref(queryParams).booking_status) = $event)),
                      placeholder: "请选择预约状态",
                      clearable: "",
                      style: {"width":"200px"}
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "全部",
                          value: ""
                        }),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(booking_statusOptions.value, (opt) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: opt.id,
                            label: opt.name,
                            value: opt.id
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"]), [
              [vShow, showSearch.value]
            ]),
            createElementVNode("div", _hoisted_8, [
              createVNode(_component_el_button, {
                type: "primary",
                icon: "Search",
                onClick: handleQuery
              }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("查询", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_button, {
                icon: "Refresh",
                onClick: resetQuery
              }, {
                default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                  createTextVNode("重置", -1)
                ]))]),
                _: 1
              }),
              createVNode(_component_el_button, {
                icon: "Operation",
                onClick: openAdvancedQuery
              }, {
                default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                  createTextVNode("高级查询", -1)
                ]))]),
                _: 1
              }),
              (modelPerm.canAdd === 1)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 0,
                    type: "primary",
                    plain: "",
                    icon: "Plus",
                    onClick: handleAdd
                  }, {
                    default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                      createTextVNode("添加", -1)
                    ]))]),
                    _: 1
                  }))
                : createCommentVNode("", true),
              (modelPerm.canEdit === 1)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 1,
                    type: "success",
                    plain: "",
                    icon: "Edit",
                    disabled: single.value,
                    onClick: _cache[6] || (_cache[6] = $event => (handleUpdate()))
                  }, {
                    default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                      createTextVNode("修改", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]))
                : createCommentVNode("", true),
              (modelPerm.canDelete === 1)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 2,
                    type: "danger",
                    plain: "",
                    icon: "Delete",
                    disabled: multiple.value,
                    onClick: handleDelete
                  }, {
                    default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                      createTextVNode("删除", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]))
                : createCommentVNode("", true),
              (modelPerm.canImport === 1)
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 3,
                    type: "info",
                    plain: "",
                    icon: "Upload",
                    onClick: handleImport
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("导入", -1)
                    ]))]),
                    _: 1
                  }))
                : createCommentVNode("", true),
              (modelPerm.canExport === 1)
                ? (openBlock(), createBlock(_component_el_dropdown, {
                    key: 4,
                    onCommand: handleExport
                  }, {
                    dropdown: withCtx(() => [
                      createVNode(_component_el_dropdown_menu, null, {
                        default: withCtx(() => [
                          createVNode(_component_el_dropdown_item, {
                            command: "selected",
                            disabled: multiple.value
                          }, {
                            default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                              createTextVNode("导出所选", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled"]),
                          createVNode(_component_el_dropdown_item, { command: "all" }, {
                            default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                              createTextVNode("导出全部", -1)
                            ]))]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    default: withCtx(() => [
                      createVNode(_component_el_button, {
                        type: "warning",
                        plain: "",
                        icon: "Download"
                      }, {
                        default: withCtx(() => [
                          _cache[34] || (_cache[34] = createTextVNode(" 导出", -1)),
                          createVNode(_component_el_icon, { class: "el-icon--right" }, {
                            default: withCtx(() => [
                              createVNode(_component_ArrowDown)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }))
                : createCommentVNode("", true),
              (modelPerm.canAdd === 1 || modelPerm.canEdit === 1)
                ? (openBlock(), createBlock(_component_el_dropdown, {
                    key: 5,
                    trigger: "click",
                    onCommand: handleMoreAction
                  }, {
                    dropdown: withCtx(() => [
                      createVNode(_component_el_dropdown_menu, null, {
                        default: withCtx(() => [
                          (modelPerm.canAdd === 1)
                            ? (openBlock(), createBlock(_component_el_dropdown_item, {
                                key: 0,
                                command: "copy",
                                disabled: single.value
                              }, {
                                default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                                  createTextVNode("复制", -1)
                                ]))]),
                                _: 1
                              }, 8, ["disabled"]))
                            : createCommentVNode("", true),
                          (modelPerm.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_dropdown_item, {
                                key: 1,
                                command: "batchSubmitReview",
                                disabled: multiple.value
                              }, {
                                default: withCtx(() => [...(_cache[39] || (_cache[39] = [
                                  createTextVNode("批量提审", -1)
                                ]))]),
                                _: 1
                              }, 8, ["disabled"]))
                            : createCommentVNode("", true),
                          (modelPerm.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_dropdown_item, {
                                key: 2,
                                command: "batchAudit",
                                disabled: multiple.value
                              }, {
                                default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                                  createTextVNode("批量审核", -1)
                                ]))]),
                                _: 1
                              }, 8, ["disabled"]))
                            : createCommentVNode("", true),
                          (modelPerm.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_dropdown_item, {
                                key: 3,
                                command: "batchOperate"
                              }, {
                                default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                                  createTextVNode("批量操作", -1)
                                ]))]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      })
                    ]),
                    default: withCtx(() => [
                      createVNode(_component_el_button, {
                        type: "primary",
                        plain: "",
                        icon: "MoreFilled"
                      }, {
                        default: withCtx(() => [
                          _cache[37] || (_cache[37] = createTextVNode(" 更多操作", -1)),
                          createVNode(_component_el_icon, { class: "el-icon--right" }, {
                            default: withCtx(() => [
                              createVNode(_component_ArrowDown)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }))
                : createCommentVNode("", true),
              createVNode(_component_right_toolbar, {
                showSearch: showSearch.value,
                "onUpdate:showSearch": _cache[7] || (_cache[7] = $event => ((showSearch).value = $event)),
                onQueryTable: getList
              }, null, 8, ["showSearch"])
            ]),
            withDirectives((openBlock(), createBlock(_component_el_table, {
              ref_key: "rowSelectionTableRef",
              ref: rowSelectionTableRef,
              data: dataList.value,
              width: "100%",
              style: {"width":"100%"},
              onSelectionChange: handleSelectionChange,
              onRowClick: handleTableRowClick
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  type: "selection",
                  width: "55",
                  align: "center"
                }),
                createVNode(_component_el_table_column, {
                  type: "index",
                  label: "序号",
                  width: "70",
                  align: "center"
                }),
                createVNode(_component_el_table_column, {
                  label: "预约单号",
                  align: "left",
                  "class-name": "list-title-col",
                  prop: "booking_no"
                }, {
                  default: withCtx((scope) => [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      onClick: $event => (handleView(scope.row))
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(scope.row.booking_no), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "预约人",
                  align: "center",
                  prop: "applicant",
                  width: "160",
                  "show-overflow-tooltip": true
                }),
                createVNode(_component_el_table_column, {
                  label: "学号/工号",
                  align: "center",
                  prop: "user_no",
                  width: "160",
                  "show-overflow-tooltip": true
                }),
                createVNode(_component_el_table_column, {
                  label: "服务事项",
                  align: "center",
                  width: "160"
                }, {
                  default: withCtx((scope) => [
                    createElementVNode("span", null, toDisplayString(getLabel(service_itemOptions.value, scope.row.service_item)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "预约日期",
                  align: "center",
                  prop: "booking_date",
                  width: "160",
                  "show-overflow-tooltip": true
                }),
                createVNode(_component_el_table_column, {
                  label: "时间段",
                  align: "center",
                  width: "160"
                }, {
                  default: withCtx((scope) => [
                    createElementVNode("span", null, toDisplayString(getLabel(time_slotOptions.value, scope.row.time_slot)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "审核状态",
                  align: "center",
                  prop: "audit_status",
                  width: "120"
                }, {
                  default: withCtx((scope) => [
                    (scope.row.audit_status == '0' || !scope.row.audit_status)
                      ? (openBlock(), createBlock(_component_el_tag, {
                          key: 0,
                          type: "info"
                        }, {
                          default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                            createTextVNode("待提交", -1)
                          ]))]),
                          _: 1
                        }))
                      : (scope.row.audit_status == '1')
                        ? (openBlock(), createBlock(_component_el_tag, {
                            key: 1,
                            type: "warning"
                          }, {
                            default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                              createTextVNode("审核中", -1)
                            ]))]),
                            _: 1
                          }))
                        : (scope.row.audit_status == '2')
                          ? (openBlock(), createBlock(_component_el_tag, {
                              key: 2,
                              type: "success"
                            }, {
                              default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                createTextVNode("已通过", -1)
                              ]))]),
                              _: 1
                            }))
                          : (scope.row.audit_status == '3')
                            ? (openBlock(), createBlock(_component_el_tag, {
                                key: 3,
                                type: "danger"
                              }, {
                                default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                                  createTextVNode("已驳回", -1)
                                ]))]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [_directive_loading, loading.value]
            ]),
            withDirectives(createVNode(_component_pagination, {
              total: total.value,
              page: unref(queryParams).pageNum,
              "onUpdate:page": _cache[8] || (_cache[8] = $event => ((unref(queryParams).pageNum) = $event)),
              limit: unref(queryParams).pageSize,
              "onUpdate:limit": _cache[9] || (_cache[9] = $event => ((unref(queryParams).pageSize) = $event)),
              onPagination: getList
            }, null, 8, ["total", "page", "limit"]), [
              [vShow, total.value>0]
            ])
          ]),
          _: 1
        }, 8, ["span"])
      ]),
      _: 1
    }),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: importDialogVisible.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((importDialogVisible).value = $event)),
      title: "数据导入",
      width: "500px",
      "append-to-body": "",
      "destroy-on-close": "",
      onClose: handleDialogClose
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[11] || (_cache[11] = $event => (importDialogVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[49] || (_cache[49] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: handleImportSubmit,
          loading: importLoading.value
        }, {
          default: withCtx(() => [...(_cache[50] || (_cache[50] = [
            createTextVNode("确认导入", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_9, [
          createVNode(_component_el_button, {
            icon: "Download",
            onClick: downloadTemplate,
            style: {"margin-bottom":"15px"}
          }, {
            default: withCtx(() => [...(_cache[46] || (_cache[46] = [
              createTextVNode("下载模板", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_upload, {
            ref_key: "uploadRef",
            ref: uploadRef,
            action: importUploadUrl.value,
            "auto-upload": false,
            "on-change": handleImportFileChange,
            limit: 1,
            accept: ".xlsx,.xls,.csv",
            drag: "",
            headers: uploadHeaders.value
          }, {
            tip: withCtx(() => [...(_cache[47] || (_cache[47] = [
              createElementVNode("div", { class: "el-upload__tip text-center" }, "支持 .xlsx .xls .csv 格式", -1)
            ]))]),
            default: withCtx(() => [
              createVNode(_component_el_icon, { class: "el-icon--upload" }, {
                default: withCtx(() => [
                  createVNode(_component_UploadFilled)
                ]),
                _: 1
              }),
              _cache[48] || (_cache[48] = createElementVNode("div", { class: "el-upload__text" }, [
                createTextVNode("拖拽文件到此处，或"),
                createElementVNode("em", null, "点击上传")
              ], -1))
            ]),
            _: 1
          }, 8, ["action", "headers"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: showBatchDialog.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((showBatchDialog).value = $event)),
      title: "批量操作",
      width: "500px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[18] || (_cache[18] = $event => (showBatchDialog.value = false))
        }, {
          default: withCtx(() => [...(_cache[53] || (_cache[53] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: handleBatchSubmit,
          loading: batchSubmitting.value
        }, {
          default: withCtx(() => [...(_cache[54] || (_cache[54] = [
            createTextVNode("确认更新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: batchForm,
          "label-width": "110px"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "选择字段" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: batchForm.field,
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((batchForm.field) = $event)),
                  placeholder: "请选择要批量修改的字段",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "服务事项",
                      value: "service_item"
                    }),
                    createVNode(_component_el_option, {
                      label: "时间段",
                      value: "time_slot"
                    }),
                    createVNode(_component_el_option, {
                      label: "预约状态",
                      value: "booking_status"
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "数据范围" }, {
              default: withCtx(() => [
                createVNode(_component_el_radio_group, {
                  modelValue: batchForm.scope,
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((batchForm.scope) = $event))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio, { value: "selected" }, {
                      default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                        createTextVNode("所选数据", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_radio, { value: "all" }, {
                      default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                        createTextVNode("全部数据", -1)
                      ]))]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            (batchForm.field)
              ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 0,
                  label: "设置值"
                }, {
                  default: withCtx(() => [
                    (batchForm.field === 'service_item')
                      ? (openBlock(), createBlock(_component_el_select, {
                          key: 0,
                          modelValue: batchForm.value,
                          "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((batchForm.value) = $event)),
                          placeholder: "请选择",
                          style: {"width":"100%"}
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(service_itemOptions.value, (opt) => {
                              return (openBlock(), createBlock(_component_el_option, {
                                key: opt.id,
                                label: opt.name,
                                value: opt.id
                              }, null, 8, ["label", "value"]))
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"]))
                      : createCommentVNode("", true),
                    (batchForm.field === 'time_slot')
                      ? (openBlock(), createBlock(_component_el_select, {
                          key: 1,
                          modelValue: batchForm.value,
                          "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((batchForm.value) = $event)),
                          placeholder: "请选择",
                          style: {"width":"100%"}
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(time_slotOptions.value, (opt) => {
                              return (openBlock(), createBlock(_component_el_option, {
                                key: opt.id,
                                label: opt.name,
                                value: opt.id
                              }, null, 8, ["label", "value"]))
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"]))
                      : createCommentVNode("", true),
                    (batchForm.field === 'booking_status')
                      ? (openBlock(), createBlock(_component_el_select, {
                          key: 2,
                          modelValue: batchForm.value,
                          "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((batchForm.value) = $event)),
                          placeholder: "请选择",
                          style: {"width":"100%"}
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(booking_statusOptions.value, (opt) => {
                              return (openBlock(), createBlock(_component_el_option, {
                                key: opt.id,
                                label: opt.name,
                                value: opt.id
                              }, null, 8, ["label", "value"]))
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"]))
                      : createCommentVNode("", true)
                  ]),
                  _: 1
                }))
              : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["model"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: showAdvancedQuery.value,
      "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((showAdvancedQuery).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, { onClick: handleAdvancedReset }, {
          default: withCtx(() => [...(_cache[55] || (_cache[55] = [
            createTextVNode("重置", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: handleAdvancedQuery
        }, {
          default: withCtx(() => [...(_cache[56] || (_cache[56] = [
            createTextVNode("查询", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: advancedParams,
          "label-width": "100px"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "预约单号",
              prop: "booking_no"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: advancedParams.booking_no,
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((advancedParams.booking_no) = $event)),
                  placeholder: "请输入预约单号",
                  clearable: "",
                  onKeyup: withKeys(handleQuery, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "服务事项",
              prop: "service_item"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: advancedParams.service_item,
                  "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((advancedParams.service_item) = $event)),
                  placeholder: "请选择服务事项",
                  clearable: "",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    }),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(service_itemOptions.value, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.name,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "时间段",
              prop: "time_slot"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: advancedParams.time_slot,
                  "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((advancedParams.time_slot) = $event)),
                  placeholder: "请选择时间段",
                  clearable: "",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    }),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(time_slotOptions.value, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.name,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "预约状态",
              prop: "booking_status"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: advancedParams.booking_status,
                  "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((advancedParams.booking_status) = $event)),
                  placeholder: "请选择预约状态",
                  clearable: "",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    }),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(booking_statusOptions.value, (opt) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: opt.id,
                        label: opt.name,
                        value: opt.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "审核状态",
              prop: "audit_status"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: advancedParams.audit_status,
                  "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((advancedParams.audit_status) = $event)),
                  placeholder: "请选择审核状态",
                  clearable: "",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    }),
                    createVNode(_component_el_option, {
                      label: "待提交",
                      value: "0"
                    }),
                    createVNode(_component_el_option, {
                      label: "审核中",
                      value: "1"
                    }),
                    createVNode(_component_el_option, {
                      label: "已通过",
                      value: "2"
                    }),
                    createVNode(_component_el_option, {
                      label: "已驳回",
                      value: "3"
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: previewOpen.value,
      "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((previewOpen).value = $event)),
      title: previewTitle.value,
      width: "90%",
      top: "2vh",
      class: "preview-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_10, [
          (previewSrc.value)
            ? (openBlock(), createElementBlock("iframe", {
                key: 0,
                src: previewSrc.value,
                frameborder: "0",
                width: "100%",
                height: "100%"
              }, null, 8, _hoisted_11))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-52e02e2f"]]);

export { Page, Page as default };
