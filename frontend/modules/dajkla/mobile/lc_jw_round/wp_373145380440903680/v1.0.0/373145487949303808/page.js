const { ref, reactive, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, withDirectives, createElementVNode, normalizeStyle, createVNode, createBlock, withCtx, createTextVNode, vShow, withKeys  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};
import * as vant from '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-page lc-work-portal" };
const _hoisted_2 = {
  key: 0,
  class: "lc-tabbar-scroll"
};
const _hoisted_3 = ["onClick"];
const _hoisted_4 = {
  key: 0,
  class: "lc-grid"
};
const _hoisted_5 = ["onClick"];
const _hoisted_6 = { class: "lc-grid-name" };
const _hoisted_7 = { class: "lc-card" };
const _hoisted_8 = { class: "lc-title" };
const _hoisted_9 = {
  key: 0,
  class: "wp-search-row"
};
const _hoisted_10 = {
  key: 1,
  class: "wp-btn-row"
};
const _hoisted_11 = {
  key: 2,
  class: "wp-card-grid"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "wp-card-item-title" };
const _hoisted_14 = { class: "lc-list-sub" };
const _hoisted_15 = {
  key: 3,
  class: "lc-list"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "lc-list-main" };
const _hoisted_18 = { class: "lc-list-title" };
const _hoisted_19 = { class: "lc-list-sub" };
const _hoisted_20 = {
  key: 0,
  class: "wp-sub-tags"
};
const _hoisted_21 = {
  key: 0,
  class: "lc-empty"
};
const _hoisted_22 = {
  key: 4,
  class: "lc-action-bar"
};
const _hoisted_23 = {
  key: 5,
  class: "wp-more"
};
const _hoisted_24 = {
  key: 1,
  class: "lc-muted"
};
const _hoisted_25 = { class: "lc-sheet" };
const _hoisted_26 = { class: "lc-sheet-head" };
const _hoisted_27 = { class: "lc-sheet-body" };
const _hoisted_28 = { class: "lc-action-bar" };
const _hoisted_29 = { class: "lc-sheet" };
const _hoisted_30 = { class: "lc-sheet-head" };
const _hoisted_31 = { class: "lc-sheet-body" };
const _hoisted_32 = { class: "lc-action-bar" };
const keywordFieldName = "round_no";
const keywordPlaceholder = "搜索轮次编号";

// 主模块数据选中行（按阶段记录，单选）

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


const router = useRouter();
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const activeStage = ref("373145380440903681");
const portalConfig = ref({"portalName":"选课与成绩通用工作门户","mainTableName":"lc_jw_round","mainModelName":"选课轮次","mainModelId":"373144967910133760","listFields":[{"columnName":"round_no","columnComment":"轮次编号","componentType":"input","optionType":null,"options":null},{"columnName":"round_name","columnComment":"轮次名称","componentType":"input","optionType":null,"options":null},{"columnName":"term","columnComment":"学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"},{"columnName":"round_type","columnComment":"选课类型","componentType":"select","optionType":"text","options":"初选:初选,补选:补选,退选:退选"},{"columnName":"start_time","columnComment":"开始时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"end_time","columnComment":"结束时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"max_count","columnComment":"最大选课门数","componentType":"input-number","optionType":null,"options":null},{"columnName":"grades","columnComment":"面向年级","componentType":"input","optionType":null,"options":null},{"columnName":"round_status","columnComment":"轮次状态","componentType":"select","optionType":"text","options":"未开始:未开始,进行中:进行中,已结束:已结束"}],"queryFields":[{"columnName":"round_no","columnComment":"轮次编号","componentType":"input","optionType":null,"options":null},{"columnName":"term","columnComment":"学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"},{"columnName":"round_type","columnComment":"选课类型","componentType":"select","optionType":"text","options":"初选:初选,补选:补选,退选:退选"}],"firstSelectField":{"columnName":"term","columnComment":"学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"},"bizStages":[{"id":"373145380440903681","stageName":"选课轮次与学生选课","mainQueryCondition":"","orderNum":1,"showMainPagination":"1","showMainQuery":"1","mainCardColumns":"2","mainButtons":["add","edit","export"],"mainListStyle":"card","subLinkType":"0","workbenchPageId":null,"workbenchRoute":null,"workbenches":[],"serviceCode":"api_wp_373145380440903680_biz_373145380440903681","subModels":[{"id":"373144967910133760","tableName":"lc_jw_round","moduleName":"选课轮次","countField":"wp_cnt_373144967910133760","columns":[{"columnName":"round_no","columnComment":"轮次编号","componentType":"input","optionType":null,"options":null},{"columnName":"round_name","columnComment":"轮次名称","componentType":"input","optionType":null,"options":null},{"columnName":"term","columnComment":"学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"},{"columnName":"round_type","columnComment":"选课类型","componentType":"select","optionType":"text","options":"初选:初选,补选:补选,退选:退选"},{"columnName":"start_time","columnComment":"开始时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"end_time","columnComment":"结束时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"max_count","columnComment":"最大选课门数","componentType":"input-number","optionType":null,"options":null},{"columnName":"grades","columnComment":"面向年级","componentType":"input","optionType":null,"options":null},{"columnName":"round_status","columnComment":"轮次状态","componentType":"select","optionType":"text","options":"未开始:未开始,进行中:进行中,已结束:已结束"}],"queryFields":[{"columnName":"round_no","columnComment":"轮次编号","componentType":"input","optionType":null,"options":null},{"columnName":"term","columnComment":"学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"},{"columnName":"round_type","columnComment":"选课类型","componentType":"select","optionType":"text","options":"初选:初选,补选:补选,退选:退选"}],"listServiceCode":""},{"id":"373144968350535680","tableName":"lc_jw_enroll","moduleName":"学生选课","countField":"wp_cnt_373144968350535680","columns":[{"columnName":"enroll_no","columnComment":"选课编号","componentType":"input","optionType":null,"options":null},{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","optionType":null,"options":null},{"columnName":"course_no","columnComment":"课程代码","componentType":"input","optionType":null,"options":null},{"columnName":"course_name","columnComment":"课程名称","componentType":"input","optionType":null,"options":null},{"columnName":"teacher_name","columnComment":"任课教师","componentType":"input","optionType":null,"options":null},{"columnName":"term","columnComment":"学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"},{"columnName":"credit","columnComment":"学分","componentType":"input-number","optionType":null,"options":null},{"columnName":"enroll_time","columnComment":"选课时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"enroll_status","columnComment":"选课状态","componentType":"select","optionType":"text","options":"已选:已选,已退:已退,待审核:待审核"}],"queryFields":[{"columnName":"enroll_no","columnComment":"选课编号","componentType":"input","optionType":null,"options":null},{"columnName":"term","columnComment":"学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"},{"columnName":"enroll_status","columnComment":"选课状态","componentType":"select","optionType":"text","options":"已选:已选,已退:已退,待审核:待审核"}],"listServiceCode":""}],"otherModels":[]},{"id":"373145380445097984","stageName":"成绩录入与补考重修","mainQueryCondition":"","orderNum":2,"showMainPagination":"1","showMainQuery":"1","mainCardColumns":"2","mainButtons":["add","edit","export"],"mainListStyle":"card","subLinkType":"0","workbenchPageId":null,"workbenchRoute":null,"workbenches":[],"serviceCode":"api_wp_373145380440903680_biz_373145380445097984","subModels":[{"id":"373144968782548992","tableName":"lc_jw_score","moduleName":"成绩录入","countField":"wp_cnt_373144968782548992","columns":[{"columnName":"score_no","columnComment":"成绩编号","componentType":"input","optionType":null,"options":null},{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","optionType":null,"options":null},{"columnName":"course_name","columnComment":"课程名称","componentType":"input","optionType":null,"options":null},{"columnName":"class_name","columnComment":"班级","componentType":"input","optionType":null,"options":null},{"columnName":"daily_score","columnComment":"平时成绩","componentType":"input-number","optionType":null,"options":null},{"columnName":"final_score","columnComment":"期末成绩","componentType":"input-number","optionType":null,"options":null},{"columnName":"total_score","columnComment":"总评成绩","componentType":"input-number","optionType":null,"options":null},{"columnName":"grade_point","columnComment":"绩点","componentType":"input-number","optionType":null,"options":null},{"columnName":"teacher_name","columnComment":"录入教师","componentType":"input","optionType":null,"options":null},{"columnName":"input_time","columnComment":"录入时间","componentType":"datetime","optionType":null,"options":null},{"columnName":"score_status","columnComment":"成绩状态","componentType":"select","optionType":"text","options":"待提交:待提交,已提交:已提交,已锁定:已锁定"}],"queryFields":[{"columnName":"score_no","columnComment":"成绩编号","componentType":"input","optionType":null,"options":null},{"columnName":"score_status","columnComment":"成绩状态","componentType":"select","optionType":"text","options":"待提交:待提交,已提交:已提交,已锁定:已锁定"}],"listServiceCode":""},{"id":"373144969189396480","tableName":"lc_jw_retake","moduleName":"补考重修","countField":"wp_cnt_373144969189396480","columns":[{"columnName":"retake_no","columnComment":"申请单号","componentType":"input","optionType":null,"options":null},{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","optionType":null,"options":null},{"columnName":"course_name","columnComment":"课程名称","componentType":"input","optionType":null,"options":null},{"columnName":"retake_type","columnComment":"申请类型","componentType":"select","optionType":"text","options":"补考:补考,重修:重修"},{"columnName":"origin_score","columnComment":"原成绩","componentType":"input-number","optionType":null,"options":null},{"columnName":"term","columnComment":"申请学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"},{"columnName":"phone","columnComment":"联系电话","componentType":"input","optionType":null,"options":null}],"queryFields":[{"columnName":"retake_no","columnComment":"申请单号","componentType":"input","optionType":null,"options":null},{"columnName":"retake_type","columnComment":"申请类型","componentType":"select","optionType":"text","options":"补考:补考,重修:重修"},{"columnName":"term","columnComment":"申请学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"}],"listServiceCode":""}],"otherModels":[]},{"id":"373145380445097985","stageName":"学分认定与学业预警","mainQueryCondition":"","orderNum":3,"showMainPagination":"1","showMainQuery":"1","mainCardColumns":"2","mainButtons":["add","edit","export"],"mainListStyle":"card","subLinkType":"0","workbenchPageId":null,"workbenchRoute":null,"workbenches":[],"serviceCode":"api_wp_373145380440903680_biz_373145380445097985","subModels":[{"id":"373144969633992704","tableName":"lc_jw_credit","moduleName":"学分认定","countField":"wp_cnt_373144969633992704","columns":[{"columnName":"credit_no","columnComment":"认定单号","componentType":"input","optionType":null,"options":null},{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","optionType":null,"options":null},{"columnName":"credit_type","columnComment":"认定类型","componentType":"select","optionType":"text","options":"转专业认定:转专业认定,校外课程认定:校外课程认定,创新创业认定:创新创业认定,竞赛获奖认定:竞赛获奖认定"},{"columnName":"course_name","columnComment":"课程名称","componentType":"input","optionType":null,"options":null},{"columnName":"credit","columnComment":"认定学分","componentType":"input-number","optionType":null,"options":null},{"columnName":"credit_result","columnComment":"认定结果","componentType":"select","optionType":"text","options":"待认定:待认定,认定通过:认定通过,认定不通过:认定不通过"}],"queryFields":[{"columnName":"credit_no","columnComment":"认定单号","componentType":"input","optionType":null,"options":null},{"columnName":"credit_type","columnComment":"认定类型","componentType":"select","optionType":"text","options":"转专业认定:转专业认定,校外课程认定:校外课程认定,创新创业认定:创新创业认定,竞赛获奖认定:竞赛获奖认定"},{"columnName":"credit_result","columnComment":"认定结果","componentType":"select","optionType":"text","options":"待认定:待认定,认定通过:认定通过,认定不通过:认定不通过"}],"listServiceCode":""},{"id":"373144970091171840","tableName":"lc_jw_warning","moduleName":"学业预警","countField":"wp_cnt_373144970091171840","columns":[{"columnName":"warning_no","columnComment":"预警编号","componentType":"input","optionType":null,"options":null},{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","optionType":null,"options":null},{"columnName":"class_name","columnComment":"班级","componentType":"input","optionType":null,"options":null},{"columnName":"warning_level","columnComment":"预警等级","componentType":"select","optionType":"text","options":"蓝色预警:蓝色预警,黄色预警:黄色预警,红色预警:红色预警"},{"columnName":"fail_count","columnComment":"不及格门数","componentType":"input-number","optionType":null,"options":null},{"columnName":"earned_credit","columnComment":"已修学分","componentType":"input-number","optionType":null,"options":null},{"columnName":"term","columnComment":"预警学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"},{"columnName":"handle_status","columnComment":"处理状态","componentType":"select","optionType":"text","options":"待处理:待处理,已约谈:已约谈,已解除:已解除"}],"queryFields":[{"columnName":"warning_no","columnComment":"预警编号","componentType":"input","optionType":null,"options":null},{"columnName":"warning_level","columnComment":"预警等级","componentType":"select","optionType":"text","options":"蓝色预警:蓝色预警,黄色预警:黄色预警,红色预警:红色预警"},{"columnName":"term","columnComment":"预警学期","componentType":"select","optionType":"text","options":"2025-2026-1:2025-2026-1,2025-2026-2:2025-2026-2,2026-2027-1:2026-2027-1,2026-2027-2:2026-2027-2"}],"listServiceCode":""}],"otherModels":[]}],"servicePrefix":"api_wp_373145380440903680"});
const cardData = reactive({});
const cardLoading = reactive({});
const cardPagination = reactive({});
const cardQuery = reactive({});
const firstSelectOptions = ref([]);
const queryFieldOptions = reactive({});
const pickerColumns = reactive({});
const statsGradients = ["linear-gradient(135deg, #667eea 0%, #764ba2 100%)","linear-gradient(135deg, #f093fb 0%, #f5576c 100%)","linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)","linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"];

// 查询条件：与电脑版一致，最多 2 个
const visibleQueryFields = computed(() => (portalConfig.value.queryFields || []).slice(0, 2));
const selectedRowId = reactive({});

// 抽屉 / 弹层状态
const filterSheetOpen = ref(false);
const exportSheetOpen = ref(false);
const exportStageId = ref('');
const importSheetOpen = ref(false);
const importLoading = ref(false);
const importFiles = ref([]);
const importFile = ref(null);
const importStageId = ref('');
const exportActions = [
  { name: '导出所选', value: 'selected' },
  { name: '导出全部', value: 'all' }
];

const showTermPicker = ref(false);

/** 主模块按钮配置（与电脑版 mainButtons 取值一致） */
const MAIN_BUTTONS = [{"key":"add","label":"添加","icon":"plus","type":"primary"},{"key":"edit","label":"修改","icon":"edit","type":"success"},{"key":"delete","label":"删除","icon":"delete-o","type":"danger"},{"key":"import","label":"导入","icon":"down","type":"primary"},{"key":"export","label":"导出","icon":"upgrade","type":"warning"}];

function currentStageConfig() {
  return (portalConfig.value.bizStages || []).find(s => String(s.id) === String(activeStage.value))
}
function activeStageObj() {
  return currentStageConfig()
}
function switchStage(id) {
  activeStage.value = id;
}

/* ===== 主模块按钮 ===== */
function hasMainButton(stage, key) {
  const buttons = Array.isArray(stage?.mainButtons) ? stage.mainButtons : [];
  return buttons.includes(key)
}
function hasMainButtons(stage) {
  return mainButtonList(stage).length > 0
}
function mainButtonList(stage) {
  return MAIN_BUTTONS.filter(b => hasMainButton(stage, b.key)).map(b => ({
    key: b.key,
    label: b.label,
    icon: b.icon,
    type: b.type,
    needSelect: b.key === 'edit' || b.key === 'delete'
  }))
}
function handleMainButton(stage, key) {
  if (key === 'add') {
    openMainForm(stage, 'add');
  } else if (key === 'edit') {
    openMainForm(stage, 'edit');
  } else if (key === 'delete') {
    handleMainDelete(stage);
  } else if (key === 'import') {
    openImportSheet(stage);
  }
}

/* ===== 选中行 ===== */
function selectedIdOf(stage) {
  return stage ? (selectedRowId[stage.id] || '') : ''
}
function selectedRowOf(stage) {
  if (!stage) return null
  const id = selectedRowId[stage.id];
  if (id === undefined || id === null || id === '') return null
  return (cardData[stage.id] || []).find(r => String(r.id) === String(id)) || null
}
function isMainRowSelected(stage, row) {
  if (!stage || !row || row.id === undefined || row.id === null) return false
  return String(selectedRowId[stage.id] || '') === String(row.id)
}
function selectMainRow(stage, row) {
  if (!stage) return
  const id = row && row.id !== undefined && row.id !== null ? row.id : '';
  selectedRowId[stage.id] = String(selectedRowId[stage.id] || '') === String(id) ? '' : id;
}

/* ===== 查询状态与数据加载 ===== */
function ensurePagination(stage) {
  if (!cardPagination[stage.id]) {
    cardPagination[stage.id] = { pageNum: 1, pageSize: 10, total: 0, loaded: 0 };
  }
  return cardPagination[stage.id]
}
function ensureCardQuery(stage) {
  if (!cardQuery[stage.id]) {
    cardQuery[stage.id] = {};
    for (const f of visibleQueryFields.value) {
      cardQuery[stage.id][f.columnName] = '';
    }
  }
  return cardQuery[stage.id]
}
(portalConfig.value.bizStages || []).forEach(s => ensureCardQuery(s));

function setQueryField(columnName, value) {
  const stage = currentStageConfig();
  if (!stage) return
  ensureCardQuery(stage);
  cardQuery[stage.id][columnName] = value;
}
function pickerLabel(columnName) {
  const stage = currentStageConfig();
  const raw = stage && cardQuery[stage.id] ? cardQuery[stage.id][columnName] : '';
  if (raw === '' || raw === undefined || raw === null) return ''
  return getLabel(queryFieldOptions[columnName] || [], raw)
}
function hasMoreOf(stage) {
  if (!stage) return false
  const pg = cardPagination[stage.id];
  if (!pg) return false
  return pg.loaded < pg.total
}
function searchBizCards(stage) {
  const pg = stage ? cardPagination[stage.id] : null;
  if (pg) pg.pageNum = 1;
  loadBizCards(stage, false);
}
function resetBizQuery(stage) {
  if (!stage) return
  const q = ensureCardQuery(stage);
  for (const k of Object.keys(q)) q[k] = '';
  searchBizCards(stage);
}
function openFilterSheet(stage) {
  if (stage) ensureCardQuery(stage);
  filterSheetOpen.value = true;
}
function confirmFilter(stage) {
  filterSheetOpen.value = false;
  searchBizCards(stage);
}
function loadMore(stage) {
  const pg = stage ? cardPagination[stage.id] : null;
  if (!pg) return
  pg.pageNum += 1;
  loadBizCards(stage, true);
}
async function loadBizCards(stage, append) {
  if (!stage) return
  if (stage.showMainQuery === '1') ensureCardQuery(stage);
  cardLoading[stage.id] = true;
  try {
    const pg = ensurePagination(stage);
    const params = stage.showMainPagination === '1' ? { pageNum: pg.pageNum, pageSize: pg.pageSize } : {};
    if (stage.showMainQuery === '1') {
      const q = cardQuery[stage.id] || {};
      Object.keys(q).forEach(k => {
        if (q[k] !== '' && q[k] !== undefined && q[k] !== null) params[k] = q[k];
      });
    }
    const res = await request({ url: '/api/lc/data-service/' + stage.serviceCode, method: 'get', params });
    const normalized = normalizePortalListResult(res);
    if (append) {
      cardData[stage.id] = (cardData[stage.id] || []).concat(normalized.rows);
    } else {
      cardData[stage.id] = normalized.rows;
    }
    pg.loaded = (cardData[stage.id] || []).length;
    pg.total = stage.showMainPagination === '1' ? normalized.total : pg.loaded;
  } catch (e) {
    console.error('加载业务阶段数据失败', e);
    if (!append) cardData[stage.id] = [];
  } finally {
    cardLoading[stage.id] = false;
  }
}

function normalizePortalListResult(res) {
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

/* ===== 展示辅助 ===== */
function getCardTitleField() {
  const fields = portalConfig.value.listFields || [];
  const sel = portalConfig.value.firstSelectField?.columnName;
  return fields.find(f => f.columnName !== sel) || fields[0] || null
}
function getCardTitle(row) {
  const f = getCardTitleField();
  if (!f || !row) return '—'
  const v = row[f.columnName];
  return v === null || v === undefined || v === '' ? '—' : v
}
function getSubCount(row, sm) {
  if (!row || !sm) return 0
  const field = sm.countField || ('wp_cnt_' + sm.id);
  return Number(row[field] || 0)
}
function calcProgress(row, stage) {
  const subs = stage.subModels || [];
  if (!subs.length) return 0
  let filled = 0;
  for (const sm of subs) {
    if (getSubCount(row, sm) > 0) filled++;
  }
  return Math.round((filled / subs.length) * 100)
}
function parseTextOptions(text) {
  if (!text) return []
  try {
    const parsed = JSON.parse(text);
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
  return String(text).split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label, text: label }
  }).filter(o => o.id !== '' || o.label !== '')
}
function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  const hit = options.find(o => String(o.id ?? o.value) === String(value));
  return hit ? (hit.name || hit.label || value) : value
}
function formatFirstSelect(row) {
  const field = portalConfig.value.firstSelectField;
  if (!field || !row) return '—'
  const raw = row[field.columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  const nameVal = row[field.columnName + 'Name'];
  if (nameVal !== null && nameVal !== undefined && nameVal !== '') return nameVal
  const label = getLabel(firstSelectOptions.value || [], raw);
  return label === null || label === undefined || label === '' ? String(raw) : label
}

/* ===== 选项加载 ===== */
async function loadFirstSelectOptions() {
  const field = portalConfig.value.firstSelectField;
  if (!field?.columnName) {
    firstSelectOptions.value = [];
    return
  }
  const optionType = String(field.optionType || '').trim().toLowerCase();
  if (optionType === 'text') {
    firstSelectOptions.value = parseTextOptions(field.options || '');
    return
  }
  try {
    const tableName = portalConfig.value.mainTableName;
    const data = await metadataStore.getCategoryTree(tableName + '_' + field.columnName, appId.value);
    const ct = field.componentType || '';
    firstSelectOptions.value = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes(ct)
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    firstSelectOptions.value = [];
  }
}
async function loadQueryFieldOptions() {
  const tableName = portalConfig.value.mainTableName;
  for (const f of visibleQueryFields.value) {
    if (!f?.columnName) continue
    if (!isPickerField(f)) continue
    const optionType = String(f.optionType || '').trim().toLowerCase();
    if (optionType === 'text') {
      const opts = parseTextOptions(f.options || '');
      queryFieldOptions[f.columnName] = opts;
      pickerColumns[f.columnName] = opts.map(o => ({ text: o.name || o.label, value: o.id }));
      continue
    }
    try {
      const data = await metadataStore.getCategoryTree(tableName + '_' + f.columnName, appId.value);
      const ct = f.componentType || '';
      const opts = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes(ct)
        ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
        : (data || []);
      queryFieldOptions[f.columnName] = opts;
      pickerColumns[f.columnName] = opts.map(o => ({ text: o.name || o.label, value: o.id }));
    } catch (e) {
      queryFieldOptions[f.columnName] = [];
      pickerColumns[f.columnName] = [];
    }
  }
}
function isPickerField(f) {
  return ["select","radio","checkbox","checkbox-group","transfer","select-multiple","dept"].includes(f?.componentType || '')
    || f?.componentType === 'cascader' || f?.componentType === 'tree-select'
}

/* ===== 添加 / 修改：跳转主模块表单页 ===== */
function openMainForm(stage, mode) {
  const isEdit = mode === 'edit';
  const id = isEdit ? selectedIdOf(stage) : '';
  if (isEdit && !id) {
    vant.showToast('请先选择一条数据');
    return
  }
  const path = '/dynamic/' + portalConfig.value.mainTableName + '/form';
  router.push(id ? { path, query: { id, mode: 'edit' } } : { path, query: { mode: 'add' } });
}
function handleMainDelete(stage) {
  const id = selectedIdOf(stage);
  if (!id) {
    vant.showToast('请先选择一条数据');
    return
  }
  vant.showConfirmDialog({ title: '提示', message: '是否确认删除选中的数据项？' })
    .then(() => request({ url: '/lowCode/data/' + portalConfig.value.mainTableName + '/' + id, method: 'delete' }))
    .then(() => {
      vant.showToast('删除成功');
      if (stage) selectedRowId[stage.id] = '';
      searchBizCards(stage);
    })
    .catch(() => {});
}

/* ===== 导入 / 导出 ===== */
function buildMainDataUrl(subPath, query) {
  const params = new URLSearchParams();
  Object.entries(query || {}).forEach(([key, val]) => {
    if (key === 'pageNum' || key === 'pageSize') return
    if (val !== undefined && val !== null && val !== '') params.set(key, val);
  });
  const qs = params.toString();
  const path = '/lowCode/data/' + portalConfig.value.mainTableName + subPath + (qs ? '?' + qs : '');
  return typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path
}
function openExportSheet(stage) {
  exportStageId.value = stage ? stage.id : '';
  exportSheetOpen.value = true;
}
function onExportSelect(action) {
  const stage = (portalConfig.value.bizStages || []).find(s => String(s.id) === String(exportStageId.value));
  if (!stage) return
  const query = Object.assign({}, cardQuery[stage.id] || {});
  if (action.value === 'selected') {
    const id = selectedIdOf(stage);
    if (!id) {
      vant.showToast('请先选择要导出的数据');
      return
    }
    query.ids = id;
  }
  window.open(buildMainDataUrl('/export', query), '_blank');
}
function openImportSheet(stage) {
  importStageId.value = stage ? stage.id : '';
  importFile.value = null;
  importFiles.value = [];
  importSheetOpen.value = true;
}
function downloadMainTemplate() {
  window.open(buildMainDataUrl('/importTemplate'), '_blank');
}
function onImportFileRead(file) {
  importFile.value = file?.file || null;
}
async function handleMainImportSubmit() {
  if (!importFile.value) {
    vant.showToast('请选择文件');
    return
  }
  importLoading.value = true;
  try {
    const formData = new FormData();
    formData.append('file', importFile.value);
    const res = await request({
      url: '/lowCode/data/' + portalConfig.value.mainTableName + '/import',
      method: 'post',
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    if (res.code === 200) {
      vant.showToast('导入成功');
      importSheetOpen.value = false;
      const stage = (portalConfig.value.bizStages || []).find(s => String(s.id) === String(importStageId.value));
      if (stage) searchBizCards(stage);
    } else {
      vant.showToast(res.msg || '导入失败');
    }
  } catch (e) {
    vant.showToast('导入失败');
  } finally {
    importLoading.value = false;
  }
}

/* ===== 关联模块 / 子模块 / 工作台 ===== */
function openModuleListPage(m) {
  if (!m?.tableName) return
  router.push('/dynamic/' + m.tableName + '/list');
}
function openWorkbench(stage, row) {
  if (!row?.id) return
  if (!stage?.workbenchRoute) {
    vant.showToast('请先为该业务阶段配置工作台页面');
    return
  }
  router.push({ path: stage.workbenchRoute, query: { id: row.id } });
}
function openSubModule(stage, subModel, row) {
  if (!subModel || !row?.id) return
  if (!stage?.workbenchRoute) {
    vant.showToast('请先为该业务阶段配置工作台页面');
    return
  }
  const node = subModel.tableName || subModel.moduleName;
  if (!node) {
    vant.showToast('子模块信息不完整，无法打开工作台页签');
    return
  }
  const query = { id: row.id, node };
  if (String(stage.subLinkType) === '1') query.only = '1';
  router.push({ path: stage.workbenchRoute, query });
}

watch(activeStage, (val) => {
  const stage = (portalConfig.value.bizStages || []).find(s => String(s.id) === String(val));
  if (stage) loadBizCards(stage, false);
});

onMounted(async () => {
  await Promise.all([loadFirstSelectOptions(), loadQueryFieldOptions()]);
  const stage = currentStageConfig();
  if (stage) loadBizCards(stage, false);
});

return (_ctx, _cache) => {
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_progress = resolveComponent("van-progress");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_action_sheet = resolveComponent("van-action-sheet");
  const _component_van_uploader = resolveComponent("van-uploader");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    ((portalConfig.value.bizStages || []).length)
      ? (openBlock(), createElementBlock("div", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList((portalConfig.value.bizStages || []), (s) => {
            return (openBlock(), createElementBlock("div", {
              key: s.id,
              class: normalizeClass(['lc-tab', { 'is-active': String(activeStage.value) === String(s.id) }]),
              onClick: $event => (switchStage(s.id))
            }, toDisplayString(s.stageName), 11, _hoisted_3))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (openBlock(true), createElementBlock(Fragment, null, renderList((portalConfig.value.bizStages || []), (s) => {
      return withDirectives((openBlock(), createElementBlock("div", {
        key: 'biz-' + s.id
      }, [
        ((s.otherModels || []).length)
          ? (openBlock(), createElementBlock("div", _hoisted_4, [
              (openBlock(true), createElementBlock(Fragment, null, renderList((s.otherModels || []), (m, idx) => {
                return (openBlock(), createElementBlock("div", {
                  key: m.id,
                  class: "lc-grid-item",
                  onClick: $event => (openModuleListPage(m))
                }, [
                  createElementVNode("div", {
                    class: "lc-grid-icon",
                    style: normalizeStyle({ background: statsGradients[idx % statsGradients.length] })
                  }, [
                    createVNode(_component_van_icon, {
                      name: "apps-o",
                      color: "#fff",
                      size: "18"
                    })
                  ], 4),
                  createElementVNode("div", _hoisted_6, toDisplayString(m.moduleName), 1)
                ], 8, _hoisted_5))
              }), 128))
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("div", _hoisted_8, [
            createVNode(_component_van_icon, {
              name: "orders-o",
              color: "#3b82f6"
            }),
            _cache[15] || (_cache[15] = createElementVNode("span", null, "选课轮次列表", -1))
          ]),
          (s.showMainQuery === '1' && visibleQueryFields.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_9, [
                (openBlock(), createBlock(_component_van_search, {
                      key: 0,
                      modelValue: cardQuery[s.id][keywordFieldName],
                      "onUpdate:modelValue": $event => ((cardQuery[s.id][keywordFieldName]) = $event),
                      placeholder: keywordPlaceholder,
                      shape: "round",
                      onSearch: $event => (searchBizCards(s)),
                      onClear: $event => (searchBizCards(s))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "onSearch", "onClear"]))
                  ,
                createVNode(_component_van_button, {
                  size: "small",
                  icon: "filter-o",
                  class: "wp-filter-btn",
                  onClick: $event => (openFilterSheet(s))
                }, {
                  default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                    createTextVNode("筛选", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]))
            : createCommentVNode("", true),
          (hasMainButtons(s))
            ? (openBlock(), createElementBlock("div", _hoisted_10, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(mainButtonList(s), (btn) => {
                  return (openBlock(), createElementBlock(Fragment, {
                    key: btn.key
                  }, [
                    (btn.key === 'export')
                      ? (openBlock(), createBlock(_component_van_button, {
                          key: 0,
                          size: "small",
                          plain: "",
                          type: "warning",
                          icon: "upgrade",
                          onClick: $event => (openExportSheet(s))
                        }, {
                          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                      : (openBlock(), createBlock(_component_van_button, {
                          key: 1,
                          size: "small",
                          plain: "",
                          type: btn.type,
                          icon: btn.icon,
                          disabled: btn.needSelect && !selectedIdOf(s),
                          onClick: $event => (handleMainButton(s, btn.key))
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(btn.label), 1)
                          ]),
                          _: 2
                        }, 1032, ["type", "icon", "disabled", "onClick"]))
                  ], 64))
                }), 128))
              ]))
            : createCommentVNode("", true),
          (s.mainListStyle !== 'table' && s.mainCardColumns === '2')
            ? (openBlock(), createElementBlock("div", _hoisted_11, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(cardData[s.id] || [], (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row.id,
                    class: normalizeClass(['wp-card-item', { 'is-selected': isMainRowSelected(s, row) }]),
                    onClick: $event => (selectMainRow(s, row))
                  }, [
                    createElementVNode("div", _hoisted_13, toDisplayString(getCardTitle(row)), 1),
                    createElementVNode("div", _hoisted_14, toDisplayString(formatFirstSelect(row)), 1)
                  ], 10, _hoisted_12))
                }), 128))
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_15, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(cardData[s.id] || [], (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row.id,
                    class: normalizeClass(['lc-list-item', { 'is-selected': isMainRowSelected(s, row) }]),
                    onClick: $event => (selectMainRow(s, row))
                  }, [
                    createElementVNode("div", _hoisted_17, [
                      createElementVNode("div", _hoisted_18, toDisplayString(getCardTitle(row)), 1),
                      createElementVNode("div", _hoisted_19, toDisplayString(formatFirstSelect(row)), 1),
                      ((s.subModels || []).length)
                        ? (openBlock(), createElementBlock("div", _hoisted_20, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(s.subModels, (sm) => {
                              return (openBlock(), createElementBlock("span", {
                                key: sm.id,
                                class: "lc-tag"
                              }, toDisplayString(sm.moduleName) + " " + toDisplayString(getSubCount(row, sm)), 1))
                            }), 128))
                          ]))
                        : createCommentVNode("", true),
                      ((s.subModels || []).length)
                        ? (openBlock(), createBlock(_component_van_progress, {
                            key: 1,
                            percentage: calcProgress(row, s),
                            "show-pivot": false,
                            "stroke-width": "6",
                            style: {"margin-top":"6px"}
                          }, null, 8, ["percentage"]))
                        : createCommentVNode("", true)
                    ]),
                    createVNode(_component_van_icon, {
                      name: "arrow",
                      class: "lc-list-arrow"
                    })
                  ], 10, _hoisted_16))
                }), 128)),
                (!(cardData[s.id] || []).length && !cardLoading[s.id])
                  ? (openBlock(), createElementBlock("div", _hoisted_21, "暂无数据"))
                  : createCommentVNode("", true)
              ])),
          (selectedRowOf(s) && ((s.subModels || []).length || s.workbenchRoute))
            ? (openBlock(), createElementBlock("div", _hoisted_22, [
                (s.workbenchRoute)
                  ? (openBlock(), createBlock(_component_van_button, {
                      key: 0,
                      size: "small",
                      type: "primary",
                      icon: "apps-o",
                      onClick: $event => (openWorkbench(s, selectedRowOf(s)))
                    }, {
                      default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                        createTextVNode("工作台", -1)
                      ]))]),
                      _: 1
                    }, 8, ["onClick"]))
                  : createCommentVNode("", true),
                (openBlock(true), createElementBlock(Fragment, null, renderList((s.subModels || []), (sm) => {
                  return (openBlock(), createBlock(_component_van_button, {
                    key: sm.id,
                    size: "small",
                    plain: "",
                    type: "primary",
                    onClick: $event => (openSubModule(s, sm, selectedRowOf(s)))
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(sm.moduleName), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"]))
                }), 128))
              ]))
            : createCommentVNode("", true),
          (s.showMainPagination === '1')
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                (hasMoreOf(s))
                  ? (openBlock(), createBlock(_component_van_button, {
                      key: 0,
                      size: "small",
                      plain: "",
                      type: "primary",
                      loading: !!cardLoading[s.id],
                      onClick: $event => (loadMore(s))
                    }, {
                      default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                        createTextVNode("加载更多", -1)
                      ]))]),
                      _: 1
                    }, 8, ["loading", "onClick"]))
                  : ((cardData[s.id] || []).length)
                    ? (openBlock(), createElementBlock("div", _hoisted_24, "已加载全部"))
                    : createCommentVNode("", true)
              ]))
            : createCommentVNode("", true)
        ])
      ])), [
        [vShow, String(activeStage.value) === String(s.id)]
      ])
    }), 128)),
    createVNode(_component_van_popup, {
      show: filterSheetOpen.value,
      "onUpdate:show": _cache[9] || (_cache[9] = $event => ((filterSheetOpen).value = $event)),
      position: "bottom",
      round: "",
      style: { maxHeight: '80%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            _cache[20] || (_cache[20] = createElementVNode("span", null, "筛选条件", -1)),
            createVNode(_component_van_icon, {
              name: "cross",
              onClick: _cache[0] || (_cache[0] = $event => (filterSheetOpen.value = false))
            })
          ]),
          createElementVNode("div", _hoisted_27, [
            createVNode(_component_van_cell_group, { inset: "" }, {
              default: withCtx(() => [
                createVNode(_component_van_field, {
                  "model-value": cardQuery[activeStage.value] ? cardQuery[activeStage.value].round_no : '',
                  label: "轮次编号",
                  placeholder: "请输入轮次编号",
                  clearable: "",
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = (val) => setQueryField('round_no', val)),
                  onKeyup: _cache[2] || (_cache[2] = withKeys($event => (confirmFilter(activeStageObj())), ["enter"]))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_field, {
                  "model-value": pickerLabel('term'),
                  readonly: "",
                  "is-link": "",
                  label: "学期",
                  placeholder: "请选择学期",
                  onClick: _cache[3] || (_cache[3] = $event => (showTermPicker.value = true))
                }, null, 8, ["model-value"]),
                createVNode(_component_van_popup, {
                  show: showTermPicker.value,
                  "onUpdate:show": _cache[6] || (_cache[6] = $event => ((showTermPicker).value = $event)),
                  position: "bottom",
                  round: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_van_picker, {
                      columns: pickerColumns['term'] || [],
                      title: "选择学期",
                      onConfirm: _cache[4] || (_cache[4] = (val) => { setQueryField('term', val.selectedValues[0]); showTermPicker.value = false; }),
                      onCancel: _cache[5] || (_cache[5] = $event => (showTermPicker.value = false))
                    }, null, 8, ["columns"])
                  ]),
                  _: 1
                }, 8, ["show"])
              ]),
              _: 1
            })
          ]),
          createElementVNode("div", _hoisted_28, [
            createVNode(_component_van_button, {
              size: "small",
              onClick: _cache[7] || (_cache[7] = $event => (resetBizQuery(activeStageObj())))
            }, {
              default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              size: "small",
              type: "primary",
              onClick: _cache[8] || (_cache[8] = $event => (confirmFilter(activeStageObj())))
            }, {
              default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            })
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_action_sheet, {
      show: exportSheetOpen.value,
      "onUpdate:show": _cache[10] || (_cache[10] = $event => ((exportSheetOpen).value = $event)),
      actions: exportActions,
      "cancel-text": "取消",
      "close-on-click-action": "",
      onSelect: onExportSelect
    }, null, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: importSheetOpen.value,
      "onUpdate:show": _cache[14] || (_cache[14] = $event => ((importSheetOpen).value = $event)),
      position: "bottom",
      round: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_29, [
          createElementVNode("div", _hoisted_30, [
            _cache[23] || (_cache[23] = createElementVNode("span", null, "数据导入", -1)),
            createVNode(_component_van_icon, {
              name: "cross",
              onClick: _cache[11] || (_cache[11] = $event => (importSheetOpen.value = false))
            })
          ]),
          createElementVNode("div", _hoisted_31, [
            _cache[26] || (_cache[26] = createElementVNode("div", { class: "wp-import-tip lc-muted" }, "先下载模板，按模板整理数据后上传 .xlsx / .xls / .csv 文件。", -1)),
            createVNode(_component_van_button, {
              size: "small",
              plain: "",
              type: "primary",
              icon: "down",
              block: "",
              onClick: downloadMainTemplate
            }, {
              default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                createTextVNode("下载模板", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_uploader, {
              modelValue: importFiles.value,
              "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((importFiles).value = $event)),
              "max-count": 1,
              accept: ".xlsx,.xls,.csv",
              "after-read": onImportFileRead,
              style: {"margin-top":"10px"}
            }, {
              default: withCtx(() => [
                createVNode(_component_van_button, {
                  size: "small",
                  icon: "plus",
                  plain: "",
                  block: ""
                }, {
                  default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                    createTextVNode("选择文件", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_32, [
            createVNode(_component_van_button, {
              size: "small",
              onClick: _cache[13] || (_cache[13] = $event => (importSheetOpen.value = false))
            }, {
              default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                createTextVNode("取消", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              size: "small",
              type: "primary",
              loading: importLoading.value,
              onClick: handleMainImportSubmit
            }, {
              default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                createTextVNode("确认导入", -1)
              ]))]),
              _: 1
            }, 8, ["loading"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c28af8ac"]]);

export { Page, Page as default };
