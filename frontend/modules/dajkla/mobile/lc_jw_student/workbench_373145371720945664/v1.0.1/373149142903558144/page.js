const { ref, computed, reactive, onMounted, resolveComponent, openBlock, createElementBlock, normalizeClass, unref, createElementVNode, createVNode, toDisplayString, createBlock, withCtx, createTextVNode, createCommentVNode, Fragment, renderList, withDirectives, vShow  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  key: 0,
  class: "lc-card"
};
const _hoisted_2 = { class: "lc-title" };
const _hoisted_3 = { class: "wb-title-text" };
const _hoisted_4 = { class: "lc-fields" };
const _hoisted_5 = { class: "k" };
const _hoisted_6 = { class: "v" };
const _hoisted_7 = {
  key: 1,
  class: "lc-tabbar-scroll"
};
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "lc-card" };
const _hoisted_10 = { class: "lc-title" };
const _hoisted_11 = { class: "wb-title-text" };
const _hoisted_12 = { class: "lc-fields" };
const _hoisted_13 = { class: "k" };
const _hoisted_14 = { class: "v" };
const _hoisted_15 = { class: "wb-actions" };
const _hoisted_16 = { class: "lc-list" };
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "lc-list-main" };
const _hoisted_19 = { class: "lc-list-title" };
const _hoisted_20 = {
  key: 0,
  class: "lc-empty"
};
const _hoisted_21 = {
  key: 0,
  class: "wb-more"
};
const _hoisted_22 = { class: "lc-title" };
const _hoisted_23 = { class: "lc-action-bar" };
const _hoisted_24 = { key: 2 };
const _hoisted_25 = { class: "lc-list" };
const _hoisted_26 = ["onClick"];
const _hoisted_27 = { class: "lc-list-main" };
const _hoisted_28 = { class: "lc-list-title" };
const _hoisted_29 = {
  key: 0,
  class: "lc-empty"
};
const _hoisted_30 = {
  key: 0,
  class: "wb-more"
};
const _hoisted_31 = { class: "lc-title wb-sub-title" };
const _hoisted_32 = { class: "lc-list" };
const _hoisted_33 = ["onClick"];
const _hoisted_34 = { class: "lc-list-main" };
const _hoisted_35 = { class: "lc-list-title" };
const _hoisted_36 = {
  key: 0,
  class: "lc-empty"
};
const _hoisted_37 = { class: "lc-sheet" };
const _hoisted_38 = { class: "lc-sheet-head" };
const _hoisted_39 = { class: "lc-sheet-body" };
const _hoisted_40 = { class: "lc-action-bar" };
const PAGE_SIZE = 10;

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


const route = useRoute();
const router = useRouter();
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const SELECT_TYPES = ["select","cascader","checkbox","radio","tree-select","transfer","checkbox-group","dept","select-multiple"];
const IMAGE_TYPES = ["image-upload","upload","audio","video"];
const wbConfig = {"layoutStyle":"top_left","mainModelId":"373144800377049088","mainTableName":"lc_jw_student","mainModuleName":"学生学籍档案","infoFields":[{"columnName":"student_no","columnComment":"学号","componentType":"input","required":true,"optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","required":true,"optionType":null,"options":null},{"columnName":"gender","columnComment":"性别","componentType":"select","required":true,"optionType":"text","options":"男:男,女:女"},{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"major","columnComment":"专业","componentType":"input","required":true,"optionType":null,"options":null}],"mainFormFields":[{"columnName":"student_no","columnComment":"学号","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"student_name","columnComment":"姓名","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"gender","columnComment":"性别","componentType":"select","required":true,"optionType":"text","options":"男:男,女:女","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"id_card","columnComment":"身份证号","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"major","columnComment":"专业","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"class_name","columnComment":"班级","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"grade","columnComment":"年级","componentType":"select","required":true,"optionType":"text","options":"2023级:2023级,2024级:2024级,2025级:2025级,2026级:2026级","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"school_length","columnComment":"学制","componentType":"select","required":true,"optionType":"text","options":"四年:四年,三年:三年,二年:二年","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"enroll_date","columnComment":"入学日期","componentType":"date-picker","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"student_status","columnComment":"学生状态","componentType":"select","required":true,"optionType":"text","options":"在读:在读,休学:休学,退学:退学,毕业:毕业,保留学籍:保留学籍","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"phone","columnComment":"联系电话","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"email","columnComment":"电子邮箱","componentType":"input","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"address","columnComment":"家庭住址","componentType":"input","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"student_photo","columnComment":"学生照片","componentType":"image-upload","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":24,"columnCategory":"business"},{"columnName":"remark","columnComment":"备注","componentType":"textarea","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":24,"columnCategory":"business"},{"columnName":"changes","columnComment":"学籍异动","componentType":"input-relate","required":false,"optionType":null,"options":null,"relate":"lc_jw_student_change","relateType":"insert","span":24,"columnCategory":"business"}],"leftRight":{"enabled":true,"leftModelId":"373144800813256704","rightModelId":"373144801295601664","leftTableName":"lc_jw_student_change","leftModuleName":"学籍异动办理","leftColumns":[{"columnName":"change_no","columnComment":"异动编号","componentType":"input","required":true,"optionType":null,"options":null},{"columnName":"student_no","columnComment":"学号","componentType":"input","required":true,"optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","required":true,"optionType":null,"options":null},{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"change_type","columnComment":"异动类型","componentType":"select","required":true,"optionType":"text","options":"休学:休学,复学:复学,退学:退学,转专业:转专业,保留学籍:保留学籍,恢复学籍:恢复学籍"},{"columnName":"apply_date","columnComment":"申请日期","componentType":"date","required":true,"optionType":null,"options":null}],"leftQueryFields":[{"columnName":"change_no","columnComment":"异动编号","componentType":"input","required":true,"optionType":null,"options":null},{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"change_type","columnComment":"异动类型","componentType":"select","required":true,"optionType":"text","options":"休学:休学,复学:复学,退学:退学,转专业:转专业,保留学籍:保留学籍,恢复学籍:恢复学籍"}],"leftFormFields":[{"columnName":"change_no","columnComment":"异动编号","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"student_no","columnComment":"学号","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"student_name","columnComment":"姓名","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"change_type","columnComment":"异动类型","componentType":"select","required":true,"optionType":"text","options":"休学:休学,复学:复学,退学:退学,转专业:转专业,保留学籍:保留学籍,恢复学籍:恢复学籍","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"apply_date","columnComment":"申请日期","componentType":"date-picker","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"old_major","columnComment":"原专业","componentType":"input","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"new_major","columnComment":"新专业","componentType":"input","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"change_reason","columnComment":"异动原因","componentType":"textarea","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":24,"columnCategory":"business"},{"columnName":"evidence","columnComment":"佐证材料","componentType":"upload","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":24,"columnCategory":"business"},{"columnName":"audit_opinion","columnComment":"审批意见","componentType":"textarea","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":24,"columnCategory":"business"}],"leftLinkMode":"relation","leftRelateFieldName":"changes","leftFkColumnName":null,"leftListServiceCode":"api_wb_373145371720945664_list_lc_jw_student_change","rightTableName":"lc_jw_teacher","rightModuleName":"教师师资档案","rightColumns":[{"columnName":"teacher_no","columnComment":"工号","componentType":"input","required":true,"optionType":null,"options":null},{"columnName":"teacher_name","columnComment":"姓名","componentType":"input","required":true,"optionType":null,"options":null},{"columnName":"gender","columnComment":"性别","componentType":"select","required":true,"optionType":"text","options":"男:男,女:女"},{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"education","columnComment":"学历","componentType":"select","required":true,"optionType":"text","options":"博士:博士,硕士:硕士,本科:本科"},{"columnName":"research","columnComment":"研究方向","componentType":"input","required":false,"optionType":null,"options":null}],"rightQueryFields":[{"columnName":"teacher_no","columnComment":"工号","componentType":"input","required":true,"optionType":null,"options":null},{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"work_status","columnComment":"在职状态","componentType":"select","required":true,"optionType":"text","options":"在职:在职,退休:退休,离职:离职,外聘:外聘"}],"rightFormFields":[{"columnName":"teacher_no","columnComment":"工号","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"teacher_name","columnComment":"姓名","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"gender","columnComment":"性别","componentType":"select","required":true,"optionType":"text","options":"男:男,女:女","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"education","columnComment":"学历","componentType":"select","required":true,"optionType":"text","options":"博士:博士,硕士:硕士,本科:本科","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"research","columnComment":"研究方向","componentType":"input","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"phone","columnComment":"联系电话","componentType":"input","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"email","columnComment":"电子邮箱","componentType":"input","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"hire_date","columnComment":"入职日期","componentType":"date-picker","required":true,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"work_status","columnComment":"在职状态","componentType":"select","required":true,"optionType":"text","options":"在职:在职,退休:退休,离职:离职,外聘:外聘","relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"teach_courses","columnComment":"可授课程","componentType":"input","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":12,"columnCategory":"business"},{"columnName":"remark","columnComment":"备注","componentType":"textarea","required":false,"optionType":null,"options":null,"relate":null,"relateType":"select","span":24,"columnCategory":"business"}],"rightLinkMode":"none","rightListServiceCode":""},"categoryMeta":[],"navSubModels":[]};
const layoutStyle = wbConfig.layoutStyle;
const mainTableName = wbConfig.mainTableName;
const mainModuleName = wbConfig.mainModuleName;
const infoFields = wbConfig.infoFields || [];
const mainFormFields = wbConfig.mainFormFields || [];
const navSubModels = wbConfig.navSubModels || [];
const categoryMeta = wbConfig.categoryMeta || [];
const lr = wbConfig.leftRight || { enabled: false };
const lrEnabled = !!lr.enabled;
const leftTableName = lr.leftTableName || '';
const hasInfoHeader = layoutStyle === 'top_left';
const currentId = ref(route.query.id || '');

/** soloMode：工作台页签内嵌调用（only=1），只显示 node 指定页签 */
const soloMode = computed(() => String(route.query.only) === '1');
const soloNode = computed(() => String(route.query.node || ''));

const mainRecord = ref({});
const modelPerms = reactive({});
const fieldOptions = reactive({});
const selectedRowId = reactive({});
const activeNode = ref('');

/* ===== 页签集合 ===== */
const listSubs = computed(() => navSubModels.filter(s => !s.oneToOne));
const oneToOneSubs = computed(() => navSubModels.filter(s => s.oneToOne));

/** 页签：分类分组用 label 前缀呈现，扁平为一维滚动页签 */
const navTabs = computed(() => {
  const flat = [];
  const grouped = new Map();
  for (const g of categoryMeta) {
    for (const t of (g.tabs || [])) {
      const key = t.tableName || t.key;
      if (key) grouped.set(key, g.label || '');
    }
  }
  for (const sub of navSubModels) {
    const groupLabel = grouped.get(sub.tableName) || '';
    flat.push({
      key: sub.tableName,
      label: groupLabel ? groupLabel + '·' + sub.moduleName : sub.moduleName,
      sub
    });
  }
  return flat
});

function subOf(tableName) {
  return navSubModels.find(s => s.tableName === tableName) || null
}

/* ===== 权限 ===== */
function emptyPerm() {
  return { loaded: false, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0 }
}
function hasPerm(tableName, key) {
  const p = modelPerms[tableName];
  if (!p || !p.loaded) return true
  return Number(p[key]) === 1
}
async function loadPermForModel(modelId, tableName) {
  if (!modelId || !tableName) return
  if (!modelPerms[tableName]) modelPerms[tableName] = emptyPerm();
  try {
    const res = await request({ url: '/lowCode/modelRole/currentUserInfo/' + modelId, method: 'get' });
    if (res && res.code === 200 && res.data) {
      const p = modelPerms[tableName];
      Object.keys(res.data).forEach(k => {
        if (k === 'loaded') return
        if (res.data[k] !== undefined && res.data[k] !== null) p[k] = Number(res.data[k]) === 1 ? 1 : 0;
      });
      if (res.data.canList == null) p.canView = Number(res.data.canView) === 1 ? 1 : 0;
    }
  } catch (e) { /* ignore */ }
  modelPerms[tableName].loaded = true;
}

/* ===== 字段选项与展示 ===== */
function optionKey(tableName, columnName) {
  return String(tableName || '') + '.' + String(columnName || '')
}
function isDateField(f) {
  const ct = f?.componentType || '';
  return ct === 'date-picker' || ct === 'date' || ct === 'datetime' || ct.includes('date')
}
function isPickerField(f) {
  return SELECT_TYPES.includes(f?.componentType || '')
    || f?.componentType === 'cascader' || f?.componentType === 'tree-select'
}
function isImageField(f) {
  return IMAGE_TYPES.includes(f?.componentType || '')
}
function parseTextOptions(text) {
  if (text == null) return []
  const raw = String(text).trim();
  if (!raw || raw === '[]') return []
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null) return null
        if (typeof item !== 'object') {
          const id = String(item);
          return { id, label: id, name: id, text: id }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        return { id, label, name: item.name || label, text: label }
      }).filter(Boolean)
    }
  } catch (e) { /* ignore */ }
  return String(raw).split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label, text: label }
  }).filter(o => o.id !== '' || o.label !== '')
}
function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = JSON.parse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value) === String(val)) return node.name || node.label
      if (Array.isArray(node.children) && node.children.length > 0) {
        for (const child of node.children) {
          if (child != null) stack.push(child);
        }
      }
    }
    return val
  };
  if (Array.isArray(valArr)) return valArr.map(v => getValueLabel(v)).join(', ')
  return getValueLabel(valArr)
}
async function loadOptionField(tableName, field) {
  if (!isPickerField(field) || !field?.columnName) return
  const key = optionKey(tableName, field.columnName);
  if (Object.prototype.hasOwnProperty.call(fieldOptions, key)) return
  const optionType = String(field.optionType || '').trim().toLowerCase();
  if (optionType === 'text') {
    fieldOptions[key] = parseTextOptions(field.options || '');
    return
  }
  try {
    const data = await metadataStore.getCategoryTree(String(tableName || '') + '_' + field.columnName, appId.value);
    const ct = field.componentType || '';
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes(ct)) {
      const children = (data && data.length > 0) ? data[0].children : null;
      fieldOptions[key] = (Array.isArray(children) && children.length > 0) ? children : (data || []);
    } else {
      fieldOptions[key] = data || [];
    }
  } catch (e) {
    fieldOptions[key] = [];
  }
}
async function loadAllOptions() {
  const pairs = [{"tableName":"lc_jw_student","field":{"columnName":"gender","columnComment":"性别","componentType":"select","required":true,"optionType":"text","options":"男:男,女:女"}},{"tableName":"lc_jw_student","field":{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"}},{"tableName":"lc_jw_student","field":{"columnName":"grade","columnComment":"年级","componentType":"select","required":true,"optionType":"text","options":"2023级:2023级,2024级:2024级,2025级:2025级,2026级:2026级","relate":null,"relateType":"select","span":12,"columnCategory":"business"}},{"tableName":"lc_jw_student","field":{"columnName":"school_length","columnComment":"学制","componentType":"select","required":true,"optionType":"text","options":"四年:四年,三年:三年,二年:二年","relate":null,"relateType":"select","span":12,"columnCategory":"business"}},{"tableName":"lc_jw_student","field":{"columnName":"student_status","columnComment":"学生状态","componentType":"select","required":true,"optionType":"text","options":"在读:在读,休学:休学,退学:退学,毕业:毕业,保留学籍:保留学籍","relate":null,"relateType":"select","span":12,"columnCategory":"business"}},{"tableName":"lc_jw_student_change","field":{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"}},{"tableName":"lc_jw_student_change","field":{"columnName":"change_type","columnComment":"异动类型","componentType":"select","required":true,"optionType":"text","options":"休学:休学,复学:复学,退学:退学,转专业:转专业,保留学籍:保留学籍,恢复学籍:恢复学籍"}},{"tableName":"lc_jw_teacher","field":{"columnName":"gender","columnComment":"性别","componentType":"select","required":true,"optionType":"text","options":"男:男,女:女"}},{"tableName":"lc_jw_teacher","field":{"columnName":"college","columnComment":"所属学院","componentType":"select","required":true,"optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"}},{"tableName":"lc_jw_teacher","field":{"columnName":"education","columnComment":"学历","componentType":"select","required":true,"optionType":"text","options":"博士:博士,硕士:硕士,本科:本科"}}];
  for (const p of pairs) {
    await loadOptionField(p.tableName, p.field);
  }
}
function cellText(tableName, field, record) {
  if (!field || !record) return '—'
  const raw = record[field.columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  const nameVal = record[field.columnName + 'Name'];
  if (nameVal !== null && nameVal !== undefined && nameVal !== '') return nameVal
  if (isImageField(field)) return '已上传'
  if (!isPickerField(field)) return raw
  const label = getLabel(fieldOptions[optionKey(tableName, field.columnName)] || [], raw);
  return label === null || label === undefined || label === '' ? String(raw) : label
}

/* ===== 主模块记录 ===== */
async function loadMainRecord() {
  if (!currentId.value) {
    mainRecord.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + mainTableName + '/' + currentId.value, method: 'get' });
    if (res && res.code === 200 && res.data) mainRecord.value = res.data;
  } catch (e) { console.error(e); }
}

/* ===== 表单跳转（手机版统一整页跳转） ===== */
function formPathOf(tableName) {
  return '/dynamic/' + tableName + '/form'
}
function openForm(tableName, id, mode) {
  const query = {};
  if (id !== undefined && id !== null && id !== '') query.id = id;
  if (mode) query.mode = mode;
  router.push({ path: formPathOf(tableName), query });
}
/** 子模块新增：带主模块外键预填，便于表单页自动关联 */
function openSubCreate(sub) {
  const query = { mode: 'add' };
  if (sub.fkColumnName && currentId.value) query[sub.fkColumnName] = currentId.value;
  router.push({ path: formPathOf(sub.tableName), query });
}
function onSubRowClick(sub, row) {
  selectedRowId[sub.tableName] = row.id;
  openForm(sub.tableName, row.id, 'view');
}

/* ===== 子模块列表 ===== */
const subState = reactive({});
const keywordFieldOf = (sub) => (sub.queryFields || []).find(f => !isDateField(f) && !isPickerField(f)) || null;
const keywordPlaceholderOf = (sub) => {
  const f = keywordFieldOf(sub);
  return f ? '搜索' + (f.columnComment || f.columnName) : '搜索'
};
function subCardFields(sub) {
  return (sub.columns || []).slice(1, 4)
}
function ensureSubState(sub) {
  if (!subState[sub.tableName]) {
    const query = {};
    for (const f of (sub.queryFields || [])) query[f.columnName] = '';
    subState[sub.tableName] = { rows: [], total: 0, page: 1, loading: false, query };
  }
  return subState[sub.tableName]
}
(wbConfig.navSubModels || []).filter(s => !s.oneToOne).forEach(sub => ensureSubState(sub));
function cleanQuery(query) {
  const out = {};
  Object.keys(query || {}).forEach(k => {
    const v = query[k];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out
}
function normalizeServiceListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) rows = payload;
  else if (Array.isArray(payload?.rows)) rows = payload.rows;
  else if (Array.isArray(res.rows)) rows = res.rows;
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload) ? rows.length : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}
async function fetchListByService(serviceCode, params, page, pageSize) {
  if (!serviceCode || !params || params.mainId == null || params.mainId === '') {
    return { rows: [], total: 0 }
  }
  const res = await request({
    url: '/api/lc/data-service/' + serviceCode,
    method: 'get',
    params: { ...params, pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return normalizeServiceListResult(res)
}
async function loadSubList(sub, page) {
  const state = ensureSubState(sub);
  state.page = page || 1;
  if (!currentId.value) {
    state.rows = [];
    state.total = 0;
    return
  }
  state.loading = true;
  try {
    const params = { mainId: currentId.value, ...cleanQuery(state.query) };
    const data = await fetchListByService(sub.listServiceCode, params, state.page, PAGE_SIZE);
    state.rows = data.rows;
    state.total = data.total;
  } catch (e) {
    console.error(e);
    state.rows = [];
    state.total = 0;
  } finally {
    state.loading = false;
  }
}
function searchSub(sub) {
  loadSubList(sub, 1);
}
function loadSubMore(sub) {
  const state = ensureSubState(sub);
  loadSubList(sub, state.page + 1);
}
function totalPages(sub) {
  const state = ensureSubState(sub);
  return Math.max(1, Math.ceil((state.total || 0) / PAGE_SIZE))
}
function hasMore(sub) {
  const state = ensureSubState(sub);
  return (state.total || 0) > (state.rows || []).length
}
async function handleDeleteRow(sub) {
  const id = selectedRowId[sub.tableName];
  if (!id) {
    vant.showToast('请先选择一条数据');
    return
  }
  try {
    await vant.showConfirmDialog({ title: '提示', message: '是否确认删除选中的数据项？' });
  } catch (e) {
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + id, method: 'delete' });
    if (res && res.code === 200) {
      vant.showToast('删除成功');
      selectedRowId[sub.tableName] = '';
      loadSubList(sub, 1);
    } else {
      vant.showToast((res && res.msg) || '删除失败');
    }
  } catch (e) {
    vant.showToast('删除失败');
  }
}

/* ===== 一对一子模块 ===== */
const o2oLoading = reactive({});
async function openOneToOne(sub) {
  o2oLoading[sub.tableName] = true;
  try {
    let id = currentId.value;
    if (sub.linkMode === 'relation' && sub.relateFieldName && currentId.value) {
      const relRes = await request({
        url: '/lowCode/data/' + mainTableName + '/' + currentId.value + '/relations/' + sub.relateFieldName,
        method: 'get'
      });
      const first = (relRes && relRes.code === 200 && Array.isArray(relRes.data)) ? relRes.data[0] : null;
      const relateId = first ? (first.relateId || first.relate_id) : null;
      if (!relateId) {
        vant.showToast('暂无关联数据');
        router.push({ path: formPathOf(sub.tableName), query: { mode: 'add' } });
        return
      }
      id = relateId;
    }
    openForm(sub.tableName, id, 'edit');
  } catch (e) {
    console.error(e);
    vant.showToast('打开失败');
  } finally {
    o2oLoading[sub.tableName] = false;
  }
}

/* ===== 左右列表 ===== */
const leftState = reactive({ rows: [], total: 0, page: 1, loading: false });
const rightState = reactive({ rows: [], total: 0, page: 1, loading: false });
async function loadLeft(page) {
  leftState.page = page || 1;
  if (!lrEnabled || !currentId.value) {
    leftState.rows = [];
    leftState.total = 0;
    return
  }
  leftState.loading = true;
  try {
    const data = await fetchListByService(lr.leftListServiceCode, { mainId: currentId.value }, leftState.page, PAGE_SIZE);
    leftState.rows = data.rows;
    leftState.total = data.total;
  } catch (e) {
    leftState.rows = [];
    leftState.total = 0;
  } finally {
    leftState.loading = false;
  }
}
function loadLeftMore() {
  loadLeft(leftState.page + 1);
}
async function loadRight(leftRowId) {
  if (!lr.rightTableName || !leftRowId) {
    rightState.rows = [];
    rightState.total = 0;
    return
  }
  rightState.loading = true;
  try {
    const data = await fetchListByService(lr.rightListServiceCode, { mainId: leftRowId }, 1, PAGE_SIZE);
    rightState.rows = data.rows;
    rightState.total = data.total;
  } catch (e) {
    rightState.rows = [];
    rightState.total = 0;
  } finally {
    rightState.loading = false;
  }
}
function onLeftRowClick(row) {
  selectedRowId['lr_left'] = row.id;
  loadRight(row.id);
  if (!lr.rightTableName) openForm(leftTableName, row.id, 'view');
}

/* ===== 筛选抽屉 ===== */
const filterOpen = ref(false);
const filterPickerOpen = ref(false);
const filterSub = ref(null);
const filterPickerField = ref(null);
const filterDateValue = ref([]);
const filterFields = computed(() => (filterSub.value ? (filterSub.value.queryFields || []) : []));
const filterPickerColumns = computed(() => {
  const f = filterPickerField.value;
  if (!f || !filterSub.value) return []
  const opts = fieldOptions[optionKey(filterSub.value.tableName, f.columnName)] || [];
  return opts.map(o => ({ text: o.name || o.label, value: o.id }))
});
function openFilter(sub) {
  ensureSubState(sub);
  filterSub.value = sub;
  filterOpen.value = true;
}
function currentQuery() {
  if (!filterSub.value) return {}
  return ensureSubState(filterSub.value).query
}
function setQueryField(columnName, value) {
  if (!filterSub.value) return
  ensureSubState(filterSub.value).query[columnName] = value;
}
function filterFieldText(f) {
  const raw = currentQuery()[f.columnName];
  if (raw === undefined || raw === null || raw === '') return ''
  if (isDateField(f)) return String(raw)
  return getLabel(fieldOptions[optionKey(filterSub.value.tableName, f.columnName)] || [], raw)
}
function openFilterPicker(f) {
  filterPickerField.value = f;
  if (isDateField(f)) {
    const raw = currentQuery()[f.columnName];
    filterDateValue.value = raw ? String(raw).split('-') : [];
  }
  filterPickerOpen.value = true;
}
function onFilterPickerConfirm(val) {
  if (filterPickerField.value) setQueryField(filterPickerField.value.columnName, val.selectedValues[0]);
  filterPickerOpen.value = false;
}
function onFilterDateConfirm(val) {
  if (filterPickerField.value) setQueryField(filterPickerField.value.columnName, val.selectedValues.join('-'));
  filterPickerOpen.value = false;
}
function resetFilter() {
  if (!filterSub.value) return
  const query = ensureSubState(filterSub.value).query;
  Object.keys(query).forEach(k => { query[k] = ''; });
  confirmFilter();
}
function confirmFilter() {
  filterOpen.value = false;
  if (filterSub.value) loadSubList(filterSub.value, 1);
}

/* ===== 页签切换 ===== */
function selectNode(key) {
  activeNode.value = key;
  if (key === 'lr_panel') {
    if (!leftState.rows.length && !leftState.loading) loadLeft(1);
    return
  }
  const sub = subOf(key);
  if (sub && !sub.oneToOne) loadSubList(sub, 1);
}
function onTabClick(tab) {
  selectNode(tab.key);
}
function defaultNode() {
  {
    const first = navSubModels[0];
    if (first) return first.tableName
    return lrEnabled ? 'lr_panel' : 'main'
  }
}

onMounted(async () => {
  await loadAllOptions();
  await loadMainRecord();
  const permTasks = [loadPermForModel(wbConfig.mainModelId, mainTableName)];
  for (const sub of navSubModels) {
    permTasks.push(loadPermForModel(sub.id, sub.tableName));
  }
  if (lrEnabled && lr.leftModelId) permTasks.push(loadPermForModel(lr.leftModelId, leftTableName));
  await Promise.all(permTasks);

  // soloMode：只加载并激活 node 指定页签
  if (soloMode.value && soloNode.value) {
    const node = soloNode.value;
    activeNode.value = node;
    const sub = subOf(node);
    if (sub && !sub.oneToOne) await loadSubList(sub, 1);
    if (node === 'lr_panel') await loadLeft(1);
    return
  }

  const node = defaultNode();
  activeNode.value = node;
  if (node === 'lr_panel') {
    await loadLeft(1);
  } else {
    const sub = subOf(node);
    if (sub && !sub.oneToOne) await loadSubList(sub, 1);
  }
});

return (_ctx, _cache) => {
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_date_picker = resolveComponent("van-date-picker");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["lc-page lc-workbench", { 'wb-solo': soloMode.value }])
  }, [
    (unref(hasInfoHeader) && !soloMode.value)
      ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createElementVNode("div", _hoisted_2, [
            createVNode(_component_van_icon, {
              name: "records",
              color: "#3b82f6"
            }),
            createElementVNode("span", _hoisted_3, toDisplayString(unref(mainModuleName)), 1),
            (hasPerm(unref(mainTableName), 'canEdit'))
              ? (openBlock(), createBlock(_component_van_button, {
                  key: 0,
                  size: "mini",
                  type: "primary",
                  plain: "",
                  class: "wb-title-btn",
                  onClick: _cache[0] || (_cache[0] = $event => (openForm(unref(mainTableName), currentId.value, 'edit')))
                }, {
                  default: withCtx(() => [...(_cache[11] || (_cache[11] = [
                    createTextVNode("编辑", -1)
                  ]))]),
                  _: 1
                }))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_4, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(infoFields), (f) => {
              return (openBlock(), createElementBlock("div", {
                key: f.columnName,
                class: "lc-field-row"
              }, [
                createElementVNode("span", _hoisted_5, toDisplayString(f.columnComment), 1),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText(unref(mainTableName), f, mainRecord.value)), 1)
              ]))
            }), 128))
          ])
        ]))
      : createCommentVNode("", true),
    (!soloMode.value)
      ? (openBlock(), createElementBlock("div", _hoisted_7, [
          (!unref(hasInfoHeader))
            ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: normalizeClass(['lc-tab', { 'is-active': activeNode.value === 'main' }]),
                onClick: _cache[1] || (_cache[1] = $event => (selectNode('main')))
              }, toDisplayString(unref(mainModuleName)), 3))
            : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(navTabs.value, (tab) => {
            return (openBlock(), createElementBlock("div", {
              key: tab.key,
              class: normalizeClass(['lc-tab', { 'is-active': activeNode.value === tab.key }]),
              onClick: $event => (onTabClick(tab))
            }, toDisplayString(tab.label), 11, _hoisted_8))
          }), 128)),
          lrEnabled
            ? (openBlock(), createElementBlock("div", {
                key: 1,
                class: normalizeClass(['lc-tab', { 'is-active': activeNode.value === 'lr_panel' }]),
                onClick: _cache[2] || (_cache[2] = $event => (selectNode('lr_panel')))
              }, toDisplayString(unref(lr).leftModuleName || '列表'), 3))
            : createCommentVNode("", true)
        ]))
      : createCommentVNode("", true),
    withDirectives(createElementVNode("div", null, [
      createElementVNode("div", _hoisted_9, [
        createElementVNode("div", _hoisted_10, [
          createVNode(_component_van_icon, {
            name: "contact-o",
            color: "#3b82f6"
          }),
          createElementVNode("span", _hoisted_11, toDisplayString(unref(mainModuleName)) + "详情", 1),
          (hasPerm(unref(mainTableName), 'canEdit'))
            ? (openBlock(), createBlock(_component_van_button, {
                key: 0,
                size: "mini",
                type: "primary",
                plain: "",
                class: "wb-title-btn",
                onClick: _cache[3] || (_cache[3] = $event => (openForm(unref(mainTableName), currentId.value, 'edit')))
              }, {
                default: withCtx(() => [...(_cache[12] || (_cache[12] = [
                  createTextVNode("编辑", -1)
                ]))]),
                _: 1
              }))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_12, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(mainFormFields), (f) => {
            return (openBlock(), createElementBlock("div", {
              key: f.columnName,
              class: "lc-field-row"
            }, [
              createElementVNode("span", _hoisted_13, toDisplayString(f.columnComment), 1),
              createElementVNode("span", _hoisted_14, toDisplayString(cellText(unref(mainTableName), f, mainRecord.value)), 1)
            ]))
          }), 128))
        ])
      ])
    ], 512), [
      [vShow, activeNode.value === 'main']
    ]),
    (openBlock(true), createElementBlock(Fragment, null, renderList(listSubs.value, (sub) => {
      return withDirectives((openBlock(), createElementBlock("div", {
        key: sub.tableName
      }, [
        createElementVNode("div", _hoisted_15, [
          (keywordFieldOf(sub))
            ? (openBlock(), createBlock(_component_van_search, {
                key: 0,
                modelValue: subState[sub.tableName].query[keywordFieldOf(sub).columnName],
                "onUpdate:modelValue": $event => ((subState[sub.tableName].query[keywordFieldOf(sub).columnName]) = $event),
                placeholder: keywordPlaceholderOf(sub),
                shape: "round",
                onSearch: $event => (searchSub(sub)),
                onClear: $event => (searchSub(sub))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "onSearch", "onClear"]))
            : createCommentVNode("", true),
          ((sub.queryFields || []).length)
            ? (openBlock(), createBlock(_component_van_button, {
                key: 1,
                size: "small",
                icon: "filter-o",
                class: "wb-filter-btn",
                onClick: $event => (openFilter(sub))
              }, {
                default: withCtx(() => [...(_cache[13] || (_cache[13] = [
                  createTextVNode("筛选", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"]))
            : createCommentVNode("", true),
          (hasPerm(sub.tableName, 'canAdd'))
            ? (openBlock(), createBlock(_component_van_button, {
                key: 2,
                size: "small",
                type: "primary",
                icon: "plus",
                onClick: $event => (openSubCreate(sub))
              }, {
                default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                  createTextVNode("新增", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"]))
            : createCommentVNode("", true),
          (hasPerm(sub.tableName, 'canDelete'))
            ? (openBlock(), createBlock(_component_van_button, {
                key: 3,
                size: "small",
                type: "danger",
                plain: "",
                icon: "delete-o",
                disabled: !selectedRowId[sub.tableName],
                onClick: $event => (handleDeleteRow(sub))
              }, {
                default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                  createTextVNode("删除", -1)
                ]))]),
                _: 1
              }, 8, ["disabled", "onClick"]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_16, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(subState[sub.tableName].rows, (row) => {
            return (openBlock(), createElementBlock("div", {
              key: row.id,
              class: normalizeClass(['lc-list-item', { 'is-selected': String(selectedRowId[sub.tableName]) === String(row.id) }]),
              onClick: $event => (onSubRowClick(sub, row))
            }, [
              createElementVNode("div", _hoisted_18, [
                createElementVNode("div", _hoisted_19, toDisplayString(cellText(sub.tableName, (sub.columns || [])[0], row)), 1),
                (openBlock(true), createElementBlock(Fragment, null, renderList(subCardFields(sub), (f) => {
                  return (openBlock(), createElementBlock("div", {
                    key: f.columnName,
                    class: "lc-list-sub"
                  }, toDisplayString(f.columnComment) + "：" + toDisplayString(cellText(sub.tableName, f, row)), 1))
                }), 128))
              ]),
              createVNode(_component_van_icon, {
                name: "arrow",
                class: "lc-list-arrow"
              })
            ], 10, _hoisted_17))
          }), 128)),
          (!(subState[sub.tableName].rows || []).length && !subState[sub.tableName].loading)
            ? (openBlock(), createElementBlock("div", _hoisted_20, "暂无数据"))
            : createCommentVNode("", true)
        ]),
        (hasMore(sub))
          ? (openBlock(), createElementBlock("div", _hoisted_21, [
              createVNode(_component_van_button, {
                size: "small",
                plain: "",
                type: "primary",
                loading: subState[sub.tableName].loading,
                onClick: $event => (loadSubMore(sub))
              }, {
                default: withCtx(() => [
                  createTextVNode(" 加载更多（" + toDisplayString(subState[sub.tableName].page) + "/" + toDisplayString(totalPages(sub)) + "） ", 1)
                ]),
                _: 2
              }, 1032, ["loading", "onClick"])
            ]))
          : createCommentVNode("", true)
      ], 512)), [
        [vShow, activeNode.value === sub.tableName]
      ])
    }), 128)),
    (openBlock(true), createElementBlock(Fragment, null, renderList(oneToOneSubs.value, (sub) => {
      return withDirectives((openBlock(), createElementBlock("div", {
        key: 'o2o-' + sub.tableName,
        class: "lc-card"
      }, [
        createElementVNode("div", _hoisted_22, [
          createVNode(_component_van_icon, {
            name: "link-o",
            color: "#3b82f6"
          }),
          createElementVNode("span", null, toDisplayString(sub.moduleName), 1)
        ]),
        _cache[16] || (_cache[16] = createElementVNode("div", { class: "lc-muted" }, "一对一关联数据在独立表单页中维护。", -1)),
        createElementVNode("div", _hoisted_23, [
          createVNode(_component_van_button, {
            size: "small",
            type: "primary",
            loading: o2oLoading[sub.tableName],
            onClick: $event => (openOneToOne(sub))
          }, {
            default: withCtx(() => [
              createTextVNode("打开" + toDisplayString(sub.moduleName), 1)
            ]),
            _: 2
          }, 1032, ["loading", "onClick"])
        ])
      ])), [
        [vShow, activeNode.value === sub.tableName]
      ])
    }), 128)),
    lrEnabled
      ? withDirectives((openBlock(), createElementBlock("div", _hoisted_24, [
          createElementVNode("div", _hoisted_25, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(leftState.rows, (row) => {
              return (openBlock(), createElementBlock("div", {
                key: row.id,
                class: normalizeClass(['lc-list-item', { 'is-selected': String(selectedRowId['lr_left']) === String(row.id) }]),
                onClick: $event => (onLeftRowClick(row))
              }, [
                createElementVNode("div", _hoisted_27, [
                  createElementVNode("div", _hoisted_28, toDisplayString(cellText(unref(leftTableName), (unref(lr).leftColumns || [])[0], row)), 1),
                  (openBlock(true), createElementBlock(Fragment, null, renderList((unref(lr).leftColumns || []).slice(1, 3), (f) => {
                    return (openBlock(), createElementBlock("div", {
                      key: f.columnName,
                      class: "lc-list-sub"
                    }, toDisplayString(f.columnComment) + "：" + toDisplayString(cellText(unref(leftTableName), f, row)), 1))
                  }), 128))
                ]),
                createVNode(_component_van_icon, {
                  name: "arrow",
                  class: "lc-list-arrow"
                })
              ], 10, _hoisted_26))
            }), 128)),
            (!(leftState.rows || []).length && !leftState.loading)
              ? (openBlock(), createElementBlock("div", _hoisted_29, "暂无数据"))
              : createCommentVNode("", true)
          ]),
          (leftState.total > leftState.rows.length)
            ? (openBlock(), createElementBlock("div", _hoisted_30, [
                createVNode(_component_van_button, {
                  size: "small",
                  plain: "",
                  type: "primary",
                  loading: leftState.loading,
                  onClick: _cache[4] || (_cache[4] = $event => (loadLeftMore()))
                }, {
                  default: withCtx(() => [
                    createTextVNode(" 加载更多（" + toDisplayString(leftState.page) + "/" + toDisplayString(Math.max(1, Math.ceil(leftState.total / PAGE_SIZE))) + "） ", 1)
                  ]),
                  _: 1
                }, 8, ["loading"])
              ]))
            : createCommentVNode("", true),
          (unref(lr).rightTableName)
            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_31, [
                  createVNode(_component_van_icon, {
                    name: "apps-o",
                    color: "#3b82f6"
                  }),
                  createElementVNode("span", null, toDisplayString(unref(lr).rightModuleName || unref(lr).leftModuleName), 1)
                ]),
                createElementVNode("div", _hoisted_32, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(rightState.rows, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.id,
                      class: "lc-list-item",
                      onClick: $event => (openForm(unref(lr).rightTableName, row.id, 'view'))
                    }, [
                      createElementVNode("div", _hoisted_34, [
                        createElementVNode("div", _hoisted_35, toDisplayString(cellText(unref(lr).rightTableName, (unref(lr).rightColumns || [])[0], row)), 1)
                      ]),
                      createVNode(_component_van_icon, {
                        name: "arrow",
                        class: "lc-list-arrow"
                      })
                    ], 8, _hoisted_33))
                  }), 128)),
                  (!(rightState.rows || []).length)
                    ? (openBlock(), createElementBlock("div", _hoisted_36, toDisplayString(selectedRowId['lr_left'] ? '暂无数据' : '请先选择左侧数据'), 1))
                    : createCommentVNode("", true)
                ])
              ], 64))
            : createCommentVNode("", true)
        ], 512)), [
          [vShow, activeNode.value === 'lr_panel']
        ])
      : createCommentVNode("", true),
    createVNode(_component_van_popup, {
      show: filterOpen.value,
      "onUpdate:show": _cache[6] || (_cache[6] = $event => ((filterOpen).value = $event)),
      position: "bottom",
      round: "",
      style: { maxHeight: '80%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_37, [
          createElementVNode("div", _hoisted_38, [
            _cache[17] || (_cache[17] = createElementVNode("span", null, "筛选条件", -1)),
            createVNode(_component_van_icon, {
              name: "cross",
              onClick: _cache[5] || (_cache[5] = $event => (filterOpen.value = false))
            })
          ]),
          createElementVNode("div", _hoisted_39, [
            createVNode(_component_van_cell_group, { inset: "" }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(filterFields.value, (f) => {
                  return (openBlock(), createElementBlock(Fragment, {
                    key: f.columnName
                  }, [
                    (isDateField(f) || isPickerField(f))
                      ? (openBlock(), createBlock(_component_van_field, {
                          key: 0,
                          "model-value": filterFieldText(f),
                          readonly: "",
                          "is-link": "",
                          label: f.columnComment,
                          placeholder: '请选择' + f.columnComment,
                          onClick: $event => (openFilterPicker(f))
                        }, null, 8, ["model-value", "label", "placeholder", "onClick"]))
                      : (openBlock(), createBlock(_component_van_field, {
                          key: 1,
                          "model-value": currentQuery()[f.columnName] || '',
                          label: f.columnComment,
                          placeholder: '请输入' + f.columnComment,
                          clearable: "",
                          "onUpdate:modelValue": (val) => setQueryField(f.columnName, val)
                        }, null, 8, ["model-value", "label", "placeholder", "onUpdate:modelValue"]))
                  ], 64))
                }), 128))
              ]),
              _: 1
            })
          ]),
          createElementVNode("div", _hoisted_40, [
            createVNode(_component_van_button, {
              size: "small",
              onClick: resetFilter
            }, {
              default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              size: "small",
              type: "primary",
              onClick: confirmFilter
            }, {
              default: withCtx(() => [...(_cache[19] || (_cache[19] = [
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
      show: filterPickerOpen.value,
      "onUpdate:show": _cache[10] || (_cache[10] = $event => ((filterPickerOpen).value = $event)),
      position: "bottom",
      round: ""
    }, {
      default: withCtx(() => [
        (filterPickerField.value && !isDateField(filterPickerField.value))
          ? (openBlock(), createBlock(_component_van_picker, {
              key: 0,
              columns: filterPickerColumns.value,
              title: '选择' + (filterPickerField.value.columnComment || ''),
              onConfirm: onFilterPickerConfirm,
              onCancel: _cache[7] || (_cache[7] = $event => (filterPickerOpen.value = false))
            }, null, 8, ["columns", "title"]))
          : (filterPickerField.value)
            ? (openBlock(), createBlock(_component_van_date_picker, {
                key: 1,
                modelValue: filterDateValue.value,
                "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((filterDateValue).value = $event)),
                title: '选择' + (filterPickerField.value.columnComment || ''),
                onConfirm: onFilterDateConfirm,
                onCancel: _cache[9] || (_cache[9] = $event => (filterPickerOpen.value = false))
              }, null, 8, ["modelValue", "title"]))
            : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["show"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-88f9e0f1"]]);

export { Page, Page as default };
