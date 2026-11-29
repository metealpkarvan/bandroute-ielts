const storeName = "captures";
let connection;

function openVoiceStore() {
  if (!connection) connection = new Promise((resolve,reject)=>{
    const request = indexedDB.open("bandroute-voice-v1",1);
    request.onupgradeneeded = ()=>{request.result.createObjectStore(storeName,{keyPath:"id"});};
    request.onsuccess = ()=>{
      const db=request.result;
      db.onversionchange=()=>{db.close();connection=null;};
      resolve(db);
    };
    request.onerror = ()=>reject(request.error);
  }).catch(error=>{connection=null;throw error;});
  return connection;
}

async function voiceOperation(mode,operate) {
  const db = await openVoiceStore();
  return new Promise((resolve,reject)=>{
    const tx = db.transaction(storeName,mode);
    const request = operate(tx.objectStore(storeName));
    tx.oncomplete = ()=>resolve(request.result);
    tx.onabort = ()=>reject(tx.error || request.error);
  });
}

export const voiceList = () => voiceOperation("readonly",store=>store.getAll());
export const saveVoice = capture => voiceOperation("readwrite",store=>store.put(capture));
export const deleteVoice = id => voiceOperation("readwrite",store=>store.delete(id));

export function voiceFilename(record) {
  const ext = record.blob.type.includes("mp4") ? "m4a" : record.blob.type.includes("ogg") ? "ogg" : "webm";
  return `bandroute-${record.taskId}-${new Date(record.date).toISOString().slice(0,10)}.${ext}`;
}
