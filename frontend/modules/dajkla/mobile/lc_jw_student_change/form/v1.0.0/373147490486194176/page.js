const { computed, ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode, createElementVNode, Fragment, renderList, toDisplayString  } = window.__HC_VUE__ || {};
const { useRouter, useRoute  } = window.__HC_VUE_ROUTER__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "mobile-form-container form-double-bg" };
const _hoisted_2 = { style: {"width":"100%"} };
const _hoisted_3 = {
  key: 0,
  class: "mobile-file-list"
};
const _hoisted_4 = { class: "file-name" };
const _hoisted_5 = {
  key: 0,
  style: {"margin":"16px"}
};
const modelId = '373144800813256704';
const tableName = 'lc_jw_student_change';

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined }
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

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


const props = __props;

const router = useRouter();
const route = useRoute();
const emit = __emit;

const currentMode = computed(() => props.mode || route.query?.mode || 'add');
const currentId = computed(() => props.id || route.query?.id);
const isReadOnly = computed(() => ['view', 'audit'].includes(currentMode.value));
const modeText = computed(() => {
  const map = { add: '新增', edit: '修改', view: '详情', audit: '审核' };
  return map[currentMode.value] || '表单';
});

useMetadataStore();
const submitLoading = ref(false);
sessionStorage.getItem('App-Id');
// 默认无权，权限加载完成后再显示提交按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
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
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isReadOnly.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});
const refreshing = ref(false);
const showPreview = ref(false);
const previewImages = ref([]);
const errorVisible = ref(false);
const errorMsg = ref('');

const collegeOptions = ref([]);
const showcollegePicker = ref(false);
const change_typeOptions = ref([]);
const showchange_typePicker = ref(false);
const showapply_datePicker = ref(false);

const form = reactive({
  change_no: undefined,
  student_no: undefined,
  student_name: undefined,
  college: undefined,
  change_type: undefined,
  apply_date: undefined,
  old_major: undefined,
  new_major: undefined,
  change_reason: undefined,
  evidence: [],
  audit_opinion: undefined,
});

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    loadDetail();
  }
});

const loadOptions = async () => {
  const promises = [];
  collegeOptions.value = [{"id":"计算机学院","label":"计算机学院","name":"计算机学院"},{"id":"经济管理学院","label":"经济管理学院","name":"经济管理学院"},{"id":"外国语学院","label":"外国语学院","name":"外国语学院"},{"id":"机械工程学院","label":"机械工程学院","name":"机械工程学院"},{"id":"数学与统计学院","label":"数学与统计学院","name":"数学与统计学院"},{"id":"马克思主义学院","label":"马克思主义学院","name":"马克思主义学院"}];
  change_typeOptions.value = [{"id":"休学","label":"休学","name":"休学"},{"id":"复学","label":"复学","name":"复学"},{"id":"退学","label":"退学","name":"退学"},{"id":"转专业","label":"转专业","name":"转专业"},{"id":"保留学籍","label":"保留学籍","name":"保留学籍"},{"id":"恢复学籍","label":"恢复学籍","name":"恢复学籍"}];
  await Promise.all(promises);
};

const onRefresh = async () => {
  await loadOptions();
  if (currentId.value && currentMode.value !== 'add') {
    await loadDetail();
  }
  refreshing.value = false;
  // `showToast` handled correctly internally by project framework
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

const parseFiles = (val) => {
  if (!val) return [];
  let list = [];
  if (typeof val === 'string') {
    if (val.startsWith('[')) {
      try { list = safeJsonParse(val); } catch (e) { list = []; }
    } else {
      list = val.split(',').filter(Boolean).map(i => ({ id: i }));
    }
  } else {
    list = Array.isArray(val) ? val : [val];
  }
  return list.map(i => {
    const obj = typeof i === 'object' ? { ...i } : { id: i };
    return obj;
  });
};

const loadDetail = async () => {
  const res = await request({ url: `/lowCode/data/${tableName}/${currentId.value}`, method: 'get' });
  if (res.code === 200 && res.data) {
    const row = res.data;
    const attachmentFiles = parseFiles(row.attachment);
    for (const f of attachmentFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.status = 'done';
    }
    row.attachment = attachmentFiles;
    const evidenceFiles = parseFiles(row.evidence);
    for (const f of evidenceFiles) {
      if (f.id) {
        f.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + f.id;
      }
      f.status = 'done';
    }
    row.evidence = evidenceFiles;
    Object.assign(form, row);
  }
};

const onSubmit = async () => {
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    vant.showToast(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  submitLoading.value = true;
  try {
    const isEdit = currentMode.value === 'edit';
    const postData = reactive({ ...form });
    if (Array.isArray(postData.attachment)) {
      postData.attachment = postData.attachment.map(f => f.id || f).filter(Boolean).join(',');
    }
    if (Array.isArray(postData.evidence)) {
      postData.evidence = postData.evidence.map(f => f.id || f).filter(Boolean).join(',');
    }
    const res = await request({
      url: isEdit ? `/lowCode/data/${tableName}/${currentId.value}` : `/lowCode/data/${tableName}`,
      method: isEdit ? 'put' : 'post',
      data: postData
    });
    if (res.code === 200) {
      const success = vant.showSuccessToast || vant.showToast || (vant.Toast ? vant.Toast.success : null);
      if (success) success('保存成功');
      emit('success');
      if (!props.mode) router.back();
    }
  } catch (error) {
    console.error(error);
    errorMsg.value = error.message || '保存失败';
    errorVisible.value = true;
  } finally {
    submitLoading.value = false;
  }
};

const onBack = () => {
  if (props.mode) emit('cancel');
  else router.back();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    vant.showToast('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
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

const onAfterRead = async (file, columnName, isImageField) => {
  const files = Array.isArray(file) ? file : [file];
  for (const f of files) {
    f.status = 'uploading';
    f.message = '上传中...';
    const formData = new FormData();
    formData.append('file', f.file);
    try {
      const res = await request({
        url: `/lowCode/file/upload/${tableName}`,
        method: 'post',
        data: formData,
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.code === 200) {
        const serverFile = res.data;
        if (serverFile.id) {
          serverFile.url = ((window.__HC_BASE_API__ || '') || '') + '/lowCode/file/preview?id=' + serverFile.id;
        }
        Object.assign(f, serverFile);
        if (isImageField) ;
        f.status = 'done';
      } else {
        f.status = 'failed';
        f.message = res.msg || '上传失败';
      }
    } catch (error) {
      f.status = 'failed';
      f.message = '上传出错';
    }
  }
};

return (_ctx, _cache) => {
  const _component_van_button = resolveComponent("van-button");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_date_picker = resolveComponent("van-date-picker");
  const _component_van_uploader = resolveComponent("van-uploader");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_form = resolveComponent("van-form");
  const _component_van_pull_refresh = resolveComponent("van-pull-refresh");
  const _component_van_image_preview = resolveComponent("van-image-preview");
  const _component_van_dialog = resolveComponent("van-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: modeText.value,
      "left-arrow": "",
      onClickLeft: onBack
    }, {
      right: withCtx(() => [
        (currentMode.value === 'view' && modelPerm.canEdit === 1)
          ? (openBlock(), createBlock(_component_van_button, {
              key: 0,
              size: "small",
              type: "primary",
              plain: "",
              onClick: handleEdit
            }, {
              default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                createTextVNode("编辑", -1)
              ]))]),
              _: 1
            }))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["title"]),
    createVNode(_component_van_pull_refresh, {
      modelValue: refreshing.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((refreshing).value = $event)),
      onRefresh: onRefresh,
      style: {"min-height":"calc(100vh - 46px)"}
    }, {
      default: withCtx(() => [
        createVNode(_component_van_form, {
          onSubmit: onSubmit,
          class: "custom-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_van_cell_group, {
              inset: "",
              class: "form-group"
            }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.change_no,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.change_no) = $event)),
                  label: "异动编号",
                  placeholder: "请输入异动编号",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.student_no,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.student_no) = $event)),
                  label: "学号",
                  placeholder: "请输入学号",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.student_name,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.student_name) = $event)),
                  label: "姓名",
                  placeholder: "请输入姓名",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "所属学院",
                  "model-value": getLabel(collegeOptions.value, form.college),
                  placeholder: "请选择所属学院",
                  onClick: _cache[3] || (_cache[3] = $event => (!isReadOnly.value && (showcollegePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showcollegePicker.value,
                  "onUpdate:show": _cache[6] || (_cache[6] = $event => ((showcollegePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: collegeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[4] || (_cache[4] = (val) => { form.college = val.selectedValues[0]; showcollegePicker.value = false; }),
                      onCancel: _cache[5] || (_cache[5] = $event => (showcollegePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "异动类型",
                  "model-value": getLabel(change_typeOptions.value, form.change_type),
                  placeholder: "请选择异动类型",
                  onClick: _cache[7] || (_cache[7] = $event => (!isReadOnly.value && (showchange_typePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showchange_typePicker.value,
                  "onUpdate:show": _cache[10] || (_cache[10] = $event => ((showchange_typePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: change_typeOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[8] || (_cache[8] = (val) => { form.change_type = val.selectedValues[0]; showchange_typePicker.value = false; }),
                      onCancel: _cache[9] || (_cache[9] = $event => (showchange_typePicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "申请日期",
                  "model-value": form.apply_date,
                  placeholder: "请选择申请日期",
                  onClick: _cache[11] || (_cache[11] = $event => (!isReadOnly.value && (showapply_datePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showapply_datePicker.value,
                  "onUpdate:show": _cache[14] || (_cache[14] = $event => ((showapply_datePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_date_picker, {
                      type: "date",
                      title: "选择日期",
                      "model-value": form.apply_date ? String(form.apply_date).substring(0, 10).split('-') : undefined,
                      onConfirm: _cache[12] || (_cache[12] = (val) => { form.apply_date = val.selectedValues.join('-'); showapply_datePicker.value = false; }),
                      onCancel: _cache[13] || (_cache[13] = $event => (showapply_datePicker.value = false))
                    }, null, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.old_major,
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((form.old_major) = $event)),
                  label: "原专业",
                  placeholder: "请输入原专业",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.new_major,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((form.new_major) = $event)),
                  label: "新专业",
                  placeholder: "请输入新专业",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.change_reason,
                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((form.change_reason) = $event)),
                  label: "异动原因",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入异动原因",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  label: "佐证材料"
                }, {
                  input: withCtx(() => [
                    createElementVNode("div", _hoisted_2, [
                      createVNode(_component_van_uploader, {
                        modelValue: form.evidence,
                        "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((form.evidence) = $event)),
                        accept: ".doc,.docx,.pdf,.xls,.xlsx,.txt,.zip",
                        disabled: isReadOnly.value,
                        deletable: !isReadOnly.value,
                        multiple: "",
                        "max-count": 9,
                        "after-read": (file) => onAfterRead(file, 'evidence', false),
                        "preview-image": false
                      }, {
                        default: withCtx(() => [
                          (!isReadOnly.value)
                            ? (openBlock(), createBlock(_component_van_button, {
                                key: 0,
                                icon: "plus",
                                type: "primary",
                                size: "small",
                                plain: ""
                              }, {
                                default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                                  createTextVNode("上传文档", -1)
                                ]))]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled", "deletable", "after-read"]),
                      (form.evidence && form.evidence.length > 0)
                        ? (openBlock(), createElementBlock("div", _hoisted_3, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(form.evidence, (f, idx) => {
                              return (openBlock(), createElementBlock("div", {
                                key: idx,
                                class: "mobile-file-item"
                              }, [
                                createVNode(_component_van_icon, {
                                  name: "description",
                                  class: "file-icon"
                                }),
                                createElementVNode("span", _hoisted_4, toDisplayString(f.name || '附件' + (idx+1)), 1),
                                (!isReadOnly.value)
                                  ? (openBlock(), createBlock(_component_van_icon, {
                                      key: 0,
                                      name: "clear",
                                      class: "file-delete",
                                      onClick: $event => (form.evidence.splice(idx, 1))
                                    }, null, 8, ["onClick"]))
                                  : createCommentVNode("", true)
                              ]))
                            }), 128))
                          ]))
                        : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.audit_opinion,
                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((form.audit_opinion) = $event)),
                  label: "审批意见",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入审批意见",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"])
              ]),
              _: 1
            }),
            (canSubmit.value)
              ? (openBlock(), createElementBlock("div", _hoisted_5, [
                  createVNode(_component_van_button, {
                    round: "",
                    block: "",
                    type: "primary",
                    "native-type": "submit",
                    loading: submitLoading.value
                  }, {
                    default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                      createTextVNode("提交", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"])
                ]))
              : createCommentVNode("", true)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_van_image_preview, {
      show: showPreview.value,
      "onUpdate:show": _cache[21] || (_cache[21] = $event => ((showPreview).value = $event)),
      images: previewImages.value,
      teleport: "body"
    }, null, 8, ["show", "images"]),
    createVNode(_component_van_dialog, {
      show: errorVisible.value,
      "onUpdate:show": _cache[22] || (_cache[22] = $event => ((errorVisible).value = $event)),
      title: "提示",
      message: errorMsg.value,
      theme: "round-button"
    }, null, 8, ["show", "message"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b5185b76"]]);

export { Page, Page as default };
