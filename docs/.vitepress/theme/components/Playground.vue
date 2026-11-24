<script setup lang="ts">
import { ref, computed } from "vue";
import * as lib from "@lib/index";

const props = withDefaults(
  defineProps<{
    code: string;
    title?: string;
  }>(),
  { title: "在线运行" },
);

const editableCode = ref(props.code.trim());
const result = ref<string>("");
const error = ref<string>("");
const ran = ref(false);

const libKeys = Object.keys(lib);
const libValues = Object.values(lib);

const statusClass = computed(() => (error.value ? "pg-error" : "pg-ok"));

function format(value: unknown): string {
  if (value === undefined) return "undefined";
  if (typeof value === "string") return value;
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

async function run() {
  ran.value = true;
  error.value = "";
  result.value = "";
  try {
    const fn = new Function(
      ...libKeys,
      `"use strict"; return (async () => {\n${editableCode.value}\n})();`,
    );
    const value = await fn(...libValues);
    result.value = format(value);
  } catch (e) {
    error.value = format(e);
  }
}

function reset() {
  editableCode.value = props.code.trim();
  result.value = "";
  error.value = "";
  ran.value = false;
}
</script>

<template>
  <div class="playground">
    <div class="pg-head">
      <span class="pg-title">{{ title }}</span>
      <span class="pg-hint">可直接修改代码并运行 · 库函数已全部注入</span>
    </div>

    <textarea
      v-model="editableCode"
      class="pg-editor"
      spellcheck="false"
      rows="5"
      aria-label="示例代码"
    />

    <div class="pg-actions">
      <button class="pg-run" @click="run">运行</button>
      <button class="pg-reset" @click="reset">重置</button>
    </div>

    <div v-if="ran" class="pg-output" :class="statusClass">
      <div class="pg-output-label">{{ error ? "Error" : "Result" }}</div>
      <pre>{{ error || result }}</pre>
    </div>
  </div>
</template>

<style scoped>
.playground {
  margin: 20px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}
.pg-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  flex-wrap: wrap;
}
.pg-title {
  font-weight: 600;
  font-size: 14px;
}
.pg-hint {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.pg-editor {
  display: block;
  width: 100%;
  box-sizing: border-box;
  border: 0;
  padding: 14px 16px;
  background: var(--vp-code-block-bg);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.6;
  resize: vertical;
  outline: none;
}
.pg-actions {
  display: flex;
  gap: 8px;
  padding: 10px 16px;
}
.pg-actions button {
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 6px;
  padding: 5px 16px;
  font-size: 13px;
  cursor: pointer;
  background: transparent;
  color: var(--vp-c-brand-1);
  transition: background 0.2s, color 0.2s;
}
.pg-actions button:hover {
  background: var(--vp-c-brand-soft);
}
.pg-actions .pg-run {
  background: var(--vp-c-brand-1);
  color: #fff;
}
.pg-output {
  border-top: 1px solid var(--vp-c-divider);
  padding: 12px 16px;
  background: var(--vp-c-bg);
}
.pg-output-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 6px;
  color: var(--vp-c-text-3);
}
.pg-output pre {
  margin: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-all;
}
.pg-ok .pg-output-label { color: var(--vp-c-green-1); }
.pg-error .pg-output-label { color: var(--vp-c-red-1); }
.pg-error pre { color: var(--vp-c-red-1); }
</style>
