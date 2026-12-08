// export function validateRequest(input){
//     if(!input || typeof input !=="object"){
//         return {valid : false , error: "Invalid request."};
//     }
//     const title = typeof input.title === "string" ? input.title.trim(): "";
//     const requester = typeof input.requester === "string" / input.requester.trim()
//     if( title.length < 3 ){
//         return{ valid: false, error: "Title must be at least 3 characters."};
//     }
//     if( requester.length< 2){
//         return{valid: false, error:"Requester name must be at least 2 characters"};

//     }
//     return{valid: true, error: null};
// }

// export function formatTitle(rawTitle){
//     if (typeof rawTitle !== "string") return "Untitled Request";
//     const cleaned = rawTitle.trim().replace(/\s+/g,"");
//     if(!cleaned) return "Untitled reqest;"
//     return cleaned.charAt(0).toUpperCase + cleaned.slice(1);
// }
// export function classifyproiority(urgencyScore){
//     const score = Number(urgencyScore);
//     if(Number.isNaN(score)) return "low";
//     if (score >=8 ) return "hight";
//     if (score >=4 ) return "medium";
//     return "low";
// }
// export function normalizeStatus(status){
//     const allowed = ["open","in-progress","completed"];
//     return allowed.includes(status)?status: "open";
// }
// export function countByStatus(requests){
//     const counts = {open : 0,"in-progress": 0 , completed: 0};
//     if(!Array.isArray(requests))return counts;

//     for(const item of requests){
//         if (item && Object.prototype.hasOwnProperty.call(counts, item.status)){
//             counts[item.status] +=1;
//         }
//     }
//     return counts;
// }


export function validateRequest(input) {
  if (!input || typeof input !== "object") {
    return { valid: false, error: "Invalid request payload." };
  }
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const requester = typeof input.requester === "string" ? input.requester.trim() : "";

  if (title.length < 3) {
    return { valid: false, error: "Title must be at least 3 characters." };
  }
  if (requester.length < 2) {
    return { valid: false, error: "Requester name must be at least 2 characters." };
  }
  return { valid: true, error: null };
}

export function formatTitle(rawTitle) {
  if (typeof rawTitle !== "string") return "Untitled Request";
  const cleaned = rawTitle.trim().replace(/\s+/g, " ");
  if (!cleaned) return "Untitled Request";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function classifyPriority(urgencyScore) {
  const score = Number(urgencyScore);
  if (Number.isNaN(score)) return "low";
  if (score >= 8) return "high";
  if (score >= 4) return "medium";
  return "low";
}

export function normalizeStatus(status) {
  const allowed = ["open", "in-progress", "completed"];
  return allowed.includes(status) ? status : "open";
}

export function countByStatus(requests) {
  const counts = { open: 0, "in-progress": 0, completed: 0 };
  if (!Array.isArray(requests)) return counts;

  for (const item of requests) {
    if (item && Object.prototype.hasOwnProperty.call(counts, item.status)) {
      counts[item.status] += 1;
    }
  }
  return counts;
}