// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
import e from"https://cdn.jsdelivr.net/gh/stdlib-js/utils-define-nonenumerable-read-only-property@esm/index.mjs";import s from"https://cdn.jsdelivr.net/gh/stdlib-js/strided-base-stride2offset@esm/index.mjs";import{ndarray as t}from"https://cdn.jsdelivr.net/gh/stdlib-js/blas-ext-base-dminheap-sift-down@esm/index.mjs";import r from"https://cdn.jsdelivr.net/gh/stdlib-js/math-base-special-floor@esm/index.mjs";function n(e,s,n,d){var i;if(e<=0)return s;for(i=r((e-1)/2);i>=0;i--)t(e,i,s[d+i*n],s,n,d);return s}function d(e,t,r){return n(e,t,r,s(e,r))}e(d,"ndarray",n);export{d as default,n as ndarray};
//# sourceMappingURL=index.mjs.map
