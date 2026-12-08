// import { validateRequest,formatTitle,classifyproiority,normalizeStatus } from "./utils";
// import { filterRequests, sortRequests ,updatedRequestById,deleteRequestByID,summarizeRequests } from "./store";
// import { loadSavedRequests,saveRequests,fetchSampleRequests } from "./storage";


// const state = { 
//     requests :[],
//     query: "",
//     statusFliter: "all",
//     sortBy: "newest",
//     editingId: null,
// };


// const form = document.getElementById("request-form");
// const formHeading = document.getElementById("form-heading");
// const formError = document.getElementById("form-error");
// const submitBtn = document.getElementById("submit-btn");
// const cancelEditBtn = document.getElementById("cancle-edit-btn");
// const listEl = document.getElementById("request-list");
// const emptyEl = document.getElementById("empty-state");
// const bannerEl = document.getElementById("app-banner");
// const searchinput = document.getElementById("seach-input");
// const filterStatus = document.getElementById("filter-status");
// const sortSelect =document.getElementById("sort-select");
// const loadSampleBtn = document.getElementById("load-sample-btn");

// function showBanner(message, IsError = false){
//     if(!message){
//         bannerEl.hidden = true ;
//         bannerEl.textContent = "";
//         return;
//     }
//     bannerEl.textContent = message;
//     bannerEl.dataset.type = IsError ? "error": "info";
//     bannerEl.hidden = false;
// }

// function commmitRequests(nextRequests){
//     state.requests = nextRequests;
//     const saveError = saveRequests(state.requests);
//     if (saveError) showBanner(saveError, true);
//     render();
// }

// function resetFormMode(){
//     state.editingId = null ;
//     form.rest();
//     formHeading.textContent = "New Request";
//     submitBtn.textContent = "Add Request";
//     cancelEditBtn.hidden = true;
//     formError.hidden = true;
// }

// function populateFormForEdit (request){
//     state.editingId = request.id;
//     formHeading.textContent = "Edit Request";
//     submitBtn.textContent = "Save Changes";
//     cancelEditBtn.hidden = false;
//     form.elements.title.value = request.title;
//     form.elements.requester.value = request.requester;
//     form.elements.urgency.value = request.urgency ?? 5;
//     form.elements.status.value = request.status;
//     form.elements.title.focus();
// }

// function renderRequestRow(req){
//     const li = document.createElement("li");
//     li.dataset.id = req.id;

//     const title = document.createElement("strong");
//     title.textContent = renderRequestRow.title;

//     const meta = document.createElement("span");
//     meta.textContent = ` • ${req.requester} • Priority: ${req.priority} • Status: ${req.status}`;

//     const toggleBtn = document.createElement("button");
//     toggleBtn.type = "button";
//     toggleBtn.dataset.action = "toggle";
//     toggleBtn.textContent = req.status === "completed" ? "Reopen" : "Complete";

//     const editBtn = document.createElement("button");
//     editBtn.type = "button";
//     editBtn.dataset.action = "edit";
//     editBtn.textContent = "Edit";
//      const deleteBtn = document.createElement("button");
//     editBtn.type = "button";
//     editBtn.dataset.action = "delete";
//     editBtn.textContent = "Delete";

//     li.append(title, meta, toggleBtn, editBtn,deleteBtn);
//     return li;
// }

// function render(){

//     const summry = summarizeRequests(state.requests);
//     document.getElementById("count-total").textContent = summry.total;
//     document.getElementById("count-open").textContent = summry.ByStatus.open || 0;
//     document.getElementById("count-progress").textContent = summry.ByStatus["In-progress"] || 0;
//     document.getElementById("count-completed").textContent = summry.ByStatus.completed || 0;
    
//     const filterd = filterRequests(state.requests,{
//         query: state.query,
//         status: state.statusFliter,

//     });
//     const visible = sortRequests(filterd,state.sortBy)
    
//     listEl.replaceChildren(...visible.map(renderRequestRow));
//     emptyEl.hidden = visible.length > 0 ;
// }


// form.addEventListener("submit" , (event)=>{
//     event.preventDefault();
//     const fd = new FormData(form);
//     const rawInput = {
//         title: fd.get("title"),
//         requester: fd.get("requester"),
//         urgency: Number(fd.get("urgency")),
//         status: fd.get("status"),
//     };

//     const validation = validateRequest(rawInput);
//     if(!validation.valid){
//         formError.textContent = validation.error;
//         formError.hidden = false;
//         return;
//     }
//     formError.hidden = true;
//     const cleanPayload = {
//         title: formatTitle(rawInput.title),
//         requester: String(rawInput.requester),
//         urgency: rawInput.urgency,
//         priority: classifyproiority(rawInput.urgency),
//         status: normalizeStatus(rawInput.status),
//     };

//     if(state.editingId){
//         commmitRequests(updatedRequestById(state.requests, state.editingId, cleanPayload));
//     }else{
//         const newRequest = {
//             id: crypto.randomUUID(),
//             ...cleanPayload,
//             createdAt: new Date().toISOString,
//         };
//         commmitRequests([newRequest, ...state.requests]);
//     }
//     resetFormMode();
// });

// cancelEditBtn.addEventListener("click", (event)=>{
//     const button = event.target.closest("button[data-action]");
//     if(!button) return;

//     const row = button.closest("li[data-id]");
//     if(!row) return;
//     const id = row.dataset.id;
//     const action = button.dataset.action;

//     if(action === "toggle"){
//         const target = state.requests.find((r)=> r.id === id);
//         if (!target) return;
//         const nextStatus = target.status === "completed" ? "open": "completed";
//         commmitRequests(updatedRequestById(state.requests,id,{status: nextStatus}))
//     }else if (action === "edit"){
//         const target = state.requests.find((r)=>r.id === id);
//         if( target) populateFormForEdit(target);
//     }else if(action==="delete"){
//         if(state.editingId=== id) resetFormMode();
//         commmitRequests(deleteRequestByID(state.requests,id));
//     }
// });

// searchinput.addEventListener("input",(e)=>{
//     state.query = e.target.value;
//     render();
// });

// filterStatus.addEventListener("change",(e)=>{
//     state.statusFliter = e.target.value;
//     render();
// });

// sortSelect.addEventListener("change",(e)=>{
//     state.sortBy = e.target.value;
//     render();
// });

// loadSampleBtn.addEventListener("click", async ()=>{
//     loadSampleBtn.disabled = true;
//     showBanner("Loding sample requests...");
//     try {
//         const samples = await fetchSampleRequests();
//         commmitRequests(samples);
//         showBanner(`Loaded ${samples.length} sample requests.`)
//     } catch (error) {
//         showBanner(error.message,true);
//     }finally{
//         loadSampleBtn.disabled = false;
//     }
// });

// const inital = loadSavedRequests();
// state.requests= inital.data();
// if(inital.error) showBanner(inital.error,true);
// render();

import {
  validateRequest,
  formatTitle,
  classifyPriority,
  normalizeStatus,
} from "./utils.js";
import {
  filterRequests,
  sortRequests,
  updateRequestById,
  deleteRequestById,
  summarizeRequests,
} from "./store.js";
import {
  loadSavedRequests,
  saveRequests,
  fetchSampleRequests,
} from "./storage.js";

// Single source of truth
const state = {
  requests: [],
  query: "",
  statusFilter: "all",
  sortBy: "newest",
  editingId: null,
};

// DOM References
const form = document.getElementById("request-form");
const formHeading = document.getElementById("form-heading");
const formError = document.getElementById("form-error");
const submitBtn = document.getElementById("submit-btn");
const cancelEditBtn = document.getElementById("cancel-edit-btn");
const listEl = document.getElementById("request-list");
const emptyEl = document.getElementById("empty-state");
const bannerEl = document.getElementById("app-banner");
const searchInput = document.getElementById("search-input");
const filterStatus = document.getElementById("filter-status");
const sortSelect = document.getElementById("sort-select");
const loadSampleBtn = document.getElementById("load-sample-btn");
const deleteAllBtn = document.getElementById("delete-all-btn");

function showBanner(message, isError = false) {
  if (!message) {
    bannerEl.hidden = true;
    bannerEl.textContent = "";
    return;
  }
  bannerEl.textContent = message;
  bannerEl.dataset.type = isError ? "error" : "info";
  bannerEl.hidden = false;
}

function commitRequests(nextRequests) {
  state.requests = nextRequests;
  const saveError = saveRequests(state.requests);
  if (saveError) showBanner(saveError, true);
  render();
}

function resetFormMode() {
  state.editingId = null;
  form.reset();
  formHeading.textContent = "New Request";
  submitBtn.textContent = "Add Request";
  cancelEditBtn.hidden = true;
  formError.hidden = true;
}

function populateFormForEdit(request) {
  state.editingId = request.id;
  formHeading.textContent = "Edit Request";
  submitBtn.textContent = "Save Changes";
  cancelEditBtn.hidden = false;
  form.elements.title.value = request.title;
  form.elements.requester.value = request.requester;
  form.elements.urgency.value = request.urgency ?? 5;
  form.elements.status.value = request.status;
  form.elements.title.focus();
}

function renderRequestRow(req) {
  const li = document.createElement("li");
  li.dataset.id = req.id;

  const title = document.createElement("strong");
  title.textContent = req.title;

  const meta = document.createElement("span");
  meta.textContent = ` • ${req.requester} • Priority: ${req.priority} • Status: ${req.status}`;

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.dataset.action = "toggle";
  toggleBtn.textContent = req.status === "completed" ? "Reopen" : "Complete";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.dataset.action = "edit";
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.dataset.action = "delete";
  deleteBtn.textContent = "Delete";
const buttondiv = document.createElement("div");
buttondiv.append(toggleBtn, editBtn, deleteBtn);
  li.append(title, meta, buttondiv);
  return li;
}

function render() {
  // 1. Update summary counters
  const summary = summarizeRequests(state.requests);
  document.getElementById("count-total").textContent = summary.total;
  document.getElementById("count-open").textContent = summary.byStatus.open || 0;
  document.getElementById("count-progress").textContent =
    summary.byStatus["in-progress"] || 0;
  document.getElementById("count-completed").textContent =
    summary.byStatus.completed || 0;

  // 2. Derive visible items through pure pipeline
  const filtered = filterRequests(state.requests, {
    query: state.query,
    status: state.statusFilter,
  });
  const visible = sortRequests(filtered, state.sortBy);

  // 3. Render list safely without innerHTML injection
  listEl.replaceChildren(...visible.map(renderRequestRow));
  emptyEl.hidden = visible.length > 0;
}

// Form Create & Edit Handler
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fd = new FormData(form);
  const rawInput = {
    title: fd.get("title"),
    requester: fd.get("requester"),
    urgency: Number(fd.get("urgency")),
    status: fd.get("status"),
  };

  const validation = validateRequest(rawInput);
  if (!validation.valid) {
    formError.textContent = validation.error;
    formError.hidden = false;
    return;
  }

  formError.hidden = true;
  const cleanPayload = {
    title: formatTitle(rawInput.title),
    requester: String(rawInput.requester).trim(),
    urgency: rawInput.urgency,
    priority: classifyPriority(rawInput.urgency),
    status: normalizeStatus(rawInput.status),
  };

  if (state.editingId) {
    commitRequests(updateRequestById(state.requests, state.editingId, cleanPayload));
  } else {
    const newRequest = {
      id: crypto.randomUUID(),
      ...cleanPayload,
      createdAt: new Date().toISOString(),
    };
    commitRequests([newRequest, ...state.requests]);
  }

  resetFormMode();
});

cancelEditBtn.addEventListener("click", resetFormMode);

// Event Delegation for Toggle, Edit & Delete
listEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const row = button.closest("li[data-id]");
  if (!row) return;
  const id = row.dataset.id;
  const action = button.dataset.action;

  if (action === "toggle") {
    const target = state.requests.find((r) => r.id === id);
    if (!target) return;
    const nextStatus = target.status === "completed" ? "open" : "completed";
    commitRequests(updateRequestById(state.requests, id, { status: nextStatus }));
  } else if (action === "edit") {
    const target = state.requests.find((r) => r.id === id);
    if (target) populateFormForEdit(target);
  } else if (action === "delete") {
    if (state.editingId === id) resetFormMode();
    commitRequests(deleteRequestById(state.requests, id));
  }
});

// Live Search, Filter & Sort Listeners
searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  render();
});

filterStatus.addEventListener("change", (e) => {
  state.statusFilter = e.target.value;
  render();
});

sortSelect.addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  render();
});

// Async Sample Data Fetch
loadSampleBtn.addEventListener("click", async () => {
  loadSampleBtn.disabled = true;
  showBanner("Loading sample requests...");
  try {
    const samples = await fetchSampleRequests();
    commitRequests(samples);
    showBanner(`Loaded ${samples.length} sample requests.`);
  } catch (error) {
    showBanner(error.message, true);
  } finally {
    loadSampleBtn.disabled = false;
  }
});

deleteAllBtn.addEventListener("click",  () => {
    deleteAllBtn.disabled = false;
try {
    state.requests.forEach(req => {
        commitRequests(deleteRequestById(state.requests, req.id));
    });
    showBanner(`All requests has been deleted`);
   } catch (error) {
     showBanner(error.message, true);
   } finally {
     deleteAllBtn.disabled = false;
   }
});

// Boot Application
const initial = loadSavedRequests();
state.requests = initial.data;
if (initial.error) showBanner(initial.error, true);
render();