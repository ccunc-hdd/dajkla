const { computed, ref, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createVNode, withCtx, createElementVNode, Fragment, renderList, normalizeClass, unref, toDisplayString, withDirectives, normalizeStyle, createCommentVNode, createBlock, withKeys, createTextVNode, vShow  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "training-workbench" };
const _hoisted_2 = { class: "tab-container" };
const _hoisted_3 = ["onClick"];
const _hoisted_4 = {
  key: 0,
  class: "section-block"
};
const _hoisted_5 = { class: "section-header" };
const _hoisted_6 = { class: "stats-card-grid" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "stats-content" };
const _hoisted_9 = { class: "stats-arrow" };
const _hoisted_10 = { class: "section-block" };
const _hoisted_11 = { class: "section-header" };
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "card-header" };
const _hoisted_14 = { class: "class-name" };
const _hoisted_15 = { class: "card-body" };
const _hoisted_16 = { class: "label" };
const _hoisted_17 = { class: "value" };
const _hoisted_18 = {
  key: 0,
  class: "card-footer"
};
const _hoisted_19 = {
  key: 1,
  class: "progress-section"
};
const _hoisted_20 = { class: "progress-label" };
const _hoisted_21 = { class: "progress-value" };
const _hoisted_22 = { class: "import-area" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { DataBoard, Setting, Folder, ArrowRight, Grid, Plus, Edit, Delete, UploadFilled  } = window.ElementPlusIconsVue || {};
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
const getToken = () => { const m = document.cookie.match(/Admin-Token=([^;]+)/); return m ? decodeURIComponent(m[1]) : ((window.__HC_STORES__ && window.__HC_STORES__.user && window.__HC_STORES__.user.token) || ''); };
const uploadHeaders = computed(() => { const h = { Authorization: 'Bearer ' + getToken(), Accept: 'application/json' }; const appId = sessionStorage.getItem('App-Id'); if (appId) h['X-App-Id'] = appId; return h; });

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
const activeStage = ref("373145373797126144");
const portalConfig = ref({"portalName":"学籍与基础数据通用工作门户","mainTableName":"lc_jw_student","mainModelName":"学生学籍档案","mainModelId":"373144800377049088","listFields":[{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","optionType":null,"options":null},{"columnName":"gender","columnComment":"性别","componentType":"select","optionType":"text","options":"男:男,女:女"},{"columnName":"college","columnComment":"所属学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"major","columnComment":"专业","componentType":"input","optionType":null,"options":null},{"columnName":"class_name","columnComment":"班级","componentType":"input","optionType":null,"options":null},{"columnName":"grade","columnComment":"年级","componentType":"select","optionType":"text","options":"2023级:2023级,2024级:2024级,2025级:2025级,2026级:2026级"},{"columnName":"enroll_date","columnComment":"入学日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"student_status","columnComment":"学生状态","componentType":"select","optionType":"text","options":"在读:在读,休学:休学,退学:退学,毕业:毕业,保留学籍:保留学籍"},{"columnName":"email","columnComment":"电子邮箱","componentType":"input","optionType":null,"options":null},{"columnName":"address","columnComment":"家庭住址","componentType":"input","optionType":null,"options":null}],"queryFields":[{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"id_card","columnComment":"身份证号","componentType":"input","optionType":null,"options":null},{"columnName":"college","columnComment":"所属学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"}],"firstSelectField":{"columnName":"gender","columnComment":"性别","componentType":"select","optionType":"text","options":"男:男,女:女"},"bizStages":[{"id":"373145373797126144","stageName":"学生学籍档案与学籍异动办理","mainQueryCondition":"","orderNum":1,"showMainPagination":"1","showMainQuery":"1","mainCardColumns":"2","mainButtons":["add","edit","export"],"mainListStyle":"card","subLinkType":"0","workbenchPageId":null,"workbenchRoute":null,"workbenches":[],"serviceCode":"api_wp_373145373792931840_biz_373145373797126144","subModels":[{"id":"373144800377049088","tableName":"lc_jw_student","moduleName":"学生学籍档案","countField":"wp_cnt_373144800377049088","columns":[{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","optionType":null,"options":null},{"columnName":"gender","columnComment":"性别","componentType":"select","optionType":"text","options":"男:男,女:女"},{"columnName":"college","columnComment":"所属学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"major","columnComment":"专业","componentType":"input","optionType":null,"options":null},{"columnName":"class_name","columnComment":"班级","componentType":"input","optionType":null,"options":null},{"columnName":"grade","columnComment":"年级","componentType":"select","optionType":"text","options":"2023级:2023级,2024级:2024级,2025级:2025级,2026级:2026级"},{"columnName":"enroll_date","columnComment":"入学日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"student_status","columnComment":"学生状态","componentType":"select","optionType":"text","options":"在读:在读,休学:休学,退学:退学,毕业:毕业,保留学籍:保留学籍"},{"columnName":"email","columnComment":"电子邮箱","componentType":"input","optionType":null,"options":null},{"columnName":"address","columnComment":"家庭住址","componentType":"input","optionType":null,"options":null}],"queryFields":[{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"id_card","columnComment":"身份证号","componentType":"input","optionType":null,"options":null},{"columnName":"college","columnComment":"所属学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"}],"listServiceCode":""},{"id":"373144800813256704","tableName":"lc_jw_student_change","moduleName":"学籍异动办理","countField":"wp_cnt_373144800813256704","columns":[{"columnName":"change_no","columnComment":"异动编号","componentType":"input","optionType":null,"options":null},{"columnName":"student_no","columnComment":"学号","componentType":"input","optionType":null,"options":null},{"columnName":"student_name","columnComment":"姓名","componentType":"input","optionType":null,"options":null},{"columnName":"college","columnComment":"所属学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"change_type","columnComment":"异动类型","componentType":"select","optionType":"text","options":"休学:休学,复学:复学,退学:退学,转专业:转专业,保留学籍:保留学籍,恢复学籍:恢复学籍"},{"columnName":"apply_date","columnComment":"申请日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"old_major","columnComment":"原专业","componentType":"input","optionType":null,"options":null},{"columnName":"new_major","columnComment":"新专业","componentType":"input","optionType":null,"options":null}],"queryFields":[{"columnName":"change_no","columnComment":"异动编号","componentType":"input","optionType":null,"options":null},{"columnName":"college","columnComment":"所属学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"change_type","columnComment":"异动类型","componentType":"select","optionType":"text","options":"休学:休学,复学:复学,退学:退学,转专业:转专业,保留学籍:保留学籍,恢复学籍:恢复学籍"}],"linkMode":"relation","relateFieldName":"changes","fkColumnName":null,"listServiceCode":"api_wp_373145373792931840_sub_lc_jw_student_change"}],"otherModels":[]},{"id":"373145373801320448","stageName":"教师师资档案与专业与班级","mainQueryCondition":"","orderNum":2,"showMainPagination":"1","showMainQuery":"1","mainCardColumns":"2","mainButtons":["add","edit","export"],"mainListStyle":"card","subLinkType":"0","workbenchPageId":null,"workbenchRoute":null,"workbenches":[],"serviceCode":"api_wp_373145373792931840_biz_373145373801320448","subModels":[{"id":"373144801295601664","tableName":"lc_jw_teacher","moduleName":"教师师资档案","countField":"wp_cnt_373144801295601664","columns":[{"columnName":"teacher_no","columnComment":"工号","componentType":"input","optionType":null,"options":null},{"columnName":"teacher_name","columnComment":"姓名","componentType":"input","optionType":null,"options":null},{"columnName":"gender","columnComment":"性别","componentType":"select","optionType":"text","options":"男:男,女:女"},{"columnName":"college","columnComment":"所属学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"education","columnComment":"学历","componentType":"select","optionType":"text","options":"博士:博士,硕士:硕士,本科:本科"},{"columnName":"research","columnComment":"研究方向","componentType":"input","optionType":null,"options":null},{"columnName":"email","columnComment":"电子邮箱","componentType":"input","optionType":null,"options":null},{"columnName":"hire_date","columnComment":"入职日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"work_status","columnComment":"在职状态","componentType":"select","optionType":"text","options":"在职:在职,退休:退休,离职:离职,外聘:外聘"},{"columnName":"teach_courses","columnComment":"可授课程","componentType":"input","optionType":null,"options":null}],"queryFields":[{"columnName":"teacher_no","columnComment":"工号","componentType":"input","optionType":null,"options":null},{"columnName":"college","columnComment":"所属学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"work_status","columnComment":"在职状态","componentType":"select","optionType":"text","options":"在职:在职,退休:退休,离职:离职,外聘:外聘"}],"listServiceCode":""},{"id":"373144801723420672","tableName":"lc_jw_class","moduleName":"专业与班级","countField":"wp_cnt_373144801723420672","columns":[{"columnName":"class_no","columnComment":"班级编号","componentType":"input","optionType":null,"options":null},{"columnName":"major_code","columnComment":"专业代码","componentType":"input","optionType":null,"options":null},{"columnName":"major_name","columnComment":"专业名称","componentType":"input","optionType":null,"options":null},{"columnName":"class_name","columnComment":"班级名称","componentType":"input","optionType":null,"options":null},{"columnName":"grade","columnComment":"年级","componentType":"select","optionType":"text","options":"2023级:2023级,2024级:2024级,2025级:2025级,2026级:2026级"},{"columnName":"college","columnComment":"所属学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"head_teacher","columnComment":"班主任","componentType":"input","optionType":null,"options":null},{"columnName":"plan_count","columnComment":"计划人数","componentType":"input-number","optionType":null,"options":null},{"columnName":"class_status","columnComment":"班级状态","componentType":"select","optionType":"text","options":"在读:在读,已毕业:已毕业,停招:停招"}],"queryFields":[{"columnName":"class_no","columnComment":"班级编号","componentType":"input","optionType":null,"options":null},{"columnName":"major_code","columnComment":"专业代码","componentType":"input","optionType":null,"options":null},{"columnName":"grade","columnComment":"年级","componentType":"select","optionType":"text","options":"2023级:2023级,2024级:2024级,2025级:2025级,2026级:2026级"}],"listServiceCode":""}],"otherModels":[]},{"id":"373145373805514752","stageName":"课程资源库与教室与校区资源","mainQueryCondition":"","orderNum":3,"showMainPagination":"1","showMainQuery":"1","mainCardColumns":"2","mainButtons":["add","edit","export"],"mainListStyle":"card","subLinkType":"0","workbenchPageId":null,"workbenchRoute":null,"workbenches":[],"serviceCode":"api_wp_373145373792931840_biz_373145373805514752","subModels":[{"id":"373144802176405504","tableName":"lc_jw_course","moduleName":"课程资源库","countField":"wp_cnt_373144802176405504","columns":[{"columnName":"course_no","columnComment":"课程代码","componentType":"input","optionType":null,"options":null},{"columnName":"course_name","columnComment":"课程名称","componentType":"input","optionType":null,"options":null},{"columnName":"course_type","columnComment":"课程性质","componentType":"select","optionType":"text","options":"必修:必修,选修:选修,公共课:公共课,实践课:实践课"},{"columnName":"credit","columnComment":"学分","componentType":"input-number","optionType":null,"options":null},{"columnName":"hours","columnComment":"总学时","componentType":"input-number","optionType":null,"options":null},{"columnName":"college","columnComment":"开课学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"},{"columnName":"leader","columnComment":"课程负责人","componentType":"input","optionType":null,"options":null},{"columnName":"assess_type","columnComment":"考核方式","componentType":"select","optionType":"text","options":"考试:考试,考查:考查,论文:论文,实操:实操"},{"columnName":"suitable_major","columnComment":"适用专业","componentType":"input","optionType":null,"options":null},{"columnName":"course_status","columnComment":"课程状态","componentType":"select","optionType":"text","options":"启用:启用,停用:停用"},{"columnName":"is_public","columnComment":"是否公开","componentType":"select","optionType":"text","options":"是:是,否:否"}],"queryFields":[{"columnName":"course_no","columnComment":"课程代码","componentType":"input","optionType":null,"options":null},{"columnName":"course_type","columnComment":"课程性质","componentType":"select","optionType":"text","options":"必修:必修,选修:选修,公共课:公共课,实践课:实践课"},{"columnName":"college","columnComment":"开课学院","componentType":"select","optionType":"text","options":"计算机学院:计算机学院,经济管理学院:经济管理学院,外国语学院:外国语学院,机械工程学院:机械工程学院,数学与统计学院:数学与统计学院,马克思主义学院:马克思主义学院"}],"listServiceCode":""},{"id":"373144802600030208","tableName":"lc_jw_room","moduleName":"教室与校区资源","countField":"wp_cnt_373144802600030208","columns":[{"columnName":"room_no","columnComment":"教室编号","componentType":"input","optionType":null,"options":null},{"columnName":"room_name","columnComment":"教室名称","componentType":"input","optionType":null,"options":null},{"columnName":"campus","columnComment":"校区","componentType":"select","optionType":"text","options":"主校区:主校区,东校区:东校区,南校区:南校区"},{"columnName":"building","columnComment":"教学楼","componentType":"input","optionType":null,"options":null},{"columnName":"capacity","columnComment":"容量","componentType":"input-number","optionType":null,"options":null},{"columnName":"room_type","columnComment":"教室类型","componentType":"select","optionType":"text","options":"普通教室:普通教室,多媒体教室:多媒体教室,机房:机房,实验室:实验室,阶梯教室:阶梯教室"},{"columnName":"media","columnComment":"多媒体设备","componentType":"select","optionType":"text","options":"有:有,无:无"},{"columnName":"room_status","columnComment":"使用状态","componentType":"select","optionType":"text","options":"可用:可用,维修:维修,停用:停用"}],"queryFields":[{"columnName":"room_no","columnComment":"教室编号","componentType":"input","optionType":null,"options":null},{"columnName":"campus","columnComment":"校区","componentType":"select","optionType":"text","options":"主校区:主校区,东校区:东校区,南校区:南校区"},{"columnName":"room_type","columnComment":"教室类型","componentType":"select","optionType":"text","options":"普通教室:普通教室,多媒体教室:多媒体教室,机房:机房,实验室:实验室,阶梯教室:阶梯教室"}],"listServiceCode":""}],"otherModels":[]}],"servicePrefix":"api_wp_373145373792931840"});
const cardData = reactive({});
const cardLoading = reactive({});
const cardPagination = reactive({});
const cardQuery = reactive({});
const firstSelectOptions = ref([]);
const queryFieldOptions = reactive({});
const statsGradients = ["linear-gradient(135deg, #667eea 0%, #764ba2 100%)","linear-gradient(135deg, #f093fb 0%, #f5576c 100%)","linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)","linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"];
const SELECT_QUERY_TYPES = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple', 'dept'];
/** 数据列表上方查询条件最多显示 2 个，避免一行内容过多出现横向滚动 */
const visibleQueryFields = computed(() => (portalConfig.value.queryFields || []).slice(0, 2));
const mainListFields = computed(() => portalConfig.value.listFields || []);

// 主模块数据选中行（按阶段分别记录，单选）
const selectedRowId = reactive({});

function hasMainButton(stage, key) {
  const buttons = Array.isArray(stage?.mainButtons) ? stage.mainButtons : [];
  return buttons.includes(key)
}

function hasMainButtons(stage) {
  const buttons = Array.isArray(stage?.mainButtons) ? stage.mainButtons : [];
  return buttons.length > 0
}

function selectedIdOf(stage) {
  return stage ? (selectedRowId[stage.id] || '') : ''
}

function isMainRowSelected(stage, row) {
  if (!stage || !row || row.id === undefined || row.id === null) {
    return false
  }
  return String(selectedRowId[stage.id] || '') === String(row.id)
}

function selectMainRow(stage, row) {
  if (!stage) return
  selectedRowId[stage.id] = row && row.id !== undefined && row.id !== null ? row.id : '';
}

function isSelectQueryField(f) {
  return SELECT_QUERY_TYPES.includes(f?.componentType || '')
}
function isDateQueryField(f) {
  const ct = f?.componentType || '';
  return ct === 'date-picker' || ct === 'date' || ct === 'datetime' || ct.includes('date')
}

const btnTypes = ['primary', 'success', 'warning', 'danger', 'info'];
function getBtnType(sm) { return btnTypes[Math.abs(hashCode(sm.moduleName || '')) % btnTypes.length] }
function hashCode(str) { let h = 0; for (let i = 0; i < str.length; i++) h = ((h << 5) - h) + str.charCodeAt(i); return h }

function normalizePortalListResult(res) {
  if (!res) {
    return { rows: [], total: 0 }
  }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload?.rows)) {
    rows = payload.rows;
  } else if (Array.isArray(res.rows)) {
    rows = res.rows;
  }
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload)
    ? rows.length
    : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

function switchStage(id) {
  activeStage.value = id;
}

// 主模块数据表单弹窗状态
const mainFormOpen = ref(false);
const mainFormMode = ref('add');
const mainFormId = ref(null);
const mainFormTitle = ref('');

function currentStageConfig() {
  return (portalConfig.value.bizStages || []).find(s => String(s.id) === String(activeStage.value))
}

function getMainFormPath() {
  return '/dynamic/' + portalConfig.value.mainTableName + '/form'
}

function openMainForm(stage, mode) {
  const isEdit = mode === 'edit';
  const id = isEdit ? selectedIdOf(stage) : null;
  if (isEdit && !id) {
    ElMessage.warning('请先选择一条数据');
    return
  }
  mainFormMode.value = isEdit ? 'edit' : 'add';
  mainFormId.value = id;
  mainFormTitle.value = (portalConfig.value.mainModelName || '主模块') + (isEdit ? ' - 修改' : ' - 添加');
  mainFormOpen.value = true;
}

function switchMainFormMode(mode) {
  mainFormMode.value = mode;
  mainFormTitle.value = (portalConfig.value.mainModelName || '主模块') + (mode === 'edit' ? ' - 修改' : ' - 添加');
}

function handleMainFormSuccess() {
  mainFormOpen.value = false;
  const stage = currentStageConfig();
  if (stage) loadBizCards(stage);
}

function handleMainDelete(stage) {
  const id = selectedIdOf(stage);
  if (!id) {
    ElMessage.warning('请先选择一条数据');
    return
  }
  ElMessageBox.confirm('是否确认删除选中的数据项？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    return request({ url: '/lowCode/data/' + portalConfig.value.mainTableName + '/' + id, method: 'delete' })
  }).then(() => {
    ElMessage.success('删除成功');
    if (stage) selectedRowId[stage.id] = '';
    loadBizCards(stage);
  }).catch(() => {});
}

// 主模块数据导入/导出
const importDialogVisible = ref(false);
const importLoading = ref(false);
const importFile = ref(null);
const uploadRef = ref(null);
const importStageId = ref('');
const mainImportUploadUrl = computed(() => buildMainDataUrl('/import'));

function buildMainDataUrl(subPath, query) {
  const params = new URLSearchParams();
  Object.entries(query || {}).forEach(([key, val]) => {
    if (key === 'pageNum' || key === 'pageSize') return
    if (val !== undefined && val !== null && val !== '') {
      params.set(key, val);
    }
  });
  const qs = params.toString();
  const path = '/lowCode/data/' + portalConfig.value.mainTableName + subPath + (qs ? '?' + qs : '');
  return typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path
}

function handleMainImport(stage) {
  importFile.value = null;
  importStageId.value = stage ? stage.id : '';
  uploadRef.value?.clearFiles?.();
  importDialogVisible.value = true;
}

function downloadMainTemplate() {
  window.open(buildMainDataUrl('/importTemplate'), '_blank');
}

function handleMainImportFileChange(file) {
  importFile.value = file.raw;
}

async function handleMainImportSubmit() {
  if (!importFile.value) {
    ElMessage.warning('请选择文件');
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
      ElMessage.success('导入成功');
      importDialogVisible.value = false;
      const stage = (portalConfig.value.bizStages || []).find(s => String(s.id) === String(importStageId.value));
      if (stage) loadBizCards(stage);
    } else {
      ElMessage.error(res.msg || '导入失败');
    }
  } catch (e) {
    ElMessage.error('导入失败');
  } finally {
    importLoading.value = false;
  }
}

function handleMainExport(stage, mode) {
  const query = Object.assign({}, (stage && cardQuery[stage.id]) || {});
  if (mode === 'selected') {
    const id = selectedIdOf(stage);
    if (!id) {
      ElMessage.warning('请先选择要导出的数据');
      return
    }
    query.ids = id;
  }
  window.open(buildMainDataUrl('/export', query), '_blank');
}

function getSubCount(row, sm) {
  if (!row || !sm) return 0
  const field = sm.countField || ('wp_cnt_' + sm.id);
  return Number(row[field] || 0)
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
          return { id, label: id, name: id }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      }).filter(Boolean)
    }
  } catch (e) { /* ignore */ }
  return String(text).split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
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

function cardBodyFields() {
  const fields = portalConfig.value.listFields || [];
  const sel = portalConfig.value.firstSelectField?.columnName;
  const titleCol = getCardTitleField()?.columnName;
  return fields.filter(f => f.columnName !== sel && f.columnName !== titleCol)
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
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes(ct)) {
      firstSelectOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      firstSelectOptions.value = data || [];
    }
  } catch (e) {
    console.error('加载选择类字段选项失败', e);
    firstSelectOptions.value = [];
  }
}

async function loadQueryFieldOptions() {
  const fields = visibleQueryFields.value;
  const tableName = portalConfig.value.mainTableName;
  for (const f of fields) {
    if (!f?.columnName) continue
    if (!isSelectQueryField(f) && f.componentType !== 'cascader' && f.componentType !== 'tree-select') {
      continue
    }
    const optionType = String(f.optionType || '').trim().toLowerCase();
    if (optionType === 'text') {
      queryFieldOptions[f.columnName] = parseTextOptions(f.options || '');
      continue
    }
    try {
      const data = await metadataStore.getCategoryTree(tableName + '_' + f.columnName, appId.value);
      const ct = f.componentType || '';
      if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes(ct)) {
        queryFieldOptions[f.columnName] = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
      } else {
        queryFieldOptions[f.columnName] = data || [];
      }
    } catch (e) {
      console.error('加载查询字段选项失败', f.columnName, e);
      queryFieldOptions[f.columnName] = [];
    }
  }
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

function getProgressLabel(row, stage) {
  const subs = stage.subModels || [];
  if (!subs.length) return ''
  let filled = 0;
  for (const sm of subs) {
    if (getSubCount(row, sm) > 0) filled++;
  }
  return filled + ' / ' + subs.length
}

function ensurePagination(stage) {
  if (!cardPagination[stage.id]) {
    cardPagination[stage.id] = { pageNum: 1, pageSize: 10, total: 0 };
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

function searchBizCards(stage) {
  const pg = cardPagination[stage.id];
  if (pg) pg.pageNum = 1;
  loadBizCards(stage);
}

function resetBizQuery(stage) {
  const q = ensureCardQuery(stage);
  for (const k of Object.keys(q)) q[k] = '';
  searchBizCards(stage);
}

async function loadBizCards(stage) {
  if (!stage) return
  if (stage.showMainQuery === '1') ensureCardQuery(stage);
  cardLoading[stage.id] = true;
  try {
    const pg = ensurePagination(stage);
    const params = stage.showMainPagination === '1' ? { pageNum: pg.pageNum, pageSize: pg.pageSize } : {};
    if (stage.showMainQuery === '1') Object.assign(params, cardQuery[stage.id] || {});
    const res = await request({ url: '/api/lc/data-service/' + stage.serviceCode, method: 'get', params });
    const normalized = normalizePortalListResult(res);
    cardData[stage.id] = normalized.rows;
    if (stage.showMainPagination === '1') pg.total = normalized.total;
  } catch (e) {
    console.error('加载业务阶段数据失败', e);
    cardData[stage.id] = [];
    if (stage.showMainPagination === '1') {
      const pg = ensurePagination(stage);
      pg.total = 0;
    }
  } finally { cardLoading[stage.id] = false; }
}

function openModuleListPage(m) {
  if (!m?.tableName) return
  router.push('/dynamic/' + m.tableName + '/list');
}

/**
 * 工作台入口按钮：打开本阶段配置的工作台，不带子模块参数，进入工作台默认页签。
 * 与子模块按钮的区别：子模块按钮会额外传 node 以激活对应子模块页签。
 */
function openWorkbench(stage, row) {
  if (!row?.id) return
  if (!stage?.workbenchRoute) {
    ElMessage.warning('请先为该业务阶段配置工作台页面');
    return
  }
  router.push({
    path: stage.workbenchRoute,
    query: { id: row.id }
  });
}

/**
 * 子模块按钮：打开本阶段配置的工作台，并激活对应子模块页签。
 * subLinkType=0 主模块数据：完整工作台并激活子模块页签；
 * subLinkType=1 子模块数据：仅展示该子模块页签内容（only=1 隐藏页头/导航/其他页签）。
 */
function openSubModule(stage, subModel, row) {
  if (!subModel || !row?.id) return
  if (!stage?.workbenchRoute) {
    ElMessage.warning('请先为该业务阶段配置工作台页面');
    return
  }
  const node = subModel.tableName || subModel.moduleName;
  if (!node) {
    ElMessage.warning('子模块信息不完整，无法打开工作台页签');
    return
  }
  const query = { id: row.id, node };
  // 子模块数据：solo 模式，只显示当前子模块页签内容
  if (String(stage.subLinkType) === '1') {
    query.only = '1';
  }
  router.push({
    path: stage.workbenchRoute,
    query
  });
}

watch(activeStage, (val) => {
  const stage = (portalConfig.value.bizStages || []).find(s => String(s.id) === String(val));
  if (stage) loadBizCards(stage);
});

onMounted(async () => {
  await Promise.all([loadFirstSelectOptions(), loadQueryFieldOptions()]);
  const stage = (portalConfig.value.bizStages || []).find(s => String(s.id) === String(activeStage.value));
  if (stage) loadBizCards(stage);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_cascader = resolveComponent("el-cascader");
  const _component_el_tree_select = resolveComponent("el-tree-select");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_button = resolveComponent("el-button");
  const _component_ArrowDown = resolveComponent("ArrowDown");
  const _component_el_dropdown_item = resolveComponent("el-dropdown-item");
  const _component_el_dropdown_menu = resolveComponent("el-dropdown-menu");
  const _component_el_dropdown = resolveComponent("el-dropdown");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_badge = resolveComponent("el-badge");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_pagination = resolveComponent("pagination");
  const _component_el_row = resolveComponent("el-row");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_upload = resolveComponent("el-upload");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_el_row, { gutter: 20 }, {
      default: withCtx(() => [
        createVNode(_component_el_col, {
          span: 5,
          class: "left-panel"
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_2, [
              (openBlock(true), createElementBlock(Fragment, null, renderList((portalConfig.value.bizStages || []), (s) => {
                return (openBlock(), createElementBlock("div", {
                  key: s.id,
                  class: normalizeClass(['tab-item', { active: activeStage.value === s.id }]),
                  onClick: $event => (switchStage(s.id))
                }, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Setting))
                    ]),
                    _: 1
                  }),
                  createElementVNode("span", null, toDisplayString(s.stageName), 1)
                ], 10, _hoisted_3))
              }), 128))
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_col, {
          span: 19,
          class: "right-panel"
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList((portalConfig.value.bizStages || []), (s) => {
              return withDirectives((openBlock(), createElementBlock("div", {
                key: 'biz-' + s.id,
                class: "tab-content"
              }, [
                ((s.otherModels || []).length)
                  ? (openBlock(), createElementBlock("div", _hoisted_4, [
                      createElementVNode("div", _hoisted_5, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(unref(Folder))
                          ]),
                          _: 1
                        }),
                        _cache[4] || (_cache[4] = createElementVNode("span", null, "关联模块", -1))
                      ]),
                      createElementVNode("div", _hoisted_6, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList((s.otherModels || []), (m, idx) => {
                          return (openBlock(), createElementBlock("div", {
                            key: m.id,
                            class: "stats-card",
                            onClick: $event => (openModuleListPage(m))
                          }, [
                            createElementVNode("div", {
                              class: "stats-icon",
                              style: normalizeStyle({ background: statsGradients[idx % statsGradients.length] })
                            }, [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(Folder))
                                ]),
                                _: 1
                              })
                            ], 4),
                            createElementVNode("div", _hoisted_8, [
                              createElementVNode("h3", null, toDisplayString(m.moduleName), 1)
                            ]),
                            createElementVNode("div", _hoisted_9, [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(ArrowRight))
                                ]),
                                _: 1
                              })
                            ])
                          ], 8, _hoisted_7))
                        }), 128))
                      ])
                    ]))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_10, [
                  createElementVNode("div", _hoisted_11, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(DataBoard))
                      ]),
                      _: 1
                    }),
                    _cache[5] || (_cache[5] = createElementVNode("span", null, "学生学籍档案列表", -1))
                  ]),
                  (s.showMainQuery === '1' || hasMainButtons(s))
                    ? (openBlock(), createBlock(_component_el_form, {
                        key: 0,
                        model: ensureCardQuery(s),
                        inline: "",
                        class: "query-form"
                      }, {
                        default: withCtx(() => [
                          (s.showMainQuery === '1')
                            ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(visibleQueryFields.value, (f) => {
                                return (openBlock(), createBlock(_component_el_form_item, {
                                  key: f.columnName
                                }, {
                                  default: withCtx(() => [
                                    (isDateQueryField(f))
                                      ? (openBlock(), createBlock(_component_el_date_picker, {
                                          key: 0,
                                          modelValue: ensureCardQuery(s)[f.columnName],
                                          "onUpdate:modelValue": $event => ((ensureCardQuery(s)[f.columnName]) = $event),
                                          type: "date",
                                          placeholder: '请选择' + f.columnComment,
                                          "value-format": "YYYY-MM-DD",
                                          clearable: "",
                                          style: {"width":"200px"}
                                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]))
                                      : (f.componentType === 'cascader')
                                        ? (openBlock(), createBlock(_component_el_cascader, {
                                            key: 1,
                                            modelValue: ensureCardQuery(s)[f.columnName],
                                            "onUpdate:modelValue": $event => ((ensureCardQuery(s)[f.columnName]) = $event),
                                            options: [{ id: '', label: '全部' }, ...(queryFieldOptions[f.columnName] || [])],
                                            props: { label: 'label', value: 'id', children: 'children', emitPath: false },
                                            placeholder: '请选择' + f.columnComment,
                                            clearable: "",
                                            style: {"width":"200px"}
                                          }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "placeholder"]))
                                        : (f.componentType === 'tree-select')
                                          ? (openBlock(), createBlock(_component_el_tree_select, {
                                              key: 2,
                                              modelValue: ensureCardQuery(s)[f.columnName],
                                              "onUpdate:modelValue": $event => ((ensureCardQuery(s)[f.columnName]) = $event),
                                              data: [{ id: '', label: '全部' }, ...(queryFieldOptions[f.columnName] || [])],
                                              props: { label: 'label', value: 'id', children: 'children' },
                                              placeholder: '请选择' + f.columnComment,
                                              clearable: "",
                                              style: {"width":"200px"}
                                            }, null, 8, ["modelValue", "onUpdate:modelValue", "data", "placeholder"]))
                                          : (isSelectQueryField(f))
                                            ? (openBlock(), createBlock(_component_el_select, {
                                                key: 3,
                                                modelValue: ensureCardQuery(s)[f.columnName],
                                                "onUpdate:modelValue": $event => ((ensureCardQuery(s)[f.columnName]) = $event),
                                                placeholder: '请选择' + f.columnComment,
                                                clearable: "",
                                                style: {"width":"200px"}
                                              }, {
                                                default: withCtx(() => [
                                                  createVNode(_component_el_option, {
                                                    label: "全部",
                                                    value: ""
                                                  }),
                                                  (openBlock(true), createElementBlock(Fragment, null, renderList((queryFieldOptions[f.columnName] || []), (opt) => {
                                                    return (openBlock(), createBlock(_component_el_option, {
                                                      key: opt.id,
                                                      label: opt.name || opt.label,
                                                      value: opt.id
                                                    }, null, 8, ["label", "value"]))
                                                  }), 128))
                                                ]),
                                                _: 2
                                              }, 1032, ["modelValue", "onUpdate:modelValue", "placeholder"]))
                                            : (openBlock(), createBlock(_component_el_input, {
                                                key: 4,
                                                modelValue: ensureCardQuery(s)[f.columnName],
                                                "onUpdate:modelValue": $event => ((ensureCardQuery(s)[f.columnName]) = $event),
                                                clearable: "",
                                                placeholder: '请输入' + f.columnComment,
                                                style: {"width":"200px"},
                                                onKeyup: withKeys($event => (searchBizCards(s)), ["enter"])
                                              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "onKeyup"]))
                                  ]),
                                  _: 2
                                }, 1024))
                              }), 128))
                            : createCommentVNode("", true),
                          createVNode(_component_el_form_item, { class: "query-actions" }, {
                            default: withCtx(() => [
                              (s.showMainQuery === '1')
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 0,
                                    type: "primary",
                                    icon: "Search",
                                    onClick: $event => (searchBizCards(s))
                                  }, {
                                    default: withCtx(() => [...(_cache[6] || (_cache[6] = [
                                      createTextVNode("查询", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["onClick"]))
                                : createCommentVNode("", true),
                              (s.showMainQuery === '1')
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 1,
                                    icon: "Refresh",
                                    onClick: $event => (resetBizQuery(s))
                                  }, {
                                    default: withCtx(() => [...(_cache[7] || (_cache[7] = [
                                      createTextVNode("重置", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["onClick"]))
                                : createCommentVNode("", true),
                              (hasMainButton(s, 'add'))
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 2,
                                    type: "primary",
                                    plain: "",
                                    icon: "Plus",
                                    onClick: $event => (openMainForm(s, 'add'))
                                  }, {
                                    default: withCtx(() => [...(_cache[8] || (_cache[8] = [
                                      createTextVNode("添加", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["onClick"]))
                                : createCommentVNode("", true),
                              (hasMainButton(s, 'edit'))
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 3,
                                    type: "success",
                                    plain: "",
                                    icon: "Edit",
                                    disabled: !selectedIdOf(s),
                                    onClick: $event => (openMainForm(s, 'edit'))
                                  }, {
                                    default: withCtx(() => [...(_cache[9] || (_cache[9] = [
                                      createTextVNode("修改", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["disabled", "onClick"]))
                                : createCommentVNode("", true),
                              (hasMainButton(s, 'delete'))
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 4,
                                    type: "danger",
                                    plain: "",
                                    icon: "Delete",
                                    disabled: !selectedIdOf(s),
                                    onClick: $event => (handleMainDelete(s))
                                  }, {
                                    default: withCtx(() => [...(_cache[10] || (_cache[10] = [
                                      createTextVNode("删除", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["disabled", "onClick"]))
                                : createCommentVNode("", true),
                              (hasMainButton(s, 'import'))
                                ? (openBlock(), createBlock(_component_el_button, {
                                    key: 5,
                                    type: "info",
                                    plain: "",
                                    icon: "Upload",
                                    onClick: $event => (handleMainImport(s))
                                  }, {
                                    default: withCtx(() => [...(_cache[11] || (_cache[11] = [
                                      createTextVNode("导入", -1)
                                    ]))]),
                                    _: 1
                                  }, 8, ["onClick"]))
                                : createCommentVNode("", true),
                              (hasMainButton(s, 'export'))
                                ? (openBlock(), createBlock(_component_el_dropdown, {
                                    key: 6,
                                    trigger: "click",
                                    onCommand: (mode) => handleMainExport(s, mode)
                                  }, {
                                    dropdown: withCtx(() => [
                                      createVNode(_component_el_dropdown_menu, null, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_dropdown_item, {
                                            command: "selected",
                                            disabled: !selectedIdOf(s)
                                          }, {
                                            default: withCtx(() => [...(_cache[13] || (_cache[13] = [
                                              createTextVNode("导出所选", -1)
                                            ]))]),
                                            _: 1
                                          }, 8, ["disabled"]),
                                          createVNode(_component_el_dropdown_item, { command: "all" }, {
                                            default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                                              createTextVNode("导出全部", -1)
                                            ]))]),
                                            _: 1
                                          })
                                        ]),
                                        _: 2
                                      }, 1024)
                                    ]),
                                    default: withCtx(() => [
                                      createVNode(_component_el_button, {
                                        type: "warning",
                                        plain: "",
                                        icon: "Download"
                                      }, {
                                        default: withCtx(() => [
                                          _cache[12] || (_cache[12] = createTextVNode(" 导出", -1)),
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
                                    _: 2
                                  }, 1032, ["onCommand"]))
                                : createCommentVNode("", true)
                            ]),
                            _: 2
                          }, 1024)
                        ]),
                        _: 2
                      }, 1032, ["model"]))
                    : createCommentVNode("", true),
                  (s.mainListStyle !== 'table')
                    ? withDirectives((openBlock(), createElementBlock("div", {
                        key: 1,
                        class: normalizeClass(['card-grid', s.mainCardColumns === '1' ? 'card-grid-one' : 'card-grid-two'])
                      }, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(cardData[s.id] || [], (row) => {
                          return (openBlock(), createElementBlock("div", {
                            key: row.id,
                            class: normalizeClass(['class-card', { 'is-selected': isMainRowSelected(s, row) }]),
                            onClick: $event => (selectMainRow(s, row))
                          }, [
                            createElementVNode("div", _hoisted_13, [
                              createElementVNode("span", _hoisted_14, toDisplayString(getCardTitle(row)), 1),
                              (portalConfig.value.firstSelectField)
                                ? (openBlock(), createBlock(_component_el_tag, {
                                    key: 0,
                                    size: "small",
                                    type: "primary",
                                    class: "select-field-tag"
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(formatFirstSelect(row)), 1)
                                    ]),
                                    _: 2
                                  }, 1024))
                                : createCommentVNode("", true)
                            ]),
                            createElementVNode("div", _hoisted_15, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(cardBodyFields(), (f) => {
                                return (openBlock(), createElementBlock("div", {
                                  key: f.columnName,
                                  class: "info-row"
                                }, [
                                  createElementVNode("span", _hoisted_16, toDisplayString(f.columnComment) + "：", 1),
                                  createElementVNode("span", _hoisted_17, toDisplayString(row[f.columnName] ?? '—'), 1)
                                ]))
                              }), 128))
                            ]),
                            ((s.subModels && s.subModels.length) || s.workbenchRoute)
                              ? (openBlock(), createElementBlock("div", _hoisted_18, [
                                  (s.workbenchRoute)
                                    ? (openBlock(), createBlock(_component_el_button, {
                                        key: 0,
                                        size: "small",
                                        type: "primary",
                                        class: "workbench-entry-btn",
                                        onClick: $event => (openWorkbench(s, row))
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_icon, null, {
                                            default: withCtx(() => [
                                              createVNode(unref(Grid))
                                            ]),
                                            _: 1
                                          }),
                                          _cache[15] || (_cache[15] = createElementVNode("span", null, "工作台", -1))
                                        ]),
                                        _: 1
                                      }, 8, ["onClick"]))
                                    : createCommentVNode("", true),
                                  (openBlock(true), createElementBlock(Fragment, null, renderList(s.subModels, (sm) => {
                                    return (openBlock(), createBlock(_component_el_button, {
                                      key: sm.id,
                                      size: "small",
                                      type: getBtnType(sm),
                                      plain: "",
                                      onClick: $event => (openSubModule(s, sm, row))
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(sm.moduleName) + " ", 1),
                                        createVNode(_component_el_badge, {
                                          value: getSubCount(row, sm),
                                          max: 99,
                                          class: "btn-badge"
                                        }, null, 8, ["value"])
                                      ]),
                                      _: 2
                                    }, 1032, ["type", "onClick"]))
                                  }), 128))
                                ]))
                              : createCommentVNode("", true),
                            ((s.subModels || []).length)
                              ? (openBlock(), createElementBlock("div", _hoisted_19, [
                                  createElementVNode("div", _hoisted_20, [
                                    _cache[16] || (_cache[16] = createElementVNode("span", null, "工作进度", -1)),
                                    createElementVNode("span", _hoisted_21, toDisplayString(getProgressLabel(row, s)), 1)
                                  ]),
                                  createVNode(_component_el_progress, {
                                    percentage: calcProgress(row, s),
                                    "stroke-width": 8,
                                    "show-text": false
                                  }, null, 8, ["percentage"])
                                ]))
                              : createCommentVNode("", true)
                          ], 10, _hoisted_12))
                        }), 128)),
                        (!(cardData[s.id] || []).length && !cardLoading[s.id])
                          ? (openBlock(), createBlock(_component_el_empty, {
                              key: 0,
                              description: "暂无数据"
                            }))
                          : createCommentVNode("", true)
                      ], 2)), [
                        [_directive_loading, cardLoading[s.id]]
                      ])
                    : withDirectives((openBlock(), createBlock(_component_el_table, {
                        key: 'main-table-' + s.id + '-' + selectedIdOf(s),
                        data: cardData[s.id] || [],
                        class: "main-data-table",
                        "row-class-name": ({ row }) => (isMainRowSelected(s, row) ? 'row-selected' : ''),
                        onRowClick: (row) => selectMainRow(s, row)
                      }, {
                        empty: withCtx(() => [
                          createVNode(_component_el_empty, {
                            description: "暂无数据",
                            "image-size": 60
                          })
                        ]),
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(mainListFields.value, (f) => {
                            return (openBlock(), createBlock(_component_el_table_column, {
                              key: f.columnName,
                              prop: f.columnName,
                              label: f.columnComment,
                              align: "left",
                              "show-overflow-tooltip": ""
                            }, null, 8, ["prop", "label"]))
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["data", "row-class-name", "onRowClick"])), [
                        [_directive_loading, cardLoading[s.id]]
                      ]),
                  (s.showMainPagination === '1' && cardPagination[s.id]?.total > 0)
                    ? (openBlock(), createBlock(_component_pagination, {
                        key: 3,
                        total: cardPagination[s.id].total,
                        page: cardPagination[s.id].pageNum,
                        "onUpdate:page": $event => ((cardPagination[s.id].pageNum) = $event),
                        limit: cardPagination[s.id].pageSize,
                        "onUpdate:limit": $event => ((cardPagination[s.id].pageSize) = $event),
                        onPagination: () => loadBizCards(s)
                      }, null, 8, ["total", "page", "onUpdate:page", "limit", "onUpdate:limit", "onPagination"]))
                    : createCommentVNode("", true)
                ])
              ])), [
                [vShow, activeStage.value === s.id]
              ])
            }), 128))
          ]),
          _: 1
        })
      ]),
      _: 1
    }),
    createVNode(_component_el_dialog, {
      modelValue: mainFormOpen.value,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((mainFormOpen).value = $event)),
      title: mainFormTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "main-form-dialog",
      "show-close": false,
      onClose: _cache[1] || (_cache[1] = $event => (mainFormId.value = null))
    }, {
      default: withCtx(() => [
        (mainFormOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getMainFormPath(),
              mode: mainFormMode.value,
              id: mainFormId.value,
              onSuccess: handleMainFormSuccess,
              onSwitchMode: switchMainFormMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: importDialogVisible.value,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((importDialogVisible).value = $event)),
      title: "数据导入",
      width: "500px",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[2] || (_cache[2] = $event => (importDialogVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[20] || (_cache[20] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: handleMainImportSubmit,
          loading: importLoading.value
        }, {
          default: withCtx(() => [...(_cache[21] || (_cache[21] = [
            createTextVNode("确认导入", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_22, [
          createVNode(_component_el_button, {
            icon: "Download",
            onClick: downloadMainTemplate,
            style: {"margin-bottom":"15px"}
          }, {
            default: withCtx(() => [...(_cache[17] || (_cache[17] = [
              createTextVNode("下载模板", -1)
            ]))]),
            _: 1
          }),
          createVNode(_component_el_upload, {
            ref_key: "uploadRef",
            ref: uploadRef,
            action: mainImportUploadUrl.value,
            "auto-upload": false,
            "on-change": handleMainImportFileChange,
            limit: 1,
            accept: ".xlsx,.xls,.csv",
            drag: "",
            headers: uploadHeaders.value
          }, {
            tip: withCtx(() => [...(_cache[18] || (_cache[18] = [
              createElementVNode("div", { class: "el-upload__tip text-center" }, "支持 .xlsx .xls .csv 格式", -1)
            ]))]),
            default: withCtx(() => [
              createVNode(_component_el_icon, { class: "el-icon--upload" }, {
                default: withCtx(() => [
                  createVNode(unref(UploadFilled))
                ]),
                _: 1
              }),
              _cache[19] || (_cache[19] = createElementVNode("div", { class: "el-upload__text" }, [
                createTextVNode("拖拽文件到此处，或"),
                createElementVNode("em", null, "点击上传")
              ], -1))
            ]),
            _: 1
          }, 8, ["action", "headers"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d8705b4a"]]);

export { Page, Page as default };
