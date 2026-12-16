const { computed, ref, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createBlock, createTextVNode, createCommentVNode, createElementVNode  } = window.__HC_VUE__ || {};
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
const _hoisted_2 = { class: "form-editor-field" };
const _hoisted_3 = ["innerHTML"];
const _hoisted_4 = {
  key: 0,
  style: {"margin":"16px"}
};
const modelId = '373145056015683584';
const tableName = 'lc_jw_guide';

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

const service_objectOptions = ref([]);
const showservice_objectPicker = ref(false);
const showpublish_datePicker = ref(false);
const guide_statusOptions = ref([]);
const showguide_statusPicker = ref(false);

const form = reactive({
  guide_no: undefined,
  guide_name: undefined,
  service_object: undefined,
  service_item: undefined,
  materials: undefined,
  flow_desc: undefined,
  place: undefined,
  phone: undefined,
  time_limit: undefined,
  publish_date: undefined,
  guide_status: undefined,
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
  service_objectOptions.value = [{"id":"学生","label":"学生","name":"学生"},{"id":"教师","label":"教师","name":"教师"},{"id":"校友","label":"校友","name":"校友"},{"id":"社会人员","label":"社会人员","name":"社会人员"}];
  guide_statusOptions.value = [{"id":"启用","label":"启用","name":"启用"},{"id":"停用","label":"停用","name":"停用"}];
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

return (_ctx, _cache) => {
  const _component_van_button = resolveComponent("van-button");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_Editor = resolveComponent("Editor");
  const _component_van_date_picker = resolveComponent("van-date-picker");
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
                  modelValue: form.guide_no,
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((form.guide_no) = $event)),
                  label: "指南编号",
                  placeholder: "请输入指南编号",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.guide_name,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((form.guide_name) = $event)),
                  label: "指南名称",
                  placeholder: "请输入指南名称",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "服务对象",
                  "model-value": getLabel(service_objectOptions.value, form.service_object),
                  placeholder: "请选择服务对象",
                  onClick: _cache[2] || (_cache[2] = $event => (!isReadOnly.value && (showservice_objectPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showservice_objectPicker.value,
                  "onUpdate:show": _cache[5] || (_cache[5] = $event => ((showservice_objectPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: service_objectOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[3] || (_cache[3] = (val) => { form.service_object = val.selectedValues[0]; showservice_objectPicker.value = false; }),
                      onCancel: _cache[4] || (_cache[4] = $event => (showservice_objectPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.service_item,
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.service_item) = $event)),
                  label: "办理事项",
                  placeholder: "请输入办理事项",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.materials,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.materials) = $event)),
                  label: "所需材料",
                  type: "textarea",
                  rows: "3",
                  autosize: "",
                  "show-word-limit": "",
                  maxlength: "200",
                  placeholder: "请输入所需材料",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"])
              ]),
              _: 1
            }),
            createElementVNode("div", _hoisted_2, [
              _cache[24] || (_cache[24] = createElementVNode("div", { class: "form-editor-label" }, "办理流程", -1)),
              (isReadOnly.value)
                ? (openBlock(), createElementBlock("div", {
                    key: 0,
                    class: "editor-content-view",
                    innerHTML: form.flow_desc
                  }, null, 8, _hoisted_3))
                : (openBlock(), createBlock(_component_Editor, {
                    key: 1,
                    modelValue: form.flow_desc,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.flow_desc) = $event)),
                    "min-height": 200
                  }, null, 8, ["modelValue"]))
            ]),
            createVNode(_component_van_cell_group, {
              inset: "",
              class: "form-group"
            }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.place,
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.place) = $event)),
                  label: "办理地点",
                  placeholder: "请输入办理地点",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.phone,
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.phone) = $event)),
                  label: "联系电话",
                  placeholder: "请输入联系电话",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  modelValue: form.time_limit,
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.time_limit) = $event)),
                  label: "办理时限",
                  placeholder: "请输入办理时限",
                  readonly: isReadOnly.value
                }, null, 8, ["modelValue", "readonly"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "发布时间",
                  "model-value": form.publish_date,
                  placeholder: "请选择发布时间",
                  onClick: _cache[12] || (_cache[12] = $event => (!isReadOnly.value && (showpublish_datePicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showpublish_datePicker.value,
                  "onUpdate:show": _cache[15] || (_cache[15] = $event => ((showpublish_datePicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_date_picker, {
                      type: "date",
                      title: "选择日期",
                      "model-value": form.publish_date ? String(form.publish_date).substring(0, 10).split('-') : undefined,
                      onConfirm: _cache[13] || (_cache[13] = (val) => { form.publish_date = val.selectedValues.join('-'); showpublish_datePicker.value = false; }),
                      onCancel: _cache[14] || (_cache[14] = $event => (showpublish_datePicker.value = false))
                    }, null, 8, ["model-value"])
                  ]),
                  _: 1
                }, 8, ["show"]),
                createVNode(_component_van_field, {
                  "label-align": "top",
                  readonly: "",
                  "is-link": "",
                  label: "状态",
                  "model-value": getLabel(guide_statusOptions.value, form.guide_status),
                  placeholder: "请选择状态",
                  onClick: _cache[16] || (_cache[16] = $event => (!isReadOnly.value && (showguide_statusPicker.value = true)))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showguide_statusPicker.value,
                  "onUpdate:show": _cache[19] || (_cache[19] = $event => ((showguide_statusPicker).value = $event)),
                  position: "bottom",
                  teleport: "body"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: guide_statusOptions.value,
                      "columns-field-names": { text: 'name', value: 'id' },
                      onConfirm: _cache[17] || (_cache[17] = (val) => { form.guide_status = val.selectedValues[0]; showguide_statusPicker.value = false; }),
                      onCancel: _cache[18] || (_cache[18] = $event => (showguide_statusPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"])
              ]),
              _: 1
            }),
            (canSubmit.value)
              ? (openBlock(), createElementBlock("div", _hoisted_4, [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-23203e29"]]);

export { Page, Page as default };
