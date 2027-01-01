"use strict";
window.LipuchkiRewards=(()=>{const key="lipuchki.completed.v1";function read(){try{const v=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(v)?v.filter(x=>typeof x==="string"):[]}catch{return []}}function award(id){const items=[...new Set([...read(),id])];try{localStorage.setItem(key,JSON.stringify(items))}catch{}return items}return {read,award}})();
