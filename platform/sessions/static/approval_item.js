import { u as S, a as q, W as O } from "./wc-runtime-BBSBE2tV.js";
import { defineComponent as j, computed as u, ref as K, watchEffect as R, onUnmounted as U, openBlock as s, createElementBlock as l, createElementVNode as p, toDisplayString as x, withDirectives as N, createTextVNode as I, unref as f, createCommentVNode as k, createVNode as y, normalizeClass as z, normalizeStyle as V } from "vue";
import { Icon as w } from "@iconify/vue";
import { v as A } from "./cutTitle-D7TT1NGn.js";
import { define as B } from "@wippy-fe/proxy";
const F = ':root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-primary-darkest: 0;--kx-primary-lightest: .132;--kx-ink-primary: var(--p-primary-color);--kx-tint-ground: var(--p-content-background);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@supports (color: color(from red xyz-d65 calc(x*min(1,1 / max(y,.1))) y z)){:host,:root{--kx-ink-primary: color(from var(--p-primary-color) xyz-d65 calc(.9505 - ((.9505 - (x*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1 - ((1 - (y*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1.0891 - ((1.0891 - (z*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) )}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1;--kx-tint-ground: transparent}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1;--kx-tint-ground: transparent}.kx-cut{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-clamp-2{min-width:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden}.kx-chipline{display:flex;flex-wrap:nowrap;align-items:center;gap:6px;min-width:0;overflow:hidden}.kx-chipline>*{flex:none;white-space:nowrap}:host{display:block;color:var(--p-text-color);font-family:inherit}*,*:before,*:after{box-sizing:border-box}.kx-approval{display:flex;flex-direction:column;gap:18px;max-width:640px}.kx-approval-sentence{margin:0;font-size:17px;line-height:1.45;font-weight:600;letter-spacing:-.005em;overflow-wrap:anywhere;color:var(--p-text-color)}.kx-approval-facts{margin:0;display:grid;grid-template-columns:max-content minmax(0,1fr);border-top:1px solid var(--p-content-border-color)}.kx-approval-fact{display:contents}.kx-approval-fact>dt,.kx-approval-fact>dd{display:flex;align-items:center;min-height:38px;border-bottom:1px solid var(--p-content-border-color);font-size:13px;line-height:20px}.kx-approval-fact>dt{padding-right:20px;color:var(--p-text-muted-color)}.kx-approval-fact>dd{margin:0;min-width:0;font-weight:600}.kx-approval-link{display:inline-flex;align-items:center;gap:4px;min-width:0;max-width:100%;color:var(--p-text-color);text-decoration:none;border-radius:4px}.kx-approval-link:hover .kx-cut{text-decoration:underline;text-underline-offset:3px}.kx-approval-link:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset)}.kx-approval-link svg{flex:none;width:15px;height:15px;color:var(--p-text-muted-color)}.kx-approval-link:hover svg{color:inherit}.kx-approval-clock{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:10px;background:var(--kx-surface-1);border:1px solid var(--p-content-border-color)}.kx-approval-clock-line{display:flex;align-items:center;gap:8px;font-size:13px;line-height:20px;font-weight:600;font-variant-numeric:tabular-nums}.kx-approval-clock-line svg{flex:none;width:16px;height:16px;color:var(--p-text-muted-color)}.kx-approval-track{height:4px;border-radius:999px;overflow:hidden;background:color-mix(in srgb,var(--p-text-color) 10%,transparent)}.kx-approval-fill{display:block;height:100%;border-radius:inherit;transform-origin:left center;background:var(--p-text-muted-color);transition:transform 1s linear,background-color .3s ease}.kx-approval-clock.is-urgent{background:var(--kx-wash-warn);border-color:color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-approval-clock.is-urgent svg{color:var(--p-warn-600, var(--p-warn-500))}.kx-approval-clock.is-urgent .kx-approval-fill{background:var(--p-warn-500)}.kx-approval-clock.is-over .kx-approval-clock-line{font-weight:500;color:var(--p-text-muted-color)}.kx-approval-outcome{display:flex;align-items:flex-start;gap:10px;padding:12px 14px;border-radius:10px;border:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-approval-outcome-icon{flex:none;width:20px;height:20px;color:var(--p-text-muted-color)}.kx-approval-outcome-text{display:flex;flex-direction:column;gap:2px;min-width:0;font-size:13px;line-height:20px}.kx-approval-outcome-text strong{font-weight:600;color:var(--p-text-color)}.kx-approval-outcome-text span{color:var(--p-text-muted-color)}.kx-approval-outcome.is-success{background:var(--kx-wash-success);border-color:color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-approval-outcome.is-success .kx-approval-outcome-icon{color:var(--p-success-600, var(--p-success-500))}.kx-approval-outcome.is-danger{background:var(--kx-wash-danger);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-approval-outcome.is-danger .kx-approval-outcome-icon{color:var(--p-danger-600, var(--p-danger-500))}.kx-approval-note{margin:0;display:flex;align-items:flex-start;gap:8px;font-size:13px;line-height:20px;color:var(--p-text-muted-color)}.kx-approval-note svg{flex:none;width:16px;height:16px;margin-top:2px}@media(max-width:480px){.kx-approval{gap:16px}.kx-approval-sentence{font-size:16px}.kx-approval-fact>dt{padding-right:14px}}@media(prefers-reduced-motion:reduce){.kx-approval-fill{transition:none}}';
function t(r) {
  return typeof r == "string" ? r.trim() : "";
}
function D(r) {
  return r !== null && typeof r == "object" && !Array.isArray(r) ? r : {};
}
function W(r) {
  if (!r) return {};
  try {
    return D(JSON.parse(r));
  } catch {
    return {};
  }
}
function Y(r) {
  const o = Date.parse(t(r.expires_at));
  return {
    sessionId: t(r.session_id),
    tool: t(r.tool) || "a tool",
    sentence: t(r.summary),
    agent: t(r.agent),
    conversation: t(r.conversation),
    note: t(r.note),
    expiresAt: Number.isFinite(o) ? o : null
  };
}
const T = 6e4, G = 2 * T;
function H(r, o, g) {
  const e = r - g, a = o !== null && r > o ? r - o : null, i = a === null ? e > 0 ? 1 : 0 : Math.min(1, Math.max(0, e / a));
  if (e <= 0) return { label: "Time is up", fraction: 0, urgent: !0, over: !0 };
  let d;
  if (e < T) {
    const n = Math.ceil(e / 1e3);
    d = n === 1 ? "1 second" : `${n} seconds`;
  } else {
    const n = Math.ceil(e / T);
    n >= 120 ? d = `${Math.round(n / 60)} hours` : d = n === 1 ? "1 minute" : `${n} minutes`;
  }
  return { label: `Answer within ${d}`, fraction: i, urgent: e <= G, over: !1 };
}
const v = "The tool did not run.", $ = "The assistant continues in the conversation.";
function J(r, o, g) {
  if (!r || r === "pending") return null;
  const e = D(g), a = t(e.state), i = t(e.code);
  if (a === "not_run")
    return { tone: "muted", icon: "tabler:player-stop", title: "Approved, but not run", detail: "The run stopped before the tool ran." };
  if (r === "approved" || o === "approve")
    return { tone: "success", icon: "tabler:circle-check", title: "You approved this", detail: $ };
  if (r === "rejected" || o === "reject")
    return { tone: "danger", icon: "tabler:circle-x", title: "You rejected this", detail: v };
  switch (a) {
    case "approved":
      return { tone: "success", icon: "tabler:circle-check", title: "Approved in the chat", detail: $ };
    case "denied":
      return { tone: "danger", icon: "tabler:circle-x", title: "Rejected in the chat", detail: v };
    case "expired":
      return { tone: "muted", icon: "tabler:clock-x", title: "Nobody answered in time", detail: `The wait ended. ${v}` };
    case "cancelled":
      return { tone: "muted", icon: "tabler:player-stop", title: "The run was stopped", detail: `It stopped before an answer. ${v}` };
    case "superseded":
      return { tone: "muted", icon: "tabler:message-forward", title: "A newer message took over", detail: `The conversation moved on. ${v}` };
    case "interrupted":
      return { tone: "muted", icon: "tabler:refresh-alert", title: "The conversation restarted", detail: `The request ended with it. ${v}` };
  }
  switch (i) {
    case "approval_expired":
      return { tone: "muted", icon: "tabler:clock-x", title: "Nobody answered in time", detail: `The wait had ended when you answered. ${v}` };
    case "approval_not_pending":
      return { tone: "muted", icon: "tabler:circle-dashed-check", title: "Already answered", detail: "This request was answered or ended in the conversation." };
    case "approval_stale":
      return { tone: "muted", icon: "tabler:refresh-alert", title: "The request changed", detail: "Open the conversation to see what the assistant asks now." };
    case "approval_not_found":
      return { tone: "muted", icon: "tabler:circle-dashed-x", title: "This request no longer exists", detail: v };
  }
  return { tone: "muted", icon: "tabler:circle-dashed-check", title: "Closed", detail: t(e.message) || "This request no longer waits for you." };
}
const L = ["data-state"], P = {
  class: "kx-approval-sentence",
  "data-testid": "approval-sentence"
}, X = {
  key: 0,
  class: "kx-approval-facts"
}, Q = {
  key: 0,
  class: "kx-approval-fact"
}, Z = {
  class: "kx-cut",
  "data-testid": "approval-agent"
}, rr = {
  key: 1,
  class: "kx-approval-fact"
}, ar = ["href"], or = { class: "kx-cut" }, er = { class: "kx-approval-outcome-text" }, pr = { class: "kx-approval-clock-line" }, cr = {
  role: "timer",
  "aria-live": "off"
}, ir = {
  class: "kx-approval-track",
  "aria-hidden": "true"
}, tr = {
  key: 3,
  class: "kx-approval-note",
  "data-testid": "approval-note"
}, nr = /* @__PURE__ */ j({
  __name: "ApprovalItem",
  setup(r) {
    const o = S(), g = q(), e = u(() => W(o.value.dataMeta)), a = u(() => Y(e.value)), i = u(() => J(o.value.dataStatus ?? "", o.value.dataAction ?? "", e.value.outcome)), d = u(() => a.value.sentence || `Run ${a.value.tool}?`), n = u(() => {
      const c = Number(o.value.dataCreatedAt);
      return Number.isFinite(c) && c > 0 ? c * 1e3 : null;
    }), _ = u(() => a.value.sessionId ? `/sessions/${a.value.sessionId}` : ""), C = K(Date.now());
    let m;
    R(() => {
      const c = !i.value && a.value.expiresAt !== null;
      c && m === void 0 && (m = setInterval(() => {
        C.value = Date.now();
      }, 1e3)), !c && m !== void 0 && (clearInterval(m), m = void 0);
    }), U(() => {
      m !== void 0 && clearInterval(m);
    });
    const h = u(() => a.value.expiresAt === null ? null : H(a.value.expiresAt, n.value, C.value));
    function E(c) {
      !g || c.metaKey || c.ctrlKey || c.shiftKey || c.button !== 0 || (c.preventDefault(), g.openSession(a.value.sessionId));
    }
    return (c, b) => (s(), l("article", {
      class: "kx-approval",
      "data-state": i.value ? "ended" : "waiting"
    }, [
      p("p", P, x(d.value), 1),
      a.value.agent || _.value ? (s(), l("dl", X, [
        a.value.agent ? (s(), l("div", Q, [
          b[0] || (b[0] = p("dt", null, "Asked by", -1)),
          p("dd", null, [
            N((s(), l("span", Z, [
              I(x(a.value.agent), 1)
            ])), [
              [f(A)]
            ])
          ])
        ])) : k("", !0),
        _.value ? (s(), l("div", rr, [
          b[1] || (b[1] = p("dt", null, "Conversation", -1)),
          p("dd", null, [
            p("a", {
              class: "kx-approval-link",
              href: _.value,
              "data-testid": "approval-conversation",
              onClick: E
            }, [
              N((s(), l("span", or, [
                I(x(a.value.conversation || "Open the conversation"), 1)
              ])), [
                [f(A)]
              ]),
              y(f(w), {
                icon: "tabler:arrow-up-right",
                "aria-hidden": "true"
              })
            ], 8, ar)
          ])
        ])) : k("", !0)
      ])) : k("", !0),
      i.value ? (s(), l("section", {
        key: 1,
        class: z(["kx-approval-outcome", `is-${i.value.tone}`]),
        role: "status",
        "data-testid": "approval-outcome"
      }, [
        y(f(w), {
          icon: i.value.icon,
          class: "kx-approval-outcome-icon",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        p("div", er, [
          p("strong", null, x(i.value.title), 1),
          p("span", null, x(i.value.detail), 1)
        ])
      ], 2)) : h.value ? (s(), l("section", {
        key: 2,
        class: z(["kx-approval-clock", { "is-urgent": h.value.urgent, "is-over": h.value.over }]),
        "data-testid": "approval-clock"
      }, [
        p("div", pr, [
          y(f(w), {
            icon: h.value.over ? "tabler:hourglass-off" : "tabler:hourglass-high",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          p("span", cr, x(h.value.label), 1)
        ]),
        p("div", ir, [
          p("span", {
            class: "kx-approval-fill",
            style: V({ transform: `scaleX(${h.value.fraction})` })
          }, null, 4)
        ])
      ], 2)) : k("", !0),
      a.value.note ? (s(), l("p", tr, [
        y(f(w), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        p("span", null, x(a.value.note), 1)
      ])) : k("", !0)
    ], 8, L));
  }
});
class M extends O {
  static get wippyConfig() {
    return {
      propsSchema: {
        type: "object",
        properties: {
          "item-id": { type: "string" },
          content: { type: "string" },
          "data-meta": { type: "string" },
          "data-status": { type: "string" },
          "data-action": { type: "string" },
          "data-created-at": { type: "string" },
          "data-resolved-at": { type: "string" }
        }
      },
      hostCssKeys: [],
      inlineCss: F
    };
  }
  static get vueConfig() {
    return { rootComponent: nr };
  }
}
async function ur() {
  return M;
}
B(import.meta.url, M);
export {
  ur as webComponent
};
//# sourceMappingURL=approval_item.js.map
