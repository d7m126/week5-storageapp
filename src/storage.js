// const STORAGE_KEY = "vanilla_request_tracker_v1"

// export function loadSavedRequests(){
// try{
//     const raw =localStorage.getItem(STORAGE_KEY);
//     if(!raw) return {data: [],error: null};
//     const parsed = JSON.parase(raw);
//     if (!Array.isArray(parsed)){
//         throw new Error("Stored data is corrupted.");
//     }
//     return{ data: parsed, error: null}
// }catch(error){
//     return {data: [], error : `Could not restore Saved requests: ${error.message}`};
// }
// }

// export function saveRequests(requests){
//     try{
//         localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
//         return null;
//     }catch(error){
//         return `Failed to save changes locally: ${error.message}`
//     }
// }

// export async function fetchSampleRequests(url = ".sample-requests.json"){
//     const response = await fetch(url);
//     if(!response.ok){
//         throw new Error (`HTTP ${response.status} while loading sample data.`);
//     }
//     const data = await response.json();
//     if(!Array.isArray(data)){
//         throw new error("Sample JSON must contain an array of requests.")
//     }
//     return data;
// }



const STORAGE_KEY = "vanilla_request_tracker_v1";

export function loadSavedRequests() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { data: [], error: null };
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error("Stored data is corrupted.");
    }
    return { data: parsed, error: null };
  } catch (error) {
    return { data: [], error: `Could not restore saved requests: ${error.message}` };
  }
}

export function saveRequests(requests) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    return null;
  } catch (error) {
    return `Failed to save changes locally: ${error.message}`;
  }
}

export async function fetchSampleRequests(
  url = new URL("./sample-requests.json", import.meta.url),
) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while loading sample data.`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Sample JSON must contain an array of requests.");
  }
  return data;
}