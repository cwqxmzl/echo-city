"use strict";

/* 本地存储适配层：持久化不可用时，当前页面内仍保留最新值。 */
const AUTO_MEM = Object.create(null);
const hasMemoryValue = key => Object.prototype.hasOwnProperty.call(AUTO_MEM, key);

function storageGet(key) {
  // 写 localStorage 失败后，即使能读到旧持久化值，也必须优先读内存新值。
  if (hasMemoryValue(key)) return AUTO_MEM[key];
  try {
    return localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function storageSet(key, value) {
  const text = String(value);
  try {
    localStorage.setItem(key, text);
    delete AUTO_MEM[key];
    return true;
  } catch (_) {
    AUTO_MEM[key] = text;
    return false;
  }
}

function storageRemove(key) {
  delete AUTO_MEM[key];
  try {
    localStorage.removeItem(key);
    return true;
  } catch (_) {
    return false;
  }
}
