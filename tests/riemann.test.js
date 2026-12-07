// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {TRANSLATIONS} from "../js/i18n.js";
import {NON_TRIVIAL_ZEROS,zetaCriticalStrip,primePiExact,logIntegral,riemannPrimeApprox} from "../js/zeta.js";

test("SPDX and authorship headers",()=>{for(const f of["index.html","styles.css","js/i18n.js","js/zeta.js","js/main.js","tests/riemann.test.js"]){const c=fs.readFileSync(f,"utf8");assert.match(c,/SPDX-License-Identifier:\s*AGPL-3\.0-or-later/);assert.match(c,/Pedro Sordo Martínez/)}});

test("Trilingual keys match across ES, EN, FR",()=>{const k=Object.keys(TRANSLATIONS.es).sort();assert.deepEqual(Object.keys(TRANSLATIONS.en).sort(),k);assert.deepEqual(Object.keys(TRANSLATIONS.fr).sort(),k)});

test("Zeta values and first non-trivial zeros",()=>{const zh=zetaCriticalStrip(.5,0,28);assert.ok(Math.abs(zh.re--1.4603545)<1e-4);for(let i=0;i<3;i++){const z0=zetaCriticalStrip(.5,NON_TRIVIAL_ZEROS[i],32);assert.ok(z0.abs<1e-3)}});

test("Prime counting and Riemann approximation",()=>{assert.equal(primePiExact(30),10);assert.ok(logIntegral(50)>10);assert.ok(Math.abs(riemannPrimeApprox(50,20)-10)<1.5)});
