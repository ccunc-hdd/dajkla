const { computed, ref, reactive, onMounted, watch, resolveComponent, openBlock, createElementBlock, createVNode, createSlots, withCtx, toDisplayString, createBlock, Fragment, renderList, createTextVNode, createCommentVNode, createElementVNode  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-form-wrapper" };
const _hoisted_2 = { class: "card-header" };
const _hoisted_3 = { class: "header-ops" };
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { key: 0 };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { key: 0 };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { key: 0 };
const _hoisted_16 = { key: 0 };
const _hoisted_17 = { key: 0 };
const _hoisted_18 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_19 = {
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
const modelId = ref('373144800377049088');
const tableName = ref('lc_jw_student');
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


// === 选项卡状态 ===
const activeTabName = ref("detail");

const genderOptions = ref([]);
const collegeOptions = ref([]);
const gradeOptions = ref([]);
const school_lengthOptions = ref([]);
const student_statusOptions = ref([]);

const form = reactive({
  student_no: undefined,
  student_name: undefined,
  gender: undefined,
  id_card: undefined,
  college: undefined,
  major: undefined,
  class_name: undefined,
  grade: undefined,
  school_length: undefined,
  enroll_date: undefined,
  student_status: undefined,
  phone: undefined,
  email: undefined,
  address: undefined,
  student_photo: undefined,
  remark: undefined,
  changes: undefined,
});

const rules = reactive({
  student_no: [{ required: true, message: '请输入学号', trigger: 'blur' }],
  student_name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请输入性别', trigger: 'blur' }],
  id_card: [{ required: true, message: '请输入身份证号', trigger: 'blur' }],
  college: [{ required: true, message: '请输入所属学院', trigger: 'blur' }],
  major: [{ required: true, message: '请输入专业', trigger: 'blur' }],
  class_name: [{ required: true, message: '请输入班级', trigger: 'blur' }],
  grade: [{ required: true, message: '请输入年级', trigger: 'blur' }],
  school_length: [{ required: true, message: '请输入学制', trigger: 'blur' }],
  enroll_date: [{ required: true, message: '请输入入学日期', trigger: 'blur' }],
  student_status: [{ required: true, message: '请输入学生状态', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});


const loadOptions = async () => {
  genderOptions.value = [{"id":"男","label":"男","name":"男"},{"id":"女","label":"女","name":"女"}];
  collegeOptions.value = [{"id":"计算机学院","label":"计算机学院","name":"计算机学院"},{"id":"经济管理学院","label":"经济管理学院","name":"经济管理学院"},{"id":"外国语学院","label":"外国语学院","name":"外国语学院"},{"id":"机械工程学院","label":"机械工程学院","name":"机械工程学院"},{"id":"数学与统计学院","label":"数学与统计学院","name":"数学与统计学院"},{"id":"马克思主义学院","label":"马克思主义学院","name":"马克思主义学院"}];
  gradeOptions.value = [{"id":"2023级","label":"2023级","name":"2023级"},{"id":"2024级","label":"2024级","name":"2024级"},{"id":"2025级","label":"2025级","name":"2025级"},{"id":"2026级","label":"2026级","name":"2026级"}];
  school_lengthOptions.value = [{"id":"四年","label":"四年","name":"四年"},{"id":"三年","label":"三年","name":"三年"},{"id":"二年","label":"二年","name":"二年"}];
  student_statusOptions.value = [{"id":"在读","label":"在读","name":"在读"},{"id":"休学","label":"休学","name":"休学"},{"id":"退学","label":"退学","name":"退学"},{"id":"毕业","label":"毕业","name":"毕业"},{"id":"保留学籍","label":"保留学籍","name":"保留学籍"}];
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
      if (row.student_photo && typeof row.student_photo === 'string') {
        try { row.student_photo = safeJsonParse(row.student_photo); } catch (e) { row.student_photo = []; }
      } else if (!row.student_photo) {
        row.student_photo = [];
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
  }
});

watch(() => [currentId.value, currentMode.value], async ([newId, newMode]) => {
  if (newId && !['add', 'relate'].includes(newMode)) {
    await loadDetail();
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
        if (Array.isArray(postData.student_photo)) {
          postData.student_photo = JSON.stringify(postData.student_photo);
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

const getUploadAction = (tName) => {
  return `/lowCode/file/upload/${tName}`;
};

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_image_upload = resolveComponent("image-upload");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_card = resolveComponent("el-card");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_el_card, { shadow: "hover" }, createSlots({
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
            createVNode(_component_el_tabs, {
              modelValue: activeTabName.value,
              "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((activeTabName).value = $event)),
              "tab-position": "top"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: "内容详情",
                  name: "detail"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, { gutter: 0 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "学号",
                              prop: "student_no"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(form.student_no), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.student_no,
                                      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.student_no) = $event)),
                                      placeholder: "请输入学号"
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
                              label: "姓名",
                              prop: "student_name"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(form.student_name), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.student_name,
                                      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.student_name) = $event)),
                                      placeholder: "请输入姓名"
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
                              label: "性别",
                              prop: "gender"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(getLabel(genderOptions.value, form.gender)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.gender,
                                      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.gender) = $event)),
                                      placeholder: "请选择性别",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(genderOptions.value, (item) => {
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
                              label: "身份证号",
                              prop: "id_card"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(form.id_card), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.id_card,
                                      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.id_card) = $event)),
                                      placeholder: "请输入身份证号"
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
                              label: "所属学院",
                              prop: "college"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(getLabel(collegeOptions.value, form.college)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.college,
                                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.college) = $event)),
                                      placeholder: "请选择所属学院",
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
                              label: "专业",
                              prop: "major"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(form.major), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.major,
                                      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.major) = $event)),
                                      placeholder: "请输入专业"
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
                              label: "班级",
                              prop: "class_name"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(form.class_name), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.class_name,
                                      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.class_name) = $event)),
                                      placeholder: "请输入班级"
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
                              label: "年级",
                              prop: "grade"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(getLabel(gradeOptions.value, form.grade)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.grade,
                                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.grade) = $event)),
                                      placeholder: "请选择年级",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(gradeOptions.value, (item) => {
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
                              label: "学制",
                              prop: "school_length"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(getLabel(school_lengthOptions.value, form.school_length)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.school_length,
                                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.school_length) = $event)),
                                      placeholder: "请选择学制",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(school_lengthOptions.value, (item) => {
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
                              label: "入学日期",
                              prop: "enroll_date"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(form.enroll_date), 1))
                                  : (openBlock(), createBlock(_component_el_date_picker, {
                                      key: 1,
                                      modelValue: form.enroll_date,
                                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.enroll_date) = $event)),
                                      type: "date",
                                      "value-format": "YYYY-MM-DD",
                                      placeholder: "选择日期",
                                      style: {"width":"100%"}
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
                              label: "学生状态",
                              prop: "student_status"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(getLabel(student_statusOptions.value, form.student_status)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: form.student_status,
                                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.student_status) = $event)),
                                      placeholder: "请选择学生状态",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(student_statusOptions.value, (item) => {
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
                              label: "联系电话",
                              prop: "phone"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(form.phone), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.phone,
                                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.phone) = $event)),
                                      placeholder: "请输入联系电话"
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
                              label: "电子邮箱",
                              prop: "email"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_16, toDisplayString(form.email), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.email,
                                      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.email) = $event)),
                                      placeholder: "请输入电子邮箱"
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
                              label: "家庭住址",
                              prop: "address"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(form.address), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: form.address,
                                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((form.address) = $event)),
                                      placeholder: "请输入家庭住址"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "学生照片",
                              prop: "student_photo"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_image_upload, {
                                  modelValue: form.student_photo,
                                  "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((form.student_photo) = $event)),
                                  action: getUploadAction('lc_jw_student'),
                                  disabled: isReadOnly.value
                                }, null, 8, ["modelValue", "action", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "备注",
                              prop: "remark"
                            }, {
                              default: withCtx(() => [
                                (isReadOnly.value)
                                  ? (openBlock(), createElementBlock("div", _hoisted_18, toDisplayString(form.remark), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: form.remark,
                                      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.remark) = $event)),
                                      rows: 3,
                                      placeholder: "请输入备注"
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
                }),
                createVNode(_component_el_tab_pane, {
                  label: "学籍异动",
                  name: "changes"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, { gutter: 0 }, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "学籍异动",
                              prop: "changes"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: form.changes,
                                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.changes) = $event)),
                                  "table-name": "lc_jw_student",
                                  "column-name": "changes",
                                  "dialog-type": "insert",
                                  "show-type": "table",
                                  placeholder: "请选择学籍异动",
                                  disabled: isReadOnly.value
                                }, null, 8, ["modelValue", "disabled"])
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
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }, 8, ["model", "rules", "disabled"]),
        (canSubmit.value)
          ? (openBlock(), createElementBlock("div", _hoisted_19, [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: onSubmit,
                loading: submitLoading.value
              }, {
                default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                  createTextVNode("提交", -1)
                ]))]),
                _: 1
              }, 8, ["loading"]),
              createVNode(_component_el_button, { onClick: onReset }, {
                default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                  createTextVNode("重置", -1)
                ]))]),
                _: 1
              })
            ]))
          : createCommentVNode("", true)
      ]),
      _: 2
    }, [
      (modelPerm.canEdit === 1 && currentMode.value === 'view' && !['1', '2', 1, 2].includes(form?.audit_status))
        ? {
            name: "header",
            fn: withCtx(() => [
              createElementVNode("div", _hoisted_2, [
                createElementVNode("div", _hoisted_3, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    onClick: handleEdit
                  }, {
                    default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                      createTextVNode("编辑", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ])
            ]),
            key: "0"
          }
        : undefined
    ]), 1024)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-adc82d5e"]]);

export { Page, Page as default };
