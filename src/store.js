// export function filterRequests(requests, {query = "", status = "all"}= {}){
//     const q = String(query).trim().toLowerCase();
//     return requests.filter((req)=>{
//         const matchesStatus = status === "all" || req.status === status;
//         const matchesQuery = !q || req.title.toLowerCase().includes(q) || req.requests.toLowerCase().includes(q);
//         return matchesStatus && matchesQuery;
//     });
// }
// export function sortRequests(requests, sortBy ="newest"){
//     return[...requests].sort((a,b)=> {
//         if (sortBy === "title")return a.title.localeCompare(b.title);
//         const timeA = Date.parse(a.createdAt) || 0;
//         const timeB = Date.parse(b.createdAt) || 0;
//         return sortBy === "oldest" ? timeA - timeB : timeB -timeA;
//     });
// }
// export function updatedRequestById(requests, id, ptach){
//     return requests.map((req)=>
//         req.id === id ? {...req,...ptach, updatedAt: new Date().toISOString() } : req
//     );
// }

// export function deleteRequestByID(requests, id){
//     return requests.filter((req)=> req.id !== id);
// }
// export function summarizeRequests(requests){
//     return requests.reduce(
//         (acc,req) => {
//             acc.total += 1;
//             acc.byStatus[req.status] = (acc.byStatus[req.status]|| 0) +1;
//             return acc;
//         },
//         {total: 0 , byStatus:{ open : 0 , "in-progress":0 , completed : 0}}
//     );
// }



export function filterRequests(requests, { query = "", status = "all" } = {}) {
  const q = String(query).trim().toLowerCase();
  return requests.filter((req) => {
    const matchesStatus = status === "all" || req.status === status;
    const matchesQuery =
      !q ||
      req.title.toLowerCase().includes(q) ||
      req.requester.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
}

export function sortRequests(requests, sortBy = "newest") {
  return [...requests].sort((a, b) => {
    if (sortBy === "title") return a.title.localeCompare(b.title);
    const timeA = Date.parse(a.createdAt) || 0;
    const timeB = Date.parse(b.createdAt) || 0;
    return sortBy === "oldest" ? timeA - timeB : timeB - timeA;
  });
}

export function updateRequestById(requests, id, patch) {
  return requests.map((req) =>
    req.id === id ? { ...req, ...patch, updatedAt: new Date().toISOString() } : req
  );
}

export function deleteRequestById(requests, id) {
  return requests.filter((req) => req.id !== id);
}


export function summarizeRequests(requests) {
  return requests.reduce(
    (acc, req) => {
      acc.total += 1;
      acc.byStatus[req.status] = (acc.byStatus[req.status] || 0) + 1;
      return acc;
    },
    { total: 0, byStatus: { open: 0, "in-progress": 0, completed: 0 } }
  );
}