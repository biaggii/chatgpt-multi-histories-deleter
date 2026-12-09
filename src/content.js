var _ = function(exports) {
  "use strict";
  /**
  * @vue/shared v3.5.13
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **/
  /*! #__NO_SIDE_EFFECTS__ */
  // @__NO_SIDE_EFFECTS__
  function makeMap(str) {
    const map = /* @__PURE__ */ Object.create(null);
    for (const key of str.split(",")) map[key] = 1;
    return (val) => val in map;
  }
  const EMPTY_OBJ = {};
  const EMPTY_ARR = [];
  const NOOP = () => {
  };
  const NO = () => false;
  const isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // uppercase letter
  (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
  const isModelListener = (key) => key.startsWith("onUpdate:");
  const extend = Object.assign;
  const remove = (arr, el) => {
    const i = arr.indexOf(el);
    if (i > -1) {
      arr.splice(i, 1);
    }
  };
  const hasOwnProperty$2 = Object.prototype.hasOwnProperty;
  const hasOwn$1 = (val, key) => hasOwnProperty$2.call(val, key);
  const isArray$1 = Array.isArray;
  const isMap = (val) => toTypeString$1(val) === "[object Map]";
  const isSet = (val) => toTypeString$1(val) === "[object Set]";
  const isDate$1 = (val) => toTypeString$1(val) === "[object Date]";
  const isFunction$1 = (val) => typeof val === "function";
  const isString$1 = (val) => typeof val === "string";
  const isSymbol = (val) => typeof val === "symbol";
  const isObject$1 = (val) => val !== null && typeof val === "object";
  const isPromise$1 = (val) => {
    return (isObject$1(val) || isFunction$1(val)) && isFunction$1(val.then) && isFunction$1(val.catch);
  };
  const objectToString$1 = Object.prototype.toString;
  const toTypeString$1 = (value) => objectToString$1.call(value);
  const toRawType = (value) => {
    return toTypeString$1(value).slice(8, -1);
  };
  const isPlainObject$2 = (val) => toTypeString$1(val) === "[object Object]";
  const isIntegerKey = (key) => isString$1(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
  const isReservedProp = /* @__PURE__ */ makeMap(
    // the leading comma is intentional so empty string "" is also included
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
  );
  const cacheStringFunction = (fn) => {
    const cache2 = /* @__PURE__ */ Object.create(null);
    return (str) => {
      const hit = cache2[str];
      return hit || (cache2[str] = fn(str));
    };
  };
  const camelizeRE = /-(\w)/g;
  const camelize = cacheStringFunction(
    (str) => {
      return str.replace(camelizeRE, (_2, c) => c ? c.toUpperCase() : "");
    }
  );
  const hyphenateRE = /\B([A-Z])/g;
  const hyphenate = cacheStringFunction(
    (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
  );
  const capitalize$1 = cacheStringFunction((str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  });
  const toHandlerKey = cacheStringFunction(
    (str) => {
      const s = str ? `on${capitalize$1(str)}` : ``;
      return s;
    }
  );
  const hasChanged = (value, oldValue) => !Object.is(value, oldValue);
  const invokeArrayFns = (fns, ...arg) => {
    for (let i = 0; i < fns.length; i++) {
      fns[i](...arg);
    }
  };
  const def = (obj, key, value, writable = false) => {
    Object.defineProperty(obj, key, {
      configurable: true,
      enumerable: false,
      writable,
      value
    });
  };
  const looseToNumber = (val) => {
    const n = parseFloat(val);
    return isNaN(n) ? val : n;
  };
  let _globalThis$1;
  const getGlobalThis$1 = () => {
    return _globalThis$1 || (_globalThis$1 = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
  };
  function normalizeStyle(value) {
    if (isArray$1(value)) {
      const res = {};
      for (let i = 0; i < value.length; i++) {
        const item = value[i];
        const normalized = isString$1(item) ? parseStringStyle(item) : normalizeStyle(item);
        if (normalized) {
          for (const key in normalized) {
            res[key] = normalized[key];
          }
        }
      }
      return res;
    } else if (isString$1(value) || isObject$1(value)) {
      return value;
    }
  }
  const listDelimiterRE = /;(?![^(]*\))/g;
  const propertyDelimiterRE = /:([^]+)/;
  const styleCommentRE = /\/\*[^]*?\*\//g;
  function parseStringStyle(cssText) {
    const ret = {};
    cssText.replace(styleCommentRE, "").split(listDelimiterRE).forEach((item) => {
      if (item) {
        const tmp = item.split(propertyDelimiterRE);
        tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
      }
    });
    return ret;
  }
  function normalizeClass(value) {
    let res = "";
    if (isString$1(value)) {
      res = value;
    } else if (isArray$1(value)) {
      for (let i = 0; i < value.length; i++) {
        const normalized = normalizeClass(value[i]);
        if (normalized) {
          res += normalized + " ";
        }
      }
    } else if (isObject$1(value)) {
      for (const name in value) {
        if (value[name]) {
          res += name + " ";
        }
      }
    }
    return res.trim();
  }
  const specialBooleanAttrs = `itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`;
  const isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
  function includeBooleanAttr(value) {
    return !!value || value === "";
  }
  function looseCompareArrays(a, b) {
    if (a.length !== b.length) return false;
    let equal = true;
    for (let i = 0; equal && i < a.length; i++) {
      equal = looseEqual(a[i], b[i]);
    }
    return equal;
  }
  function looseEqual(a, b) {
    if (a === b) return true;
    let aValidType = isDate$1(a);
    let bValidType = isDate$1(b);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? a.getTime() === b.getTime() : false;
    }
    aValidType = isSymbol(a);
    bValidType = isSymbol(b);
    if (aValidType || bValidType) {
      return a === b;
    }
    aValidType = isArray$1(a);
    bValidType = isArray$1(b);
    if (aValidType || bValidType) {
      return aValidType && bValidType ? looseCompareArrays(a, b) : false;
    }
    aValidType = isObject$1(a);
    bValidType = isObject$1(b);
    if (aValidType || bValidType) {
      if (!aValidType || !bValidType) {
        return false;
      }
      const aKeysCount = Object.keys(a).length;
      const bKeysCount = Object.keys(b).length;
      if (aKeysCount !== bKeysCount) {
        return false;
      }
      for (const key in a) {
        const aHasKey = a.hasOwnProperty(key);
        const bHasKey = b.hasOwnProperty(key);
        if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key])) {
          return false;
        }
      }
    }
    return String(a) === String(b);
  }
  const isRef$1 = (val) => {
    return !!(val && val["__v_isRef"] === true);
  };
  const toDisplayString$1 = (val) => {
    return isString$1(val) ? val : val == null ? "" : isArray$1(val) || isObject$1(val) && (val.toString === objectToString$1 || !isFunction$1(val.toString)) ? isRef$1(val) ? toDisplayString$1(val.value) : JSON.stringify(val, replacer, 2) : String(val);
  };
  const replacer = (_key, val) => {
    if (isRef$1(val)) {
      return replacer(_key, val.value);
    } else if (isMap(val)) {
      return {
        [`Map(${val.size})`]: [...val.entries()].reduce(
          (entries, [key, val2], i) => {
            entries[stringifySymbol(key, i) + " =>"] = val2;
            return entries;
          },
          {}
        )
      };
    } else if (isSet(val)) {
      return {
        [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v))
      };
    } else if (isSymbol(val)) {
      return stringifySymbol(val);
    } else if (isObject$1(val) && !isArray$1(val) && !isPlainObject$2(val)) {
      return String(val);
    }
    return val;
  };
  const stringifySymbol = (v, i = "") => {
    var _a;
    return (
      // Symbol.description in es2019+ so we need to cast here to pass
      // the lib: es2016 check
      isSymbol(v) ? `Symbol(${(_a = v.description) != null ? _a : i})` : v
    );
  };
  /**
  * @vue/reactivity v3.5.13
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **/
  let activeEffectScope;
  class EffectScope {
    constructor(detached = false) {
      this.detached = detached;
      this._active = true;
      this.effects = [];
      this.cleanups = [];
      this._isPaused = false;
      this.parent = activeEffectScope;
      if (!detached && activeEffectScope) {
        this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
          this
        ) - 1;
      }
    }
    get active() {
      return this._active;
    }
    pause() {
      if (this._active) {
        this._isPaused = true;
        let i, l;
        if (this.scopes) {
          for (i = 0, l = this.scopes.length; i < l; i++) {
            this.scopes[i].pause();
          }
        }
        for (i = 0, l = this.effects.length; i < l; i++) {
          this.effects[i].pause();
        }
      }
    }
    /**
     * Resumes the effect scope, including all child scopes and effects.
     */
    resume() {
      if (this._active) {
        if (this._isPaused) {
          this._isPaused = false;
          let i, l;
          if (this.scopes) {
            for (i = 0, l = this.scopes.length; i < l; i++) {
              this.scopes[i].resume();
            }
          }
          for (i = 0, l = this.effects.length; i < l; i++) {
            this.effects[i].resume();
          }
        }
      }
    }
    run(fn) {
      if (this._active) {
        const currentEffectScope = activeEffectScope;
        try {
          activeEffectScope = this;
          return fn();
        } finally {
          activeEffectScope = currentEffectScope;
        }
      }
    }
    /**
     * This should only be called on non-detached scopes
     * @internal
     */
    on() {
      activeEffectScope = this;
    }
    /**
     * This should only be called on non-detached scopes
     * @internal
     */
    off() {
      activeEffectScope = this.parent;
    }
    stop(fromParent) {
      if (this._active) {
        this._active = false;
        let i, l;
        for (i = 0, l = this.effects.length; i < l; i++) {
          this.effects[i].stop();
        }
        this.effects.length = 0;
        for (i = 0, l = this.cleanups.length; i < l; i++) {
          this.cleanups[i]();
        }
        this.cleanups.length = 0;
        if (this.scopes) {
          for (i = 0, l = this.scopes.length; i < l; i++) {
            this.scopes[i].stop(true);
          }
          this.scopes.length = 0;
        }
        if (!this.detached && this.parent && !fromParent) {
          const last = this.parent.scopes.pop();
          if (last && last !== this) {
            this.parent.scopes[this.index] = last;
            last.index = this.index;
          }
        }
        this.parent = void 0;
      }
    }
  }
  function effectScope(detached) {
    return new EffectScope(detached);
  }
  function getCurrentScope() {
    return activeEffectScope;
  }
  function onScopeDispose(fn, failSilently = false) {
    if (activeEffectScope) {
      activeEffectScope.cleanups.push(fn);
    }
  }
  let activeSub;
  const pausedQueueEffects = /* @__PURE__ */ new WeakSet();
  class ReactiveEffect {
    constructor(fn) {
      this.fn = fn;
      this.deps = void 0;
      this.depsTail = void 0;
      this.flags = 1 | 4;
      this.next = void 0;
      this.cleanup = void 0;
      this.scheduler = void 0;
      if (activeEffectScope && activeEffectScope.active) {
        activeEffectScope.effects.push(this);
      }
    }
    pause() {
      this.flags |= 64;
    }
    resume() {
      if (this.flags & 64) {
        this.flags &= -65;
        if (pausedQueueEffects.has(this)) {
          pausedQueueEffects.delete(this);
          this.trigger();
        }
      }
    }
    /**
     * @internal
     */
    notify() {
      if (this.flags & 2 && !(this.flags & 32)) {
        return;
      }
      if (!(this.flags & 8)) {
        batch(this);
      }
    }
    run() {
      if (!(this.flags & 1)) {
        return this.fn();
      }
      this.flags |= 2;
      cleanupEffect(this);
      prepareDeps(this);
      const prevEffect = activeSub;
      const prevShouldTrack = shouldTrack;
      activeSub = this;
      shouldTrack = true;
      try {
        return this.fn();
      } finally {
        cleanupDeps(this);
        activeSub = prevEffect;
        shouldTrack = prevShouldTrack;
        this.flags &= -3;
      }
    }
    stop() {
      if (this.flags & 1) {
        for (let link = this.deps; link; link = link.nextDep) {
          removeSub(link);
        }
        this.deps = this.depsTail = void 0;
        cleanupEffect(this);
        this.onStop && this.onStop();
        this.flags &= -2;
      }
    }
    trigger() {
      if (this.flags & 64) {
        pausedQueueEffects.add(this);
      } else if (this.scheduler) {
        this.scheduler();
      } else {
        this.runIfDirty();
      }
    }
    /**
     * @internal
     */
    runIfDirty() {
      if (isDirty(this)) {
        this.run();
      }
    }
    get dirty() {
      return isDirty(this);
    }
  }
  let batchDepth = 0;
  let batchedSub;
  let batchedComputed;
  function batch(sub, isComputed2 = false) {
    sub.flags |= 8;
    if (isComputed2) {
      sub.next = batchedComputed;
      batchedComputed = sub;
      return;
    }
    sub.next = batchedSub;
    batchedSub = sub;
  }
  function startBatch() {
    batchDepth++;
  }
  function endBatch() {
    if (--batchDepth > 0) {
      return;
    }
    if (batchedComputed) {
      let e = batchedComputed;
      batchedComputed = void 0;
      while (e) {
        const next = e.next;
        e.next = void 0;
        e.flags &= -9;
        e = next;
      }
    }
    let error;
    while (batchedSub) {
      let e = batchedSub;
      batchedSub = void 0;
      while (e) {
        const next = e.next;
        e.next = void 0;
        e.flags &= -9;
        if (e.flags & 1) {
          try {
            ;
            e.trigger();
          } catch (err) {
            if (!error) error = err;
          }
        }
        e = next;
      }
    }
    if (error) throw error;
  }
  function prepareDeps(sub) {
    for (let link = sub.deps; link; link = link.nextDep) {
      link.version = -1;
      link.prevActiveLink = link.dep.activeLink;
      link.dep.activeLink = link;
    }
  }
  function cleanupDeps(sub) {
    let head;
    let tail = sub.depsTail;
    let link = tail;
    while (link) {
      const prev = link.prevDep;
      if (link.version === -1) {
        if (link === tail) tail = prev;
        removeSub(link);
        removeDep(link);
      } else {
        head = link;
      }
      link.dep.activeLink = link.prevActiveLink;
      link.prevActiveLink = void 0;
      link = prev;
    }
    sub.deps = head;
    sub.depsTail = tail;
  }
  function isDirty(sub) {
    for (let link = sub.deps; link; link = link.nextDep) {
      if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
        return true;
      }
    }
    if (sub._dirty) {
      return true;
    }
    return false;
  }
  function refreshComputed(computed2) {
    if (computed2.flags & 4 && !(computed2.flags & 16)) {
      return;
    }
    computed2.flags &= -17;
    if (computed2.globalVersion === globalVersion) {
      return;
    }
    computed2.globalVersion = globalVersion;
    const dep = computed2.dep;
    computed2.flags |= 2;
    if (dep.version > 0 && !computed2.isSSR && computed2.deps && !isDirty(computed2)) {
      computed2.flags &= -3;
      return;
    }
    const prevSub = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = computed2;
    shouldTrack = true;
    try {
      prepareDeps(computed2);
      const value = computed2.fn(computed2._value);
      if (dep.version === 0 || hasChanged(value, computed2._value)) {
        computed2._value = value;
        dep.version++;
      }
    } catch (err) {
      dep.version++;
      throw err;
    } finally {
      activeSub = prevSub;
      shouldTrack = prevShouldTrack;
      cleanupDeps(computed2);
      computed2.flags &= -3;
    }
  }
  function removeSub(link, soft = false) {
    const { dep, prevSub, nextSub } = link;
    if (prevSub) {
      prevSub.nextSub = nextSub;
      link.prevSub = void 0;
    }
    if (nextSub) {
      nextSub.prevSub = prevSub;
      link.nextSub = void 0;
    }
    if (dep.subs === link) {
      dep.subs = prevSub;
      if (!prevSub && dep.computed) {
        dep.computed.flags &= -5;
        for (let l = dep.computed.deps; l; l = l.nextDep) {
          removeSub(l, true);
        }
      }
    }
    if (!soft && !--dep.sc && dep.map) {
      dep.map.delete(dep.key);
    }
  }
  function removeDep(link) {
    const { prevDep, nextDep } = link;
    if (prevDep) {
      prevDep.nextDep = nextDep;
      link.prevDep = void 0;
    }
    if (nextDep) {
      nextDep.prevDep = prevDep;
      link.nextDep = void 0;
    }
  }
  let shouldTrack = true;
  const trackStack = [];
  function pauseTracking() {
    trackStack.push(shouldTrack);
    shouldTrack = false;
  }
  function resetTracking() {
    const last = trackStack.pop();
    shouldTrack = last === void 0 ? true : last;
  }
  function cleanupEffect(e) {
    const { cleanup } = e;
    e.cleanup = void 0;
    if (cleanup) {
      const prevSub = activeSub;
      activeSub = void 0;
      try {
        cleanup();
      } finally {
        activeSub = prevSub;
      }
    }
  }
  let globalVersion = 0;
  class Link {
    constructor(sub, dep) {
      this.sub = sub;
      this.dep = dep;
      this.version = dep.version;
      this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
    }
  }
  class Dep {
    constructor(computed2) {
      this.computed = computed2;
      this.version = 0;
      this.activeLink = void 0;
      this.subs = void 0;
      this.map = void 0;
      this.key = void 0;
      this.sc = 0;
    }
    track(debugInfo) {
      if (!activeSub || !shouldTrack || activeSub === this.computed) {
        return;
      }
      let link = this.activeLink;
      if (link === void 0 || link.sub !== activeSub) {
        link = this.activeLink = new Link(activeSub, this);
        if (!activeSub.deps) {
          activeSub.deps = activeSub.depsTail = link;
        } else {
          link.prevDep = activeSub.depsTail;
          activeSub.depsTail.nextDep = link;
          activeSub.depsTail = link;
        }
        addSub(link);
      } else if (link.version === -1) {
        link.version = this.version;
        if (link.nextDep) {
          const next = link.nextDep;
          next.prevDep = link.prevDep;
          if (link.prevDep) {
            link.prevDep.nextDep = next;
          }
          link.prevDep = activeSub.depsTail;
          link.nextDep = void 0;
          activeSub.depsTail.nextDep = link;
          activeSub.depsTail = link;
          if (activeSub.deps === link) {
            activeSub.deps = next;
          }
        }
      }
      return link;
    }
    trigger(debugInfo) {
      this.version++;
      globalVersion++;
      this.notify(debugInfo);
    }
    notify(debugInfo) {
      startBatch();
      try {
        if (false) ;
        for (let link = this.subs; link; link = link.prevSub) {
          if (link.sub.notify()) {
            ;
            link.sub.dep.notify();
          }
        }
      } finally {
        endBatch();
      }
    }
  }
  function addSub(link) {
    link.dep.sc++;
    if (link.sub.flags & 4) {
      const computed2 = link.dep.computed;
      if (computed2 && !link.dep.subs) {
        computed2.flags |= 4 | 16;
        for (let l = computed2.deps; l; l = l.nextDep) {
          addSub(l);
        }
      }
      const currentTail = link.dep.subs;
      if (currentTail !== link) {
        link.prevSub = currentTail;
        if (currentTail) currentTail.nextSub = link;
      }
      link.dep.subs = link;
    }
  }
  const targetMap = /* @__PURE__ */ new WeakMap();
  const ITERATE_KEY = Symbol(
    ""
  );
  const MAP_KEY_ITERATE_KEY = Symbol(
    ""
  );
  const ARRAY_ITERATE_KEY = Symbol(
    ""
  );
  function track(target, type, key) {
    if (shouldTrack && activeSub) {
      let depsMap = targetMap.get(target);
      if (!depsMap) {
        targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
      }
      let dep = depsMap.get(key);
      if (!dep) {
        depsMap.set(key, dep = new Dep());
        dep.map = depsMap;
        dep.key = key;
      }
      {
        dep.track();
      }
    }
  }
  function trigger(target, type, key, newValue, oldValue, oldTarget) {
    const depsMap = targetMap.get(target);
    if (!depsMap) {
      globalVersion++;
      return;
    }
    const run = (dep) => {
      if (dep) {
        {
          dep.trigger();
        }
      }
    };
    startBatch();
    if (type === "clear") {
      depsMap.forEach(run);
    } else {
      const targetIsArray = isArray$1(target);
      const isArrayIndex = targetIsArray && isIntegerKey(key);
      if (targetIsArray && key === "length") {
        const newLength = Number(newValue);
        depsMap.forEach((dep, key2) => {
          if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
            run(dep);
          }
        });
      } else {
        if (key !== void 0 || depsMap.has(void 0)) {
          run(depsMap.get(key));
        }
        if (isArrayIndex) {
          run(depsMap.get(ARRAY_ITERATE_KEY));
        }
        switch (type) {
          case "add":
            if (!targetIsArray) {
              run(depsMap.get(ITERATE_KEY));
              if (isMap(target)) {
                run(depsMap.get(MAP_KEY_ITERATE_KEY));
              }
            } else if (isArrayIndex) {
              run(depsMap.get("length"));
            }
            break;
          case "delete":
            if (!targetIsArray) {
              run(depsMap.get(ITERATE_KEY));
              if (isMap(target)) {
                run(depsMap.get(MAP_KEY_ITERATE_KEY));
              }
            }
            break;
          case "set":
            if (isMap(target)) {
              run(depsMap.get(ITERATE_KEY));
            }
            break;
        }
      }
    }
    endBatch();
  }
  function getDepFromReactive(object, key) {
    const depMap = targetMap.get(object);
    return depMap && depMap.get(key);
  }
  function reactiveReadArray(array) {
    const raw = toRaw(array);
    if (raw === array) return raw;
    track(raw, "iterate", ARRAY_ITERATE_KEY);
    return isShallow(array) ? raw : raw.map(toReactive);
  }
  function shallowReadArray(arr) {
    track(arr = toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
    return arr;
  }
  const arrayInstrumentations = {
    __proto__: null,
    [Symbol.iterator]() {
      return iterator(this, Symbol.iterator, toReactive);
    },
    concat(...args) {
      return reactiveReadArray(this).concat(
        ...args.map((x) => isArray$1(x) ? reactiveReadArray(x) : x)
      );
    },
    entries() {
      return iterator(this, "entries", (value) => {
        value[1] = toReactive(value[1]);
        return value;
      });
    },
    every(fn, thisArg) {
      return apply$1(this, "every", fn, thisArg, void 0, arguments);
    },
    filter(fn, thisArg) {
      return apply$1(this, "filter", fn, thisArg, (v) => v.map(toReactive), arguments);
    },
    find(fn, thisArg) {
      return apply$1(this, "find", fn, thisArg, toReactive, arguments);
    },
    findIndex(fn, thisArg) {
      return apply$1(this, "findIndex", fn, thisArg, void 0, arguments);
    },
    findLast(fn, thisArg) {
      return apply$1(this, "findLast", fn, thisArg, toReactive, arguments);
    },
    findLastIndex(fn, thisArg) {
      return apply$1(this, "findLastIndex", fn, thisArg, void 0, arguments);
    },
    // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
    forEach(fn, thisArg) {
      return apply$1(this, "forEach", fn, thisArg, void 0, arguments);
    },
    includes(...args) {
      return searchProxy(this, "includes", args);
    },
    indexOf(...args) {
      return searchProxy(this, "indexOf", args);
    },
    join(separator) {
      return reactiveReadArray(this).join(separator);
    },
    // keys() iterator only reads `length`, no optimisation required
    lastIndexOf(...args) {
      return searchProxy(this, "lastIndexOf", args);
    },
    map(fn, thisArg) {
      return apply$1(this, "map", fn, thisArg, void 0, arguments);
    },
    pop() {
      return noTracking(this, "pop");
    },
    push(...args) {
      return noTracking(this, "push", args);
    },
    reduce(fn, ...args) {
      return reduce(this, "reduce", fn, args);
    },
    reduceRight(fn, ...args) {
      return reduce(this, "reduceRight", fn, args);
    },
    shift() {
      return noTracking(this, "shift");
    },
    // slice could use ARRAY_ITERATE but also seems to beg for range tracking
    some(fn, thisArg) {
      return apply$1(this, "some", fn, thisArg, void 0, arguments);
    },
    splice(...args) {
      return noTracking(this, "splice", args);
    },
    toReversed() {
      return reactiveReadArray(this).toReversed();
    },
    toSorted(comparer) {
      return reactiveReadArray(this).toSorted(comparer);
    },
    toSpliced(...args) {
      return reactiveReadArray(this).toSpliced(...args);
    },
    unshift(...args) {
      return noTracking(this, "unshift", args);
    },
    values() {
      return iterator(this, "values", toReactive);
    }
  };
  function iterator(self2, method, wrapValue) {
    const arr = shallowReadArray(self2);
    const iter = arr[method]();
    if (arr !== self2 && !isShallow(self2)) {
      iter._next = iter.next;
      iter.next = () => {
        const result = iter._next();
        if (result.value) {
          result.value = wrapValue(result.value);
        }
        return result;
      };
    }
    return iter;
  }
  const arrayProto = Array.prototype;
  function apply$1(self2, method, fn, thisArg, wrappedRetFn, args) {
    const arr = shallowReadArray(self2);
    const needsWrap = arr !== self2 && !isShallow(self2);
    const methodFn = arr[method];
    if (methodFn !== arrayProto[method]) {
      const result2 = methodFn.apply(self2, args);
      return needsWrap ? toReactive(result2) : result2;
    }
    let wrappedFn = fn;
    if (arr !== self2) {
      if (needsWrap) {
        wrappedFn = function(item, index) {
          return fn.call(this, toReactive(item), index, self2);
        };
      } else if (fn.length > 2) {
        wrappedFn = function(item, index) {
          return fn.call(this, item, index, self2);
        };
      }
    }
    const result = methodFn.call(arr, wrappedFn, thisArg);
    return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
  }
  function reduce(self2, method, fn, args) {
    const arr = shallowReadArray(self2);
    let wrappedFn = fn;
    if (arr !== self2) {
      if (!isShallow(self2)) {
        wrappedFn = function(acc, item, index) {
          return fn.call(this, acc, toReactive(item), index, self2);
        };
      } else if (fn.length > 3) {
        wrappedFn = function(acc, item, index) {
          return fn.call(this, acc, item, index, self2);
        };
      }
    }
    return arr[method](wrappedFn, ...args);
  }
  function searchProxy(self2, method, args) {
    const arr = toRaw(self2);
    track(arr, "iterate", ARRAY_ITERATE_KEY);
    const res = arr[method](...args);
    if ((res === -1 || res === false) && isProxy(args[0])) {
      args[0] = toRaw(args[0]);
      return arr[method](...args);
    }
    return res;
  }
  function noTracking(self2, method, args = []) {
    pauseTracking();
    startBatch();
    const res = toRaw(self2)[method].apply(self2, args);
    endBatch();
    resetTracking();
    return res;
  }
  const isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
  const builtInSymbols = new Set(
    /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
  );
  function hasOwnProperty$1(key) {
    if (!isSymbol(key)) key = String(key);
    const obj = toRaw(this);
    track(obj, "has", key);
    return obj.hasOwnProperty(key);
  }
  class BaseReactiveHandler {
    constructor(_isReadonly = false, _isShallow = false) {
      this._isReadonly = _isReadonly;
      this._isShallow = _isShallow;
    }
    get(target, key, receiver) {
      if (key === "__v_skip") return target["__v_skip"];
      const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
      if (key === "__v_isReactive") {
        return !isReadonly2;
      } else if (key === "__v_isReadonly") {
        return isReadonly2;
      } else if (key === "__v_isShallow") {
        return isShallow2;
      } else if (key === "__v_raw") {
        if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
        // this means the receiver is a user proxy of the reactive proxy
        Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
          return target;
        }
        return;
      }
      const targetIsArray = isArray$1(target);
      if (!isReadonly2) {
        let fn;
        if (targetIsArray && (fn = arrayInstrumentations[key])) {
          return fn;
        }
        if (key === "hasOwnProperty") {
          return hasOwnProperty$1;
        }
      }
      const res = Reflect.get(
        target,
        key,
        // if this is a proxy wrapping a ref, return methods using the raw ref
        // as receiver so that we don't have to call `toRaw` on the ref in all
        // its class methods
        isRef(target) ? target : receiver
      );
      if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
        return res;
      }
      if (!isReadonly2) {
        track(target, "get", key);
      }
      if (isShallow2) {
        return res;
      }
      if (isRef(res)) {
        return targetIsArray && isIntegerKey(key) ? res : res.value;
      }
      if (isObject$1(res)) {
        return isReadonly2 ? readonly(res) : reactive(res);
      }
      return res;
    }
  }
  class MutableReactiveHandler extends BaseReactiveHandler {
    constructor(isShallow2 = false) {
      super(false, isShallow2);
    }
    set(target, key, value, receiver) {
      let oldValue = target[key];
      if (!this._isShallow) {
        const isOldValueReadonly = isReadonly(oldValue);
        if (!isShallow(value) && !isReadonly(value)) {
          oldValue = toRaw(oldValue);
          value = toRaw(value);
        }
        if (!isArray$1(target) && isRef(oldValue) && !isRef(value)) {
          if (isOldValueReadonly) {
            return false;
          } else {
            oldValue.value = value;
            return true;
          }
        }
      }
      const hadKey = isArray$1(target) && isIntegerKey(key) ? Number(key) < target.length : hasOwn$1(target, key);
      const result = Reflect.set(
        target,
        key,
        value,
        isRef(target) ? target : receiver
      );
      if (target === toRaw(receiver)) {
        if (!hadKey) {
          trigger(target, "add", key, value);
        } else if (hasChanged(value, oldValue)) {
          trigger(target, "set", key, value);
        }
      }
      return result;
    }
    deleteProperty(target, key) {
      const hadKey = hasOwn$1(target, key);
      target[key];
      const result = Reflect.deleteProperty(target, key);
      if (result && hadKey) {
        trigger(target, "delete", key, void 0);
      }
      return result;
    }
    has(target, key) {
      const result = Reflect.has(target, key);
      if (!isSymbol(key) || !builtInSymbols.has(key)) {
        track(target, "has", key);
      }
      return result;
    }
    ownKeys(target) {
      track(
        target,
        "iterate",
        isArray$1(target) ? "length" : ITERATE_KEY
      );
      return Reflect.ownKeys(target);
    }
  }
  class ReadonlyReactiveHandler extends BaseReactiveHandler {
    constructor(isShallow2 = false) {
      super(true, isShallow2);
    }
    set(target, key) {
      return true;
    }
    deleteProperty(target, key) {
      return true;
    }
  }
  const mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
  const readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
  const shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
  const shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
  const toShallow = (value) => value;
  const getProto = (v) => Reflect.getPrototypeOf(v);
  function createIterableMethod(method, isReadonly2, isShallow2) {
    return function(...args) {
      const target = this["__v_raw"];
      const rawTarget = toRaw(target);
      const targetIsMap = isMap(rawTarget);
      const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
      const isKeyOnly = method === "keys" && targetIsMap;
      const innerIterator = target[method](...args);
      const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
      !isReadonly2 && track(
        rawTarget,
        "iterate",
        isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
      );
      return {
        // iterator protocol
        next() {
          const { value, done } = innerIterator.next();
          return done ? { value, done } : {
            value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
            done
          };
        },
        // iterable protocol
        [Symbol.iterator]() {
          return this;
        }
      };
    };
  }
  function createReadonlyMethod(type) {
    return function(...args) {
      return type === "delete" ? false : type === "clear" ? void 0 : this;
    };
  }
  function createInstrumentations(readonly2, shallow) {
    const instrumentations = {
      get(key) {
        const target = this["__v_raw"];
        const rawTarget = toRaw(target);
        const rawKey = toRaw(key);
        if (!readonly2) {
          if (hasChanged(key, rawKey)) {
            track(rawTarget, "get", key);
          }
          track(rawTarget, "get", rawKey);
        }
        const { has } = getProto(rawTarget);
        const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
        if (has.call(rawTarget, key)) {
          return wrap(target.get(key));
        } else if (has.call(rawTarget, rawKey)) {
          return wrap(target.get(rawKey));
        } else if (target !== rawTarget) {
          target.get(key);
        }
      },
      get size() {
        const target = this["__v_raw"];
        !readonly2 && track(toRaw(target), "iterate", ITERATE_KEY);
        return Reflect.get(target, "size", target);
      },
      has(key) {
        const target = this["__v_raw"];
        const rawTarget = toRaw(target);
        const rawKey = toRaw(key);
        if (!readonly2) {
          if (hasChanged(key, rawKey)) {
            track(rawTarget, "has", key);
          }
          track(rawTarget, "has", rawKey);
        }
        return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
      },
      forEach(callback, thisArg) {
        const observed = this;
        const target = observed["__v_raw"];
        const rawTarget = toRaw(target);
        const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
        !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
        return target.forEach((value, key) => {
          return callback.call(thisArg, wrap(value), wrap(key), observed);
        });
      }
    };
    extend(
      instrumentations,
      readonly2 ? {
        add: createReadonlyMethod("add"),
        set: createReadonlyMethod("set"),
        delete: createReadonlyMethod("delete"),
        clear: createReadonlyMethod("clear")
      } : {
        add(value) {
          if (!shallow && !isShallow(value) && !isReadonly(value)) {
            value = toRaw(value);
          }
          const target = toRaw(this);
          const proto = getProto(target);
          const hadKey = proto.has.call(target, value);
          if (!hadKey) {
            target.add(value);
            trigger(target, "add", value, value);
          }
          return this;
        },
        set(key, value) {
          if (!shallow && !isShallow(value) && !isReadonly(value)) {
            value = toRaw(value);
          }
          const target = toRaw(this);
          const { has, get: get2 } = getProto(target);
          let hadKey = has.call(target, key);
          if (!hadKey) {
            key = toRaw(key);
            hadKey = has.call(target, key);
          }
          const oldValue = get2.call(target, key);
          target.set(key, value);
          if (!hadKey) {
            trigger(target, "add", key, value);
          } else if (hasChanged(value, oldValue)) {
            trigger(target, "set", key, value);
          }
          return this;
        },
        delete(key) {
          const target = toRaw(this);
          const { has, get: get2 } = getProto(target);
          let hadKey = has.call(target, key);
          if (!hadKey) {
            key = toRaw(key);
            hadKey = has.call(target, key);
          }
          get2 ? get2.call(target, key) : void 0;
          const result = target.delete(key);
          if (hadKey) {
            trigger(target, "delete", key, void 0);
          }
          return result;
        },
        clear() {
          const target = toRaw(this);
          const hadItems = target.size !== 0;
          const result = target.clear();
          if (hadItems) {
            trigger(
              target,
              "clear",
              void 0,
              void 0
            );
          }
          return result;
        }
      }
    );
    const iteratorMethods = [
      "keys",
      "values",
      "entries",
      Symbol.iterator
    ];
    iteratorMethods.forEach((method) => {
      instrumentations[method] = createIterableMethod(method, readonly2, shallow);
    });
    return instrumentations;
  }
  function createInstrumentationGetter(isReadonly2, shallow) {
    const instrumentations = createInstrumentations(isReadonly2, shallow);
    return (target, key, receiver) => {
      if (key === "__v_isReactive") {
        return !isReadonly2;
      } else if (key === "__v_isReadonly") {
        return isReadonly2;
      } else if (key === "__v_raw") {
        return target;
      }
      return Reflect.get(
        hasOwn$1(instrumentations, key) && key in target ? instrumentations : target,
        key,
        receiver
      );
    };
  }
  const mutableCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(false, false)
  };
  const shallowCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(false, true)
  };
  const readonlyCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(true, false)
  };
  const shallowReadonlyCollectionHandlers = {
    get: /* @__PURE__ */ createInstrumentationGetter(true, true)
  };
  const reactiveMap = /* @__PURE__ */ new WeakMap();
  const shallowReactiveMap = /* @__PURE__ */ new WeakMap();
  const readonlyMap = /* @__PURE__ */ new WeakMap();
  const shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
  function targetTypeMap(rawType) {
    switch (rawType) {
      case "Object":
      case "Array":
        return 1;
      case "Map":
      case "Set":
      case "WeakMap":
      case "WeakSet":
        return 2;
      default:
        return 0;
    }
  }
  function getTargetType(value) {
    return value["__v_skip"] || !Object.isExtensible(value) ? 0 : targetTypeMap(toRawType(value));
  }
  function reactive(target) {
    if (isReadonly(target)) {
      return target;
    }
    return createReactiveObject(
      target,
      false,
      mutableHandlers,
      mutableCollectionHandlers,
      reactiveMap
    );
  }
  function shallowReactive(target) {
    return createReactiveObject(
      target,
      false,
      shallowReactiveHandlers,
      shallowCollectionHandlers,
      shallowReactiveMap
    );
  }
  function readonly(target) {
    return createReactiveObject(
      target,
      true,
      readonlyHandlers,
      readonlyCollectionHandlers,
      readonlyMap
    );
  }
  function shallowReadonly(target) {
    return createReactiveObject(
      target,
      true,
      shallowReadonlyHandlers,
      shallowReadonlyCollectionHandlers,
      shallowReadonlyMap
    );
  }
  function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
    if (!isObject$1(target)) {
      return target;
    }
    if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
      return target;
    }
    const existingProxy = proxyMap.get(target);
    if (existingProxy) {
      return existingProxy;
    }
    const targetType = getTargetType(target);
    if (targetType === 0) {
      return target;
    }
    const proxy = new Proxy(
      target,
      targetType === 2 ? collectionHandlers : baseHandlers
    );
    proxyMap.set(target, proxy);
    return proxy;
  }
  function isReactive(value) {
    if (isReadonly(value)) {
      return isReactive(value["__v_raw"]);
    }
    return !!(value && value["__v_isReactive"]);
  }
  function isReadonly(value) {
    return !!(value && value["__v_isReadonly"]);
  }
  function isShallow(value) {
    return !!(value && value["__v_isShallow"]);
  }
  function isProxy(value) {
    return value ? !!value["__v_raw"] : false;
  }
  function toRaw(observed) {
    const raw = observed && observed["__v_raw"];
    return raw ? toRaw(raw) : observed;
  }
  function markRaw(value) {
    if (!hasOwn$1(value, "__v_skip") && Object.isExtensible(value)) {
      def(value, "__v_skip", true);
    }
    return value;
  }
  const toReactive = (value) => isObject$1(value) ? reactive(value) : value;
  const toReadonly = (value) => isObject$1(value) ? readonly(value) : value;
  function isRef(r) {
    return r ? r["__v_isRef"] === true : false;
  }
  function ref(value) {
    return createRef(value, false);
  }
  function shallowRef(value) {
    return createRef(value, true);
  }
  function createRef(rawValue, shallow) {
    if (isRef(rawValue)) {
      return rawValue;
    }
    return new RefImpl(rawValue, shallow);
  }
  class RefImpl {
    constructor(value, isShallow2) {
      this.dep = new Dep();
      this["__v_isRef"] = true;
      this["__v_isShallow"] = false;
      this._rawValue = isShallow2 ? value : toRaw(value);
      this._value = isShallow2 ? value : toReactive(value);
      this["__v_isShallow"] = isShallow2;
    }
    get value() {
      {
        this.dep.track();
      }
      return this._value;
    }
    set value(newValue) {
      const oldValue = this._rawValue;
      const useDirectValue = this["__v_isShallow"] || isShallow(newValue) || isReadonly(newValue);
      newValue = useDirectValue ? newValue : toRaw(newValue);
      if (hasChanged(newValue, oldValue)) {
        this._rawValue = newValue;
        this._value = useDirectValue ? newValue : toReactive(newValue);
        {
          this.dep.trigger();
        }
      }
    }
  }
  function unref(ref2) {
    return isRef(ref2) ? ref2.value : ref2;
  }
  const shallowUnwrapHandlers = {
    get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
    set: (target, key, value, receiver) => {
      const oldValue = target[key];
      if (isRef(oldValue) && !isRef(value)) {
        oldValue.value = value;
        return true;
      } else {
        return Reflect.set(target, key, value, receiver);
      }
    }
  };
  function proxyRefs(objectWithRefs) {
    return isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
  }
  function toRefs(object) {
    const ret = isArray$1(object) ? new Array(object.length) : {};
    for (const key in object) {
      ret[key] = propertyToRef(object, key);
    }
    return ret;
  }
  class ObjectRefImpl {
    constructor(_object, _key, _defaultValue) {
      this._object = _object;
      this._key = _key;
      this._defaultValue = _defaultValue;
      this["__v_isRef"] = true;
      this._value = void 0;
    }
    get value() {
      const val = this._object[this._key];
      return this._value = val === void 0 ? this._defaultValue : val;
    }
    set value(newVal) {
      this._object[this._key] = newVal;
    }
    get dep() {
      return getDepFromReactive(toRaw(this._object), this._key);
    }
  }
  function propertyToRef(source, key, defaultValue) {
    const val = source[key];
    return isRef(val) ? val : new ObjectRefImpl(source, key, defaultValue);
  }
  class ComputedRefImpl {
    constructor(fn, setter, isSSR) {
      this.fn = fn;
      this.setter = setter;
      this._value = void 0;
      this.dep = new Dep(this);
      this.__v_isRef = true;
      this.deps = void 0;
      this.depsTail = void 0;
      this.flags = 16;
      this.globalVersion = globalVersion - 1;
      this.next = void 0;
      this.effect = this;
      this["__v_isReadonly"] = !setter;
      this.isSSR = isSSR;
    }
    /**
     * @internal
     */
    notify() {
      this.flags |= 16;
      if (!(this.flags & 8) && // avoid infinite self recursion
      activeSub !== this) {
        batch(this, true);
        return true;
      }
    }
    get value() {
      const link = this.dep.track();
      refreshComputed(this);
      if (link) {
        link.version = this.dep.version;
      }
      return this._value;
    }
    set value(newValue) {
      if (this.setter) {
        this.setter(newValue);
      }
    }
  }
  function computed$1(getterOrOptions, debugOptions, isSSR = false) {
    let getter;
    let setter;
    if (isFunction$1(getterOrOptions)) {
      getter = getterOrOptions;
    } else {
      getter = getterOrOptions.get;
      setter = getterOrOptions.set;
    }
    const cRef = new ComputedRefImpl(getter, setter, isSSR);
    return cRef;
  }
  const INITIAL_WATCHER_VALUE = {};
  const cleanupMap = /* @__PURE__ */ new WeakMap();
  let activeWatcher = void 0;
  function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
    if (owner) {
      let cleanups = cleanupMap.get(owner);
      if (!cleanups) cleanupMap.set(owner, cleanups = []);
      cleanups.push(cleanupFn);
    }
  }
  function watch$1(source, cb, options = EMPTY_OBJ) {
    const { immediate, deep, once, scheduler, augmentJob, call } = options;
    const reactiveGetter = (source2) => {
      if (deep) return source2;
      if (isShallow(source2) || deep === false || deep === 0)
        return traverse(source2, 1);
      return traverse(source2);
    };
    let effect2;
    let getter;
    let cleanup;
    let boundCleanup;
    let forceTrigger = false;
    let isMultiSource = false;
    if (isRef(source)) {
      getter = () => source.value;
      forceTrigger = isShallow(source);
    } else if (isReactive(source)) {
      getter = () => reactiveGetter(source);
      forceTrigger = true;
    } else if (isArray$1(source)) {
      isMultiSource = true;
      forceTrigger = source.some((s) => isReactive(s) || isShallow(s));
      getter = () => source.map((s) => {
        if (isRef(s)) {
          return s.value;
        } else if (isReactive(s)) {
          return reactiveGetter(s);
        } else if (isFunction$1(s)) {
          return call ? call(s, 2) : s();
        } else ;
      });
    } else if (isFunction$1(source)) {
      if (cb) {
        getter = call ? () => call(source, 2) : source;
      } else {
        getter = () => {
          if (cleanup) {
            pauseTracking();
            try {
              cleanup();
            } finally {
              resetTracking();
            }
          }
          const currentEffect = activeWatcher;
          activeWatcher = effect2;
          try {
            return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
          } finally {
            activeWatcher = currentEffect;
          }
        };
      }
    } else {
      getter = NOOP;
    }
    if (cb && deep) {
      const baseGetter = getter;
      const depth = deep === true ? Infinity : deep;
      getter = () => traverse(baseGetter(), depth);
    }
    const scope = getCurrentScope();
    const watchHandle = () => {
      effect2.stop();
      if (scope && scope.active) {
        remove(scope.effects, effect2);
      }
    };
    if (once && cb) {
      const _cb = cb;
      cb = (...args) => {
        _cb(...args);
        watchHandle();
      };
    }
    let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
    const job = (immediateFirstRun) => {
      if (!(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
        return;
      }
      if (cb) {
        const newValue = effect2.run();
        if (deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
          if (cleanup) {
            cleanup();
          }
          const currentWatcher = activeWatcher;
          activeWatcher = effect2;
          try {
            const args = [
              newValue,
              // pass undefined as the old value when it's changed for the first time
              oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
              boundCleanup
            ];
            call ? call(cb, 3, args) : (
              // @ts-expect-error
              cb(...args)
            );
            oldValue = newValue;
          } finally {
            activeWatcher = currentWatcher;
          }
        }
      } else {
        effect2.run();
      }
    };
    if (augmentJob) {
      augmentJob(job);
    }
    effect2 = new ReactiveEffect(getter);
    effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
    boundCleanup = (fn) => onWatcherCleanup(fn, false, effect2);
    cleanup = effect2.onStop = () => {
      const cleanups = cleanupMap.get(effect2);
      if (cleanups) {
        if (call) {
          call(cleanups, 4);
        } else {
          for (const cleanup2 of cleanups) cleanup2();
        }
        cleanupMap.delete(effect2);
      }
    };
    if (cb) {
      if (immediate) {
        job(true);
      } else {
        oldValue = effect2.run();
      }
    } else if (scheduler) {
      scheduler(job.bind(null, true), true);
    } else {
      effect2.run();
    }
    watchHandle.pause = effect2.pause.bind(effect2);
    watchHandle.resume = effect2.resume.bind(effect2);
    watchHandle.stop = watchHandle;
    return watchHandle;
  }
  function traverse(value, depth = Infinity, seen) {
    if (depth <= 0 || !isObject$1(value) || value["__v_skip"]) {
      return value;
    }
    seen = seen || /* @__PURE__ */ new Set();
    if (seen.has(value)) {
      return value;
    }
    seen.add(value);
    depth--;
    if (isRef(value)) {
      traverse(value.value, depth, seen);
    } else if (isArray$1(value)) {
      for (let i = 0; i < value.length; i++) {
        traverse(value[i], depth, seen);
      }
    } else if (isSet(value) || isMap(value)) {
      value.forEach((v) => {
        traverse(v, depth, seen);
      });
    } else if (isPlainObject$2(value)) {
      for (const key in value) {
        traverse(value[key], depth, seen);
      }
      for (const key of Object.getOwnPropertySymbols(value)) {
        if (Object.prototype.propertyIsEnumerable.call(value, key)) {
          traverse(value[key], depth, seen);
        }
      }
    }
    return value;
  }
  /**
  * @vue/runtime-core v3.5.13
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **/
  const stack = [];
  let isWarning = false;
  function warn$1(msg, ...args) {
    if (isWarning) return;
    isWarning = true;
    pauseTracking();
    const instance = stack.length ? stack[stack.length - 1].component : null;
    const appWarnHandler = instance && instance.appContext.config.warnHandler;
    const trace = getComponentTrace();
    if (appWarnHandler) {
      callWithErrorHandling(
        appWarnHandler,
        instance,
        11,
        [
          // eslint-disable-next-line no-restricted-syntax
          msg + args.map((a) => {
            var _a, _b;
            return (_b = (_a = a.toString) == null ? void 0 : _a.call(a)) != null ? _b : JSON.stringify(a);
          }).join(""),
          instance && instance.proxy,
          trace.map(
            ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
          ).join("\n"),
          trace
        ]
      );
    } else {
      const warnArgs = [`[Vue warn]: ${msg}`, ...args];
      if (trace.length && // avoid spamming console during tests
      true) {
        warnArgs.push(`
`, ...formatTrace(trace));
      }
      console.warn(...warnArgs);
    }
    resetTracking();
    isWarning = false;
  }
  function getComponentTrace() {
    let currentVNode = stack[stack.length - 1];
    if (!currentVNode) {
      return [];
    }
    const normalizedStack = [];
    while (currentVNode) {
      const last = normalizedStack[0];
      if (last && last.vnode === currentVNode) {
        last.recurseCount++;
      } else {
        normalizedStack.push({
          vnode: currentVNode,
          recurseCount: 0
        });
      }
      const parentInstance = currentVNode.component && currentVNode.component.parent;
      currentVNode = parentInstance && parentInstance.vnode;
    }
    return normalizedStack;
  }
  function formatTrace(trace) {
    const logs = [];
    trace.forEach((entry, i) => {
      logs.push(...i === 0 ? [] : [`
`], ...formatTraceEntry(entry));
    });
    return logs;
  }
  function formatTraceEntry({ vnode, recurseCount }) {
    const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
    const isRoot = vnode.component ? vnode.component.parent == null : false;
    const open = ` at <${formatComponentName(
      vnode.component,
      vnode.type,
      isRoot
    )}`;
    const close = `>` + postfix;
    return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
  }
  function formatProps(props) {
    const res = [];
    const keys = Object.keys(props);
    keys.slice(0, 3).forEach((key) => {
      res.push(...formatProp(key, props[key]));
    });
    if (keys.length > 3) {
      res.push(` ...`);
    }
    return res;
  }
  function formatProp(key, value, raw) {
    if (isString$1(value)) {
      value = JSON.stringify(value);
      return raw ? value : [`${key}=${value}`];
    } else if (typeof value === "number" || typeof value === "boolean" || value == null) {
      return raw ? value : [`${key}=${value}`];
    } else if (isRef(value)) {
      value = formatProp(key, toRaw(value.value), true);
      return raw ? value : [`${key}=Ref<`, value, `>`];
    } else if (isFunction$1(value)) {
      return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
    } else {
      value = toRaw(value);
      return raw ? value : [`${key}=`, value];
    }
  }
  function callWithErrorHandling(fn, instance, type, args) {
    try {
      return args ? fn(...args) : fn();
    } catch (err) {
      handleError(err, instance, type);
    }
  }
  function callWithAsyncErrorHandling(fn, instance, type, args) {
    if (isFunction$1(fn)) {
      const res = callWithErrorHandling(fn, instance, type, args);
      if (res && isPromise$1(res)) {
        res.catch((err) => {
          handleError(err, instance, type);
        });
      }
      return res;
    }
    if (isArray$1(fn)) {
      const values = [];
      for (let i = 0; i < fn.length; i++) {
        values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
      }
      return values;
    }
  }
  function handleError(err, instance, type, throwInDev = true) {
    const contextVNode = instance ? instance.vnode : null;
    const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
    if (instance) {
      let cur = instance.parent;
      const exposedInstance = instance.proxy;
      const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
      while (cur) {
        const errorCapturedHooks = cur.ec;
        if (errorCapturedHooks) {
          for (let i = 0; i < errorCapturedHooks.length; i++) {
            if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) {
              return;
            }
          }
        }
        cur = cur.parent;
      }
      if (errorHandler) {
        pauseTracking();
        callWithErrorHandling(errorHandler, null, 10, [
          err,
          exposedInstance,
          errorInfo
        ]);
        resetTracking();
        return;
      }
    }
    logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
  }
  function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
    if (throwInProd) {
      throw err;
    } else {
      console.error(err);
    }
  }
  const queue = [];
  let flushIndex = -1;
  const pendingPostFlushCbs = [];
  let activePostFlushCbs = null;
  let postFlushIndex = 0;
  const resolvedPromise = /* @__PURE__ */ Promise.resolve();
  let currentFlushPromise = null;
  function nextTick(fn) {
    const p2 = currentFlushPromise || resolvedPromise;
    return fn ? p2.then(this ? fn.bind(this) : fn) : p2;
  }
  function findInsertionIndex(id2) {
    let start2 = flushIndex + 1;
    let end = queue.length;
    while (start2 < end) {
      const middle = start2 + end >>> 1;
      const middleJob = queue[middle];
      const middleJobId = getId(middleJob);
      if (middleJobId < id2 || middleJobId === id2 && middleJob.flags & 2) {
        start2 = middle + 1;
      } else {
        end = middle;
      }
    }
    return start2;
  }
  function queueJob(job) {
    if (!(job.flags & 1)) {
      const jobId = getId(job);
      const lastJob = queue[queue.length - 1];
      if (!lastJob || // fast path when the job id is larger than the tail
      !(job.flags & 2) && jobId >= getId(lastJob)) {
        queue.push(job);
      } else {
        queue.splice(findInsertionIndex(jobId), 0, job);
      }
      job.flags |= 1;
      queueFlush();
    }
  }
  function queueFlush() {
    if (!currentFlushPromise) {
      currentFlushPromise = resolvedPromise.then(flushJobs);
    }
  }
  function queuePostFlushCb(cb) {
    if (!isArray$1(cb)) {
      if (activePostFlushCbs && cb.id === -1) {
        activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
      } else if (!(cb.flags & 1)) {
        pendingPostFlushCbs.push(cb);
        cb.flags |= 1;
      }
    } else {
      pendingPostFlushCbs.push(...cb);
    }
    queueFlush();
  }
  function flushPreFlushCbs(instance, seen, i = flushIndex + 1) {
    for (; i < queue.length; i++) {
      const cb = queue[i];
      if (cb && cb.flags & 2) {
        if (instance && cb.id !== instance.uid) {
          continue;
        }
        queue.splice(i, 1);
        i--;
        if (cb.flags & 4) {
          cb.flags &= -2;
        }
        cb();
        if (!(cb.flags & 4)) {
          cb.flags &= -2;
        }
      }
    }
  }
  function flushPostFlushCbs(seen) {
    if (pendingPostFlushCbs.length) {
      const deduped = [...new Set(pendingPostFlushCbs)].sort(
        (a, b) => getId(a) - getId(b)
      );
      pendingPostFlushCbs.length = 0;
      if (activePostFlushCbs) {
        activePostFlushCbs.push(...deduped);
        return;
      }
      activePostFlushCbs = deduped;
      for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
        const cb = activePostFlushCbs[postFlushIndex];
        if (cb.flags & 4) {
          cb.flags &= -2;
        }
        if (!(cb.flags & 8)) cb();
        cb.flags &= -2;
      }
      activePostFlushCbs = null;
      postFlushIndex = 0;
    }
  }
  const getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
  function flushJobs(seen) {
    try {
      for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
        const job = queue[flushIndex];
        if (job && !(job.flags & 8)) {
          if (false) ;
          if (job.flags & 4) {
            job.flags &= ~1;
          }
          callWithErrorHandling(
            job,
            job.i,
            job.i ? 15 : 14
          );
          if (!(job.flags & 4)) {
            job.flags &= ~1;
          }
        }
      }
    } finally {
      for (; flushIndex < queue.length; flushIndex++) {
        const job = queue[flushIndex];
        if (job) {
          job.flags &= -2;
        }
      }
      flushIndex = -1;
      queue.length = 0;
      flushPostFlushCbs();
      currentFlushPromise = null;
      if (queue.length || pendingPostFlushCbs.length) {
        flushJobs();
      }
    }
  }
  let currentRenderingInstance = null;
  let currentScopeId = null;
  function setCurrentRenderingInstance(instance) {
    const prev = currentRenderingInstance;
    currentRenderingInstance = instance;
    currentScopeId = instance && instance.type.__scopeId || null;
    return prev;
  }
  function withCtx(fn, ctx = currentRenderingInstance, isNonScopedSlot) {
    if (!ctx) return fn;
    if (fn._n) {
      return fn;
    }
    const renderFnWithContext = (...args) => {
      if (renderFnWithContext._d) {
        setBlockTracking(-1);
      }
      const prevInstance = setCurrentRenderingInstance(ctx);
      let res;
      try {
        res = fn(...args);
      } finally {
        setCurrentRenderingInstance(prevInstance);
        if (renderFnWithContext._d) {
          setBlockTracking(1);
        }
      }
      return res;
    };
    renderFnWithContext._n = true;
    renderFnWithContext._c = true;
    renderFnWithContext._d = true;
    return renderFnWithContext;
  }
  function withDirectives(vnode, directives) {
    if (currentRenderingInstance === null) {
      return vnode;
    }
    const instance = getComponentPublicInstance(currentRenderingInstance);
    const bindings = vnode.dirs || (vnode.dirs = []);
    for (let i = 0; i < directives.length; i++) {
      let [dir, value, arg, modifiers = EMPTY_OBJ] = directives[i];
      if (dir) {
        if (isFunction$1(dir)) {
          dir = {
            mounted: dir,
            updated: dir
          };
        }
        if (dir.deep) {
          traverse(value);
        }
        bindings.push({
          dir,
          instance,
          value,
          oldValue: void 0,
          arg,
          modifiers
        });
      }
    }
    return vnode;
  }
  function invokeDirectiveHook(vnode, prevVNode, instance, name) {
    const bindings = vnode.dirs;
    const oldBindings = prevVNode && prevVNode.dirs;
    for (let i = 0; i < bindings.length; i++) {
      const binding = bindings[i];
      if (oldBindings) {
        binding.oldValue = oldBindings[i].value;
      }
      let hook = binding.dir[name];
      if (hook) {
        pauseTracking();
        callWithAsyncErrorHandling(hook, instance, 8, [
          vnode.el,
          binding,
          vnode,
          prevVNode
        ]);
        resetTracking();
      }
    }
  }
  const TeleportEndKey = Symbol("_vte");
  const isTeleport = (type) => type.__isTeleport;
  const isTeleportDisabled = (props) => props && (props.disabled || props.disabled === "");
  const isTeleportDeferred = (props) => props && (props.defer || props.defer === "");
  const isTargetSVG = (target) => typeof SVGElement !== "undefined" && target instanceof SVGElement;
  const isTargetMathML = (target) => typeof MathMLElement === "function" && target instanceof MathMLElement;
  const resolveTarget = (props, select) => {
    const targetSelector = props && props.to;
    if (isString$1(targetSelector)) {
      if (!select) {
        return null;
      } else {
        const target = select(targetSelector);
        return target;
      }
    } else {
      return targetSelector;
    }
  };
  const TeleportImpl = {
    name: "Teleport",
    __isTeleport: true,
    process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals) {
      const {
        mc: mountChildren,
        pc: patchChildren,
        pbc: patchBlockChildren,
        o: { insert, querySelector, createText, createComment }
      } = internals;
      const disabled = isTeleportDisabled(n2.props);
      let { shapeFlag, children, dynamicChildren } = n2;
      if (n1 == null) {
        const placeholder = n2.el = createText("");
        const mainAnchor = n2.anchor = createText("");
        insert(placeholder, container, anchor);
        insert(mainAnchor, container, anchor);
        const mount = (container2, anchor2) => {
          if (shapeFlag & 16) {
            if (parentComponent && parentComponent.isCE) {
              parentComponent.ce._teleportTarget = container2;
            }
            mountChildren(
              children,
              container2,
              anchor2,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          }
        };
        const mountToTarget = () => {
          const target = n2.target = resolveTarget(n2.props, querySelector);
          const targetAnchor = prepareAnchor(target, n2, createText, insert);
          if (target) {
            if (namespace !== "svg" && isTargetSVG(target)) {
              namespace = "svg";
            } else if (namespace !== "mathml" && isTargetMathML(target)) {
              namespace = "mathml";
            }
            if (!disabled) {
              mount(target, targetAnchor);
              updateCssVars(n2, false);
            }
          }
        };
        if (disabled) {
          mount(container, mainAnchor);
          updateCssVars(n2, true);
        }
        if (isTeleportDeferred(n2.props)) {
          queuePostRenderEffect(() => {
            mountToTarget();
            n2.el.__isMounted = true;
          }, parentSuspense);
        } else {
          mountToTarget();
        }
      } else {
        if (isTeleportDeferred(n2.props) && !n1.el.__isMounted) {
          queuePostRenderEffect(() => {
            TeleportImpl.process(
              n1,
              n2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized,
              internals
            );
            delete n1.el.__isMounted;
          }, parentSuspense);
          return;
        }
        n2.el = n1.el;
        n2.targetStart = n1.targetStart;
        const mainAnchor = n2.anchor = n1.anchor;
        const target = n2.target = n1.target;
        const targetAnchor = n2.targetAnchor = n1.targetAnchor;
        const wasDisabled = isTeleportDisabled(n1.props);
        const currentContainer = wasDisabled ? container : target;
        const currentAnchor = wasDisabled ? mainAnchor : targetAnchor;
        if (namespace === "svg" || isTargetSVG(target)) {
          namespace = "svg";
        } else if (namespace === "mathml" || isTargetMathML(target)) {
          namespace = "mathml";
        }
        if (dynamicChildren) {
          patchBlockChildren(
            n1.dynamicChildren,
            dynamicChildren,
            currentContainer,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds
          );
          traverseStaticChildren(n1, n2, true);
        } else if (!optimized) {
          patchChildren(
            n1,
            n2,
            currentContainer,
            currentAnchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            false
          );
        }
        if (disabled) {
          if (!wasDisabled) {
            moveTeleport(
              n2,
              container,
              mainAnchor,
              internals,
              1
            );
          } else {
            if (n2.props && n1.props && n2.props.to !== n1.props.to) {
              n2.props.to = n1.props.to;
            }
          }
        } else {
          if ((n2.props && n2.props.to) !== (n1.props && n1.props.to)) {
            const nextTarget = n2.target = resolveTarget(
              n2.props,
              querySelector
            );
            if (nextTarget) {
              moveTeleport(
                n2,
                nextTarget,
                null,
                internals,
                0
              );
            }
          } else if (wasDisabled) {
            moveTeleport(
              n2,
              target,
              targetAnchor,
              internals,
              1
            );
          }
        }
        updateCssVars(n2, disabled);
      }
    },
    remove(vnode, parentComponent, parentSuspense, { um: unmount, o: { remove: hostRemove } }, doRemove) {
      const {
        shapeFlag,
        children,
        anchor,
        targetStart,
        targetAnchor,
        target,
        props
      } = vnode;
      if (target) {
        hostRemove(targetStart);
        hostRemove(targetAnchor);
      }
      doRemove && hostRemove(anchor);
      if (shapeFlag & 16) {
        const shouldRemove = doRemove || !isTeleportDisabled(props);
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          unmount(
            child,
            parentComponent,
            parentSuspense,
            shouldRemove,
            !!child.dynamicChildren
          );
        }
      }
    },
    move: moveTeleport,
    hydrate: hydrateTeleport
  };
  function moveTeleport(vnode, container, parentAnchor, { o: { insert }, m: move }, moveType = 2) {
    if (moveType === 0) {
      insert(vnode.targetAnchor, container, parentAnchor);
    }
    const { el, anchor, shapeFlag, children, props } = vnode;
    const isReorder = moveType === 2;
    if (isReorder) {
      insert(el, container, parentAnchor);
    }
    if (!isReorder || isTeleportDisabled(props)) {
      if (shapeFlag & 16) {
        for (let i = 0; i < children.length; i++) {
          move(
            children[i],
            container,
            parentAnchor,
            2
          );
        }
      }
    }
    if (isReorder) {
      insert(anchor, container, parentAnchor);
    }
  }
  function hydrateTeleport(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized, {
    o: { nextSibling, parentNode, querySelector, insert, createText }
  }, hydrateChildren) {
    const target = vnode.target = resolveTarget(
      vnode.props,
      querySelector
    );
    if (target) {
      const disabled = isTeleportDisabled(vnode.props);
      const targetNode = target._lpa || target.firstChild;
      if (vnode.shapeFlag & 16) {
        if (disabled) {
          vnode.anchor = hydrateChildren(
            nextSibling(node),
            vnode,
            parentNode(node),
            parentComponent,
            parentSuspense,
            slotScopeIds,
            optimized
          );
          vnode.targetStart = targetNode;
          vnode.targetAnchor = targetNode && nextSibling(targetNode);
        } else {
          vnode.anchor = nextSibling(node);
          let targetAnchor = targetNode;
          while (targetAnchor) {
            if (targetAnchor && targetAnchor.nodeType === 8) {
              if (targetAnchor.data === "teleport start anchor") {
                vnode.targetStart = targetAnchor;
              } else if (targetAnchor.data === "teleport anchor") {
                vnode.targetAnchor = targetAnchor;
                target._lpa = vnode.targetAnchor && nextSibling(vnode.targetAnchor);
                break;
              }
            }
            targetAnchor = nextSibling(targetAnchor);
          }
          if (!vnode.targetAnchor) {
            prepareAnchor(target, vnode, createText, insert);
          }
          hydrateChildren(
            targetNode && nextSibling(targetNode),
            vnode,
            target,
            parentComponent,
            parentSuspense,
            slotScopeIds,
            optimized
          );
        }
      }
      updateCssVars(vnode, disabled);
    }
    return vnode.anchor && nextSibling(vnode.anchor);
  }
  const Teleport = TeleportImpl;
  function updateCssVars(vnode, isDisabled) {
    const ctx = vnode.ctx;
    if (ctx && ctx.ut) {
      let node, anchor;
      if (isDisabled) {
        node = vnode.el;
        anchor = vnode.anchor;
      } else {
        node = vnode.targetStart;
        anchor = vnode.targetAnchor;
      }
      while (node && node !== anchor) {
        if (node.nodeType === 1) node.setAttribute("data-v-owner", ctx.uid);
        node = node.nextSibling;
      }
      ctx.ut();
    }
  }
  function prepareAnchor(target, vnode, createText, insert) {
    const targetStart = vnode.targetStart = createText("");
    const targetAnchor = vnode.targetAnchor = createText("");
    targetStart[TeleportEndKey] = targetAnchor;
    if (target) {
      insert(targetStart, target);
      insert(targetAnchor, target);
    }
    return targetAnchor;
  }
  function setTransitionHooks(vnode, hooks) {
    if (vnode.shapeFlag & 6 && vnode.component) {
      vnode.transition = hooks;
      setTransitionHooks(vnode.component.subTree, hooks);
    } else if (vnode.shapeFlag & 128) {
      vnode.ssContent.transition = hooks.clone(vnode.ssContent);
      vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
    } else {
      vnode.transition = hooks;
    }
  }
  /*! #__NO_SIDE_EFFECTS__ */
  // @__NO_SIDE_EFFECTS__
  function defineComponent(options, extraOptions) {
    return isFunction$1(options) ? (
      // #8236: extend call and options.name access are considered side-effects
      // by Rollup, so we have to wrap it in a pure-annotated IIFE.
      /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))()
    ) : options;
  }
  function markAsyncBoundary(instance) {
    instance.ids = [instance.ids[0] + instance.ids[2]++ + "-", 0, 0];
  }
  function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
    if (isArray$1(rawRef)) {
      rawRef.forEach(
        (r, i) => setRef(
          r,
          oldRawRef && (isArray$1(oldRawRef) ? oldRawRef[i] : oldRawRef),
          parentSuspense,
          vnode,
          isUnmount
        )
      );
      return;
    }
    if (isAsyncWrapper(vnode) && !isUnmount) {
      if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) {
        setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
      }
      return;
    }
    const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
    const value = isUnmount ? null : refValue;
    const { i: owner, r: ref3 } = rawRef;
    const oldRef = oldRawRef && oldRawRef.r;
    const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
    const setupState = owner.setupState;
    const rawSetupState = toRaw(setupState);
    const canSetSetupRef = setupState === EMPTY_OBJ ? () => false : (key) => {
      return hasOwn$1(rawSetupState, key);
    };
    if (oldRef != null && oldRef !== ref3) {
      if (isString$1(oldRef)) {
        refs[oldRef] = null;
        if (canSetSetupRef(oldRef)) {
          setupState[oldRef] = null;
        }
      } else if (isRef(oldRef)) {
        oldRef.value = null;
      }
    }
    if (isFunction$1(ref3)) {
      callWithErrorHandling(ref3, owner, 12, [value, refs]);
    } else {
      const _isString = isString$1(ref3);
      const _isRef = isRef(ref3);
      if (_isString || _isRef) {
        const doSet = () => {
          if (rawRef.f) {
            const existing = _isString ? canSetSetupRef(ref3) ? setupState[ref3] : refs[ref3] : ref3.value;
            if (isUnmount) {
              isArray$1(existing) && remove(existing, refValue);
            } else {
              if (!isArray$1(existing)) {
                if (_isString) {
                  refs[ref3] = [refValue];
                  if (canSetSetupRef(ref3)) {
                    setupState[ref3] = refs[ref3];
                  }
                } else {
                  ref3.value = [refValue];
                  if (rawRef.k) refs[rawRef.k] = ref3.value;
                }
              } else if (!existing.includes(refValue)) {
                existing.push(refValue);
              }
            }
          } else if (_isString) {
            refs[ref3] = value;
            if (canSetSetupRef(ref3)) {
              setupState[ref3] = value;
            }
          } else if (_isRef) {
            ref3.value = value;
            if (rawRef.k) refs[rawRef.k] = value;
          } else ;
        };
        if (value) {
          doSet.id = -1;
          queuePostRenderEffect(doSet, parentSuspense);
        } else {
          doSet();
        }
      }
    }
  }
  getGlobalThis$1().requestIdleCallback || ((cb) => setTimeout(cb, 1));
  getGlobalThis$1().cancelIdleCallback || ((id2) => clearTimeout(id2));
  const isAsyncWrapper = (i) => !!i.type.__asyncLoader;
  const isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
  function onActivated(hook, target) {
    registerKeepAliveHook(hook, "a", target);
  }
  function onDeactivated(hook, target) {
    registerKeepAliveHook(hook, "da", target);
  }
  function registerKeepAliveHook(hook, type, target = currentInstance) {
    const wrappedHook = hook.__wdc || (hook.__wdc = () => {
      let current = target;
      while (current) {
        if (current.isDeactivated) {
          return;
        }
        current = current.parent;
      }
      return hook();
    });
    injectHook(type, wrappedHook, target);
    if (target) {
      let current = target.parent;
      while (current && current.parent) {
        if (isKeepAlive(current.parent.vnode)) {
          injectToKeepAliveRoot(wrappedHook, type, target, current);
        }
        current = current.parent;
      }
    }
  }
  function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
    const injected = injectHook(
      type,
      hook,
      keepAliveRoot,
      true
      /* prepend */
    );
    onUnmounted(() => {
      remove(keepAliveRoot[type], injected);
    }, target);
  }
  function injectHook(type, hook, target = currentInstance, prepend = false) {
    if (target) {
      const hooks = target[type] || (target[type] = []);
      const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
        pauseTracking();
        const reset = setCurrentInstance(target);
        const res = callWithAsyncErrorHandling(hook, target, type, args);
        reset();
        resetTracking();
        return res;
      });
      if (prepend) {
        hooks.unshift(wrappedHook);
      } else {
        hooks.push(wrappedHook);
      }
      return wrappedHook;
    }
  }
  const createHook = (lifecycle) => (hook, target = currentInstance) => {
    if (!isInSSRComponentSetup || lifecycle === "sp") {
      injectHook(lifecycle, (...args) => hook(...args), target);
    }
  };
  const onBeforeMount = createHook("bm");
  const onMounted = createHook("m");
  const onBeforeUpdate = createHook(
    "bu"
  );
  const onUpdated = createHook("u");
  const onBeforeUnmount = createHook(
    "bum"
  );
  const onUnmounted = createHook("um");
  const onServerPrefetch = createHook(
    "sp"
  );
  const onRenderTriggered = createHook("rtg");
  const onRenderTracked = createHook("rtc");
  function onErrorCaptured(hook, target = currentInstance) {
    injectHook("ec", hook, target);
  }
  const NULL_DYNAMIC_COMPONENT = Symbol.for("v-ndc");
  function renderList(source, renderItem, cache2, index) {
    let ret;
    const cached = cache2 && cache2[index];
    const sourceIsArray = isArray$1(source);
    if (sourceIsArray || isString$1(source)) {
      const sourceIsReactiveArray = sourceIsArray && isReactive(source);
      let needsWrap = false;
      if (sourceIsReactiveArray) {
        needsWrap = !isShallow(source);
        source = shallowReadArray(source);
      }
      ret = new Array(source.length);
      for (let i = 0, l = source.length; i < l; i++) {
        ret[i] = renderItem(
          needsWrap ? toReactive(source[i]) : source[i],
          i,
          void 0,
          cached && cached[i]
        );
      }
    } else if (typeof source === "number") {
      ret = new Array(source);
      for (let i = 0; i < source; i++) {
        ret[i] = renderItem(i + 1, i, void 0, cached && cached[i]);
      }
    } else if (isObject$1(source)) {
      if (source[Symbol.iterator]) {
        ret = Array.from(
          source,
          (item, i) => renderItem(item, i, void 0, cached && cached[i])
        );
      } else {
        const keys = Object.keys(source);
        ret = new Array(keys.length);
        for (let i = 0, l = keys.length; i < l; i++) {
          const key = keys[i];
          ret[i] = renderItem(source[key], key, i, cached && cached[i]);
        }
      }
    } else {
      ret = [];
    }
    if (cache2) {
      cache2[index] = ret;
    }
    return ret;
  }
  function renderSlot(slots, name, props = {}, fallback, noSlotted) {
    if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
      if (name !== "default") props.name = name;
      return openBlock(), createBlock(
        Fragment,
        null,
        [createVNode("slot", props, fallback && fallback())],
        64
      );
    }
    let slot = slots[name];
    if (slot && slot._c) {
      slot._d = false;
    }
    openBlock();
    const validSlotContent = slot && ensureValidVNode(slot(props));
    const slotKey = props.key || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    validSlotContent && validSlotContent.key;
    const rendered = createBlock(
      Fragment,
      {
        key: (slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + // #7256 force differentiate fallback content from actual content
        (!validSlotContent && fallback ? "_fb" : "")
      },
      validSlotContent || (fallback ? fallback() : []),
      validSlotContent && slots._ === 1 ? 64 : -2
    );
    if (!noSlotted && rendered.scopeId) {
      rendered.slotScopeIds = [rendered.scopeId + "-s"];
    }
    if (slot && slot._c) {
      slot._d = true;
    }
    return rendered;
  }
  function ensureValidVNode(vnodes) {
    return vnodes.some((child) => {
      if (!isVNode$1(child)) return true;
      if (child.type === Comment) return false;
      if (child.type === Fragment && !ensureValidVNode(child.children))
        return false;
      return true;
    }) ? vnodes : null;
  }
  const getPublicInstance = (i) => {
    if (!i) return null;
    if (isStatefulComponent(i)) return getComponentPublicInstance(i);
    return getPublicInstance(i.parent);
  };
  const publicPropertiesMap = (
    // Move PURE marker to new line to workaround compiler discarding it
    // due to type annotation
    /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
      $: (i) => i,
      $el: (i) => i.vnode.el,
      $data: (i) => i.data,
      $props: (i) => i.props,
      $attrs: (i) => i.attrs,
      $slots: (i) => i.slots,
      $refs: (i) => i.refs,
      $parent: (i) => getPublicInstance(i.parent),
      $root: (i) => getPublicInstance(i.root),
      $host: (i) => i.ce,
      $emit: (i) => i.emit,
      $options: (i) => resolveMergedOptions(i),
      $forceUpdate: (i) => i.f || (i.f = () => {
        queueJob(i.update);
      }),
      $nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
      $watch: (i) => instanceWatch.bind(i)
    })
  );
  const hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn$1(state, key);
  const PublicInstanceProxyHandlers = {
    get({ _: instance }, key) {
      if (key === "__v_skip") {
        return true;
      }
      const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
      let normalizedProps;
      if (key[0] !== "$") {
        const n = accessCache[key];
        if (n !== void 0) {
          switch (n) {
            case 1:
              return setupState[key];
            case 2:
              return data[key];
            case 4:
              return ctx[key];
            case 3:
              return props[key];
          }
        } else if (hasSetupBinding(setupState, key)) {
          accessCache[key] = 1;
          return setupState[key];
        } else if (data !== EMPTY_OBJ && hasOwn$1(data, key)) {
          accessCache[key] = 2;
          return data[key];
        } else if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (normalizedProps = instance.propsOptions[0]) && hasOwn$1(normalizedProps, key)
        ) {
          accessCache[key] = 3;
          return props[key];
        } else if (ctx !== EMPTY_OBJ && hasOwn$1(ctx, key)) {
          accessCache[key] = 4;
          return ctx[key];
        } else if (shouldCacheAccess) {
          accessCache[key] = 0;
        }
      }
      const publicGetter = publicPropertiesMap[key];
      let cssModule, globalProperties;
      if (publicGetter) {
        if (key === "$attrs") {
          track(instance.attrs, "get", "");
        }
        return publicGetter(instance);
      } else if (
        // css module (injected by vue-loader)
        (cssModule = type.__cssModules) && (cssModule = cssModule[key])
      ) {
        return cssModule;
      } else if (ctx !== EMPTY_OBJ && hasOwn$1(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (
        // global properties
        globalProperties = appContext.config.globalProperties, hasOwn$1(globalProperties, key)
      ) {
        {
          return globalProperties[key];
        }
      } else ;
    },
    set({ _: instance }, key, value) {
      const { data, setupState, ctx } = instance;
      if (hasSetupBinding(setupState, key)) {
        setupState[key] = value;
        return true;
      } else if (data !== EMPTY_OBJ && hasOwn$1(data, key)) {
        data[key] = value;
        return true;
      } else if (hasOwn$1(instance.props, key)) {
        return false;
      }
      if (key[0] === "$" && key.slice(1) in instance) {
        return false;
      } else {
        {
          ctx[key] = value;
        }
      }
      return true;
    },
    has({
      _: { data, setupState, accessCache, ctx, appContext, propsOptions }
    }, key) {
      let normalizedProps;
      return !!accessCache[key] || data !== EMPTY_OBJ && hasOwn$1(data, key) || hasSetupBinding(setupState, key) || (normalizedProps = propsOptions[0]) && hasOwn$1(normalizedProps, key) || hasOwn$1(ctx, key) || hasOwn$1(publicPropertiesMap, key) || hasOwn$1(appContext.config.globalProperties, key);
    },
    defineProperty(target, key, descriptor) {
      if (descriptor.get != null) {
        target._.accessCache[key] = 0;
      } else if (hasOwn$1(descriptor, "value")) {
        this.set(target, key, descriptor.value, null);
      }
      return Reflect.defineProperty(target, key, descriptor);
    }
  };
  function normalizePropsOrEmits(props) {
    return isArray$1(props) ? props.reduce(
      (normalized, p2) => (normalized[p2] = null, normalized),
      {}
    ) : props;
  }
  let shouldCacheAccess = true;
  function applyOptions(instance) {
    const options = resolveMergedOptions(instance);
    const publicThis = instance.proxy;
    const ctx = instance.ctx;
    shouldCacheAccess = false;
    if (options.beforeCreate) {
      callHook(options.beforeCreate, instance, "bc");
    }
    const {
      // state
      data: dataOptions,
      computed: computedOptions,
      methods,
      watch: watchOptions,
      provide: provideOptions,
      inject: injectOptions,
      // lifecycle
      created,
      beforeMount,
      mounted,
      beforeUpdate,
      updated,
      activated,
      deactivated,
      beforeDestroy,
      beforeUnmount,
      destroyed,
      unmounted,
      render,
      renderTracked,
      renderTriggered,
      errorCaptured,
      serverPrefetch,
      // public API
      expose,
      inheritAttrs,
      // assets
      components,
      directives,
      filters
    } = options;
    const checkDuplicateProperties = null;
    if (injectOptions) {
      resolveInjections(injectOptions, ctx, checkDuplicateProperties);
    }
    if (methods) {
      for (const key in methods) {
        const methodHandler = methods[key];
        if (isFunction$1(methodHandler)) {
          {
            ctx[key] = methodHandler.bind(publicThis);
          }
        }
      }
    }
    if (dataOptions) {
      const data = dataOptions.call(publicThis, publicThis);
      if (!isObject$1(data)) ;
      else {
        instance.data = reactive(data);
      }
    }
    shouldCacheAccess = true;
    if (computedOptions) {
      for (const key in computedOptions) {
        const opt = computedOptions[key];
        const get2 = isFunction$1(opt) ? opt.bind(publicThis, publicThis) : isFunction$1(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP;
        const set2 = !isFunction$1(opt) && isFunction$1(opt.set) ? opt.set.bind(publicThis) : NOOP;
        const c = computed({
          get: get2,
          set: set2
        });
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          get: () => c.value,
          set: (v) => c.value = v
        });
      }
    }
    if (watchOptions) {
      for (const key in watchOptions) {
        createWatcher(watchOptions[key], ctx, publicThis, key);
      }
    }
    if (provideOptions) {
      const provides = isFunction$1(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
      Reflect.ownKeys(provides).forEach((key) => {
        provide(key, provides[key]);
      });
    }
    if (created) {
      callHook(created, instance, "c");
    }
    function registerLifecycleHook(register, hook) {
      if (isArray$1(hook)) {
        hook.forEach((_hook) => register(_hook.bind(publicThis)));
      } else if (hook) {
        register(hook.bind(publicThis));
      }
    }
    registerLifecycleHook(onBeforeMount, beforeMount);
    registerLifecycleHook(onMounted, mounted);
    registerLifecycleHook(onBeforeUpdate, beforeUpdate);
    registerLifecycleHook(onUpdated, updated);
    registerLifecycleHook(onActivated, activated);
    registerLifecycleHook(onDeactivated, deactivated);
    registerLifecycleHook(onErrorCaptured, errorCaptured);
    registerLifecycleHook(onRenderTracked, renderTracked);
    registerLifecycleHook(onRenderTriggered, renderTriggered);
    registerLifecycleHook(onBeforeUnmount, beforeUnmount);
    registerLifecycleHook(onUnmounted, unmounted);
    registerLifecycleHook(onServerPrefetch, serverPrefetch);
    if (isArray$1(expose)) {
      if (expose.length) {
        const exposed = instance.exposed || (instance.exposed = {});
        expose.forEach((key) => {
          Object.defineProperty(exposed, key, {
            get: () => publicThis[key],
            set: (val) => publicThis[key] = val
          });
        });
      } else if (!instance.exposed) {
        instance.exposed = {};
      }
    }
    if (render && instance.render === NOOP) {
      instance.render = render;
    }
    if (inheritAttrs != null) {
      instance.inheritAttrs = inheritAttrs;
    }
    if (components) instance.components = components;
    if (directives) instance.directives = directives;
    if (serverPrefetch) {
      markAsyncBoundary(instance);
    }
  }
  function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
    if (isArray$1(injectOptions)) {
      injectOptions = normalizeInject(injectOptions);
    }
    for (const key in injectOptions) {
      const opt = injectOptions[key];
      let injected;
      if (isObject$1(opt)) {
        if ("default" in opt) {
          injected = inject(
            opt.from || key,
            opt.default,
            true
          );
        } else {
          injected = inject(opt.from || key);
        }
      } else {
        injected = inject(opt);
      }
      if (isRef(injected)) {
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          get: () => injected.value,
          set: (v) => injected.value = v
        });
      } else {
        ctx[key] = injected;
      }
    }
  }
  function callHook(hook, instance, type) {
    callWithAsyncErrorHandling(
      isArray$1(hook) ? hook.map((h2) => h2.bind(instance.proxy)) : hook.bind(instance.proxy),
      instance,
      type
    );
  }
  function createWatcher(raw, ctx, publicThis, key) {
    let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
    if (isString$1(raw)) {
      const handler = ctx[raw];
      if (isFunction$1(handler)) {
        {
          watch(getter, handler);
        }
      }
    } else if (isFunction$1(raw)) {
      {
        watch(getter, raw.bind(publicThis));
      }
    } else if (isObject$1(raw)) {
      if (isArray$1(raw)) {
        raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
      } else {
        const handler = isFunction$1(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
        if (isFunction$1(handler)) {
          watch(getter, handler, raw);
        }
      }
    } else ;
  }
  function resolveMergedOptions(instance) {
    const base = instance.type;
    const { mixins, extends: extendsOptions } = base;
    const {
      mixins: globalMixins,
      optionsCache: cache2,
      config: { optionMergeStrategies }
    } = instance.appContext;
    const cached = cache2.get(base);
    let resolved;
    if (cached) {
      resolved = cached;
    } else if (!globalMixins.length && !mixins && !extendsOptions) {
      {
        resolved = base;
      }
    } else {
      resolved = {};
      if (globalMixins.length) {
        globalMixins.forEach(
          (m) => mergeOptions(resolved, m, optionMergeStrategies, true)
        );
      }
      mergeOptions(resolved, base, optionMergeStrategies);
    }
    if (isObject$1(base)) {
      cache2.set(base, resolved);
    }
    return resolved;
  }
  function mergeOptions(to, from, strats, asMixin = false) {
    const { mixins, extends: extendsOptions } = from;
    if (extendsOptions) {
      mergeOptions(to, extendsOptions, strats, true);
    }
    if (mixins) {
      mixins.forEach(
        (m) => mergeOptions(to, m, strats, true)
      );
    }
    for (const key in from) {
      if (asMixin && key === "expose") ;
      else {
        const strat = internalOptionMergeStrats[key] || strats && strats[key];
        to[key] = strat ? strat(to[key], from[key]) : from[key];
      }
    }
    return to;
  }
  const internalOptionMergeStrats = {
    data: mergeDataFn,
    props: mergeEmitsOrPropsOptions,
    emits: mergeEmitsOrPropsOptions,
    // objects
    methods: mergeObjectOptions,
    computed: mergeObjectOptions,
    // lifecycle
    beforeCreate: mergeAsArray,
    created: mergeAsArray,
    beforeMount: mergeAsArray,
    mounted: mergeAsArray,
    beforeUpdate: mergeAsArray,
    updated: mergeAsArray,
    beforeDestroy: mergeAsArray,
    beforeUnmount: mergeAsArray,
    destroyed: mergeAsArray,
    unmounted: mergeAsArray,
    activated: mergeAsArray,
    deactivated: mergeAsArray,
    errorCaptured: mergeAsArray,
    serverPrefetch: mergeAsArray,
    // assets
    components: mergeObjectOptions,
    directives: mergeObjectOptions,
    // watch
    watch: mergeWatchOptions,
    // provide / inject
    provide: mergeDataFn,
    inject: mergeInject
  };
  function mergeDataFn(to, from) {
    if (!from) {
      return to;
    }
    if (!to) {
      return from;
    }
    return function mergedDataFn() {
      return extend(
        isFunction$1(to) ? to.call(this, this) : to,
        isFunction$1(from) ? from.call(this, this) : from
      );
    };
  }
  function mergeInject(to, from) {
    return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
  }
  function normalizeInject(raw) {
    if (isArray$1(raw)) {
      const res = {};
      for (let i = 0; i < raw.length; i++) {
        res[raw[i]] = raw[i];
      }
      return res;
    }
    return raw;
  }
  function mergeAsArray(to, from) {
    return to ? [...new Set([].concat(to, from))] : from;
  }
  function mergeObjectOptions(to, from) {
    return to ? extend(/* @__PURE__ */ Object.create(null), to, from) : from;
  }
  function mergeEmitsOrPropsOptions(to, from) {
    if (to) {
      if (isArray$1(to) && isArray$1(from)) {
        return [.../* @__PURE__ */ new Set([...to, ...from])];
      }
      return extend(
        /* @__PURE__ */ Object.create(null),
        normalizePropsOrEmits(to),
        normalizePropsOrEmits(from != null ? from : {})
      );
    } else {
      return from;
    }
  }
  function mergeWatchOptions(to, from) {
    if (!to) return from;
    if (!from) return to;
    const merged = extend(/* @__PURE__ */ Object.create(null), to);
    for (const key in from) {
      merged[key] = mergeAsArray(to[key], from[key]);
    }
    return merged;
  }
  function createAppContext() {
    return {
      app: null,
      config: {
        isNativeTag: NO,
        performance: false,
        globalProperties: {},
        optionMergeStrategies: {},
        errorHandler: void 0,
        warnHandler: void 0,
        compilerOptions: {}
      },
      mixins: [],
      components: {},
      directives: {},
      provides: /* @__PURE__ */ Object.create(null),
      optionsCache: /* @__PURE__ */ new WeakMap(),
      propsCache: /* @__PURE__ */ new WeakMap(),
      emitsCache: /* @__PURE__ */ new WeakMap()
    };
  }
  let uid$1 = 0;
  function createAppAPI(render, hydrate) {
    return function createApp2(rootComponent, rootProps = null) {
      if (!isFunction$1(rootComponent)) {
        rootComponent = extend({}, rootComponent);
      }
      if (rootProps != null && !isObject$1(rootProps)) {
        rootProps = null;
      }
      const context = createAppContext();
      const installedPlugins = /* @__PURE__ */ new WeakSet();
      const pluginCleanupFns = [];
      let isMounted = false;
      const app = context.app = {
        _uid: uid$1++,
        _component: rootComponent,
        _props: rootProps,
        _container: null,
        _context: context,
        _instance: null,
        version,
        get config() {
          return context.config;
        },
        set config(v) {
        },
        use(plugin, ...options) {
          if (installedPlugins.has(plugin)) ;
          else if (plugin && isFunction$1(plugin.install)) {
            installedPlugins.add(plugin);
            plugin.install(app, ...options);
          } else if (isFunction$1(plugin)) {
            installedPlugins.add(plugin);
            plugin(app, ...options);
          } else ;
          return app;
        },
        mixin(mixin) {
          {
            if (!context.mixins.includes(mixin)) {
              context.mixins.push(mixin);
            }
          }
          return app;
        },
        component(name, component) {
          if (!component) {
            return context.components[name];
          }
          context.components[name] = component;
          return app;
        },
        directive(name, directive) {
          if (!directive) {
            return context.directives[name];
          }
          context.directives[name] = directive;
          return app;
        },
        mount(rootContainer, isHydrate, namespace) {
          if (!isMounted) {
            const vnode = app._ceVNode || createVNode(rootComponent, rootProps);
            vnode.appContext = context;
            if (namespace === true) {
              namespace = "svg";
            } else if (namespace === false) {
              namespace = void 0;
            }
            {
              render(vnode, rootContainer, namespace);
            }
            isMounted = true;
            app._container = rootContainer;
            rootContainer.__vue_app__ = app;
            return getComponentPublicInstance(vnode.component);
          }
        },
        onUnmount(cleanupFn) {
          pluginCleanupFns.push(cleanupFn);
        },
        unmount() {
          if (isMounted) {
            callWithAsyncErrorHandling(
              pluginCleanupFns,
              app._instance,
              16
            );
            render(null, app._container);
            delete app._container.__vue_app__;
          }
        },
        provide(key, value) {
          context.provides[key] = value;
          return app;
        },
        runWithContext(fn) {
          const lastApp = currentApp;
          currentApp = app;
          try {
            return fn();
          } finally {
            currentApp = lastApp;
          }
        }
      };
      return app;
    };
  }
  let currentApp = null;
  function provide(key, value) {
    if (!currentInstance) ;
    else {
      let provides = currentInstance.provides;
      const parentProvides = currentInstance.parent && currentInstance.parent.provides;
      if (parentProvides === provides) {
        provides = currentInstance.provides = Object.create(parentProvides);
      }
      provides[key] = value;
    }
  }
  function inject(key, defaultValue, treatDefaultAsFactory = false) {
    const instance = currentInstance || currentRenderingInstance;
    if (instance || currentApp) {
      const provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
      if (provides && key in provides) {
        return provides[key];
      } else if (arguments.length > 1) {
        return treatDefaultAsFactory && isFunction$1(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
      } else ;
    }
  }
  function hasInjectionContext() {
    return !!(currentInstance || currentRenderingInstance || currentApp);
  }
  const internalObjectProto = {};
  const createInternalObject = () => Object.create(internalObjectProto);
  const isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
  function initProps(instance, rawProps, isStateful, isSSR = false) {
    const props = {};
    const attrs = createInternalObject();
    instance.propsDefaults = /* @__PURE__ */ Object.create(null);
    setFullProps(instance, rawProps, props, attrs);
    for (const key in instance.propsOptions[0]) {
      if (!(key in props)) {
        props[key] = void 0;
      }
    }
    if (isStateful) {
      instance.props = isSSR ? props : shallowReactive(props);
    } else {
      if (!instance.type.props) {
        instance.props = attrs;
      } else {
        instance.props = props;
      }
    }
    instance.attrs = attrs;
  }
  function updateProps(instance, rawProps, rawPrevProps, optimized) {
    const {
      props,
      attrs,
      vnode: { patchFlag }
    } = instance;
    const rawCurrentProps = toRaw(props);
    const [options] = instance.propsOptions;
    let hasAttrsChanged = false;
    if (
      // always force full diff in dev
      // - #1942 if hmr is enabled with sfc component
      // - vite#872 non-sfc component used by sfc component
      (optimized || patchFlag > 0) && !(patchFlag & 16)
    ) {
      if (patchFlag & 8) {
        const propsToUpdate = instance.vnode.dynamicProps;
        for (let i = 0; i < propsToUpdate.length; i++) {
          let key = propsToUpdate[i];
          if (isEmitListener(instance.emitsOptions, key)) {
            continue;
          }
          const value = rawProps[key];
          if (options) {
            if (hasOwn$1(attrs, key)) {
              if (value !== attrs[key]) {
                attrs[key] = value;
                hasAttrsChanged = true;
              }
            } else {
              const camelizedKey = camelize(key);
              props[camelizedKey] = resolvePropValue(
                options,
                rawCurrentProps,
                camelizedKey,
                value,
                instance,
                false
              );
            }
          } else {
            if (value !== attrs[key]) {
              attrs[key] = value;
              hasAttrsChanged = true;
            }
          }
        }
      }
    } else {
      if (setFullProps(instance, rawProps, props, attrs)) {
        hasAttrsChanged = true;
      }
      let kebabKey;
      for (const key in rawCurrentProps) {
        if (!rawProps || // for camelCase
        !hasOwn$1(rawProps, key) && // it's possible the original props was passed in as kebab-case
        // and converted to camelCase (#955)
        ((kebabKey = hyphenate(key)) === key || !hasOwn$1(rawProps, kebabKey))) {
          if (options) {
            if (rawPrevProps && // for camelCase
            (rawPrevProps[key] !== void 0 || // for kebab-case
            rawPrevProps[kebabKey] !== void 0)) {
              props[key] = resolvePropValue(
                options,
                rawCurrentProps,
                key,
                void 0,
                instance,
                true
              );
            }
          } else {
            delete props[key];
          }
        }
      }
      if (attrs !== rawCurrentProps) {
        for (const key in attrs) {
          if (!rawProps || !hasOwn$1(rawProps, key) && true) {
            delete attrs[key];
            hasAttrsChanged = true;
          }
        }
      }
    }
    if (hasAttrsChanged) {
      trigger(instance.attrs, "set", "");
    }
  }
  function setFullProps(instance, rawProps, props, attrs) {
    const [options, needCastKeys] = instance.propsOptions;
    let hasAttrsChanged = false;
    let rawCastValues;
    if (rawProps) {
      for (let key in rawProps) {
        if (isReservedProp(key)) {
          continue;
        }
        const value = rawProps[key];
        let camelKey;
        if (options && hasOwn$1(options, camelKey = camelize(key))) {
          if (!needCastKeys || !needCastKeys.includes(camelKey)) {
            props[camelKey] = value;
          } else {
            (rawCastValues || (rawCastValues = {}))[camelKey] = value;
          }
        } else if (!isEmitListener(instance.emitsOptions, key)) {
          if (!(key in attrs) || value !== attrs[key]) {
            attrs[key] = value;
            hasAttrsChanged = true;
          }
        }
      }
    }
    if (needCastKeys) {
      const rawCurrentProps = toRaw(props);
      const castValues = rawCastValues || EMPTY_OBJ;
      for (let i = 0; i < needCastKeys.length; i++) {
        const key = needCastKeys[i];
        props[key] = resolvePropValue(
          options,
          rawCurrentProps,
          key,
          castValues[key],
          instance,
          !hasOwn$1(castValues, key)
        );
      }
    }
    return hasAttrsChanged;
  }
  function resolvePropValue(options, props, key, value, instance, isAbsent) {
    const opt = options[key];
    if (opt != null) {
      const hasDefault = hasOwn$1(opt, "default");
      if (hasDefault && value === void 0) {
        const defaultValue = opt.default;
        if (opt.type !== Function && !opt.skipFactory && isFunction$1(defaultValue)) {
          const { propsDefaults } = instance;
          if (key in propsDefaults) {
            value = propsDefaults[key];
          } else {
            const reset = setCurrentInstance(instance);
            value = propsDefaults[key] = defaultValue.call(
              null,
              props
            );
            reset();
          }
        } else {
          value = defaultValue;
        }
        if (instance.ce) {
          instance.ce._setProp(key, value);
        }
      }
      if (opt[
        0
        /* shouldCast */
      ]) {
        if (isAbsent && !hasDefault) {
          value = false;
        } else if (opt[
          1
          /* shouldCastTrue */
        ] && (value === "" || value === hyphenate(key))) {
          value = true;
        }
      }
    }
    return value;
  }
  const mixinPropsCache = /* @__PURE__ */ new WeakMap();
  function normalizePropsOptions(comp, appContext, asMixin = false) {
    const cache2 = asMixin ? mixinPropsCache : appContext.propsCache;
    const cached = cache2.get(comp);
    if (cached) {
      return cached;
    }
    const raw = comp.props;
    const normalized = {};
    const needCastKeys = [];
    let hasExtends = false;
    if (!isFunction$1(comp)) {
      const extendProps = (raw2) => {
        hasExtends = true;
        const [props, keys] = normalizePropsOptions(raw2, appContext, true);
        extend(normalized, props);
        if (keys) needCastKeys.push(...keys);
      };
      if (!asMixin && appContext.mixins.length) {
        appContext.mixins.forEach(extendProps);
      }
      if (comp.extends) {
        extendProps(comp.extends);
      }
      if (comp.mixins) {
        comp.mixins.forEach(extendProps);
      }
    }
    if (!raw && !hasExtends) {
      if (isObject$1(comp)) {
        cache2.set(comp, EMPTY_ARR);
      }
      return EMPTY_ARR;
    }
    if (isArray$1(raw)) {
      for (let i = 0; i < raw.length; i++) {
        const normalizedKey = camelize(raw[i]);
        if (validatePropName(normalizedKey)) {
          normalized[normalizedKey] = EMPTY_OBJ;
        }
      }
    } else if (raw) {
      for (const key in raw) {
        const normalizedKey = camelize(key);
        if (validatePropName(normalizedKey)) {
          const opt = raw[key];
          const prop = normalized[normalizedKey] = isArray$1(opt) || isFunction$1(opt) ? { type: opt } : extend({}, opt);
          const propType = prop.type;
          let shouldCast = false;
          let shouldCastTrue = true;
          if (isArray$1(propType)) {
            for (let index = 0; index < propType.length; ++index) {
              const type = propType[index];
              const typeName = isFunction$1(type) && type.name;
              if (typeName === "Boolean") {
                shouldCast = true;
                break;
              } else if (typeName === "String") {
                shouldCastTrue = false;
              }
            }
          } else {
            shouldCast = isFunction$1(propType) && propType.name === "Boolean";
          }
          prop[
            0
            /* shouldCast */
          ] = shouldCast;
          prop[
            1
            /* shouldCastTrue */
          ] = shouldCastTrue;
          if (shouldCast || hasOwn$1(prop, "default")) {
            needCastKeys.push(normalizedKey);
          }
        }
      }
    }
    const res = [normalized, needCastKeys];
    if (isObject$1(comp)) {
      cache2.set(comp, res);
    }
    return res;
  }
  function validatePropName(key) {
    if (key[0] !== "$" && !isReservedProp(key)) {
      return true;
    }
    return false;
  }
  const isInternalKey = (key) => key[0] === "_" || key === "$stable";
  const normalizeSlotValue = (value) => isArray$1(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
  const normalizeSlot = (key, rawSlot, ctx) => {
    if (rawSlot._n) {
      return rawSlot;
    }
    const normalized = withCtx((...args) => {
      if (false) ;
      return normalizeSlotValue(rawSlot(...args));
    }, ctx);
    normalized._c = false;
    return normalized;
  };
  const normalizeObjectSlots = (rawSlots, slots, instance) => {
    const ctx = rawSlots._ctx;
    for (const key in rawSlots) {
      if (isInternalKey(key)) continue;
      const value = rawSlots[key];
      if (isFunction$1(value)) {
        slots[key] = normalizeSlot(key, value, ctx);
      } else if (value != null) {
        const normalized = normalizeSlotValue(value);
        slots[key] = () => normalized;
      }
    }
  };
  const normalizeVNodeSlots = (instance, children) => {
    const normalized = normalizeSlotValue(children);
    instance.slots.default = () => normalized;
  };
  const assignSlots = (slots, children, optimized) => {
    for (const key in children) {
      if (optimized || key !== "_") {
        slots[key] = children[key];
      }
    }
  };
  const initSlots = (instance, children, optimized) => {
    const slots = instance.slots = createInternalObject();
    if (instance.vnode.shapeFlag & 32) {
      const type = children._;
      if (type) {
        assignSlots(slots, children, optimized);
        if (optimized) {
          def(slots, "_", type, true);
        }
      } else {
        normalizeObjectSlots(children, slots);
      }
    } else if (children) {
      normalizeVNodeSlots(instance, children);
    }
  };
  const updateSlots = (instance, children, optimized) => {
    const { vnode, slots } = instance;
    let needDeletionCheck = true;
    let deletionComparisonTarget = EMPTY_OBJ;
    if (vnode.shapeFlag & 32) {
      const type = children._;
      if (type) {
        if (optimized && type === 1) {
          needDeletionCheck = false;
        } else {
          assignSlots(slots, children, optimized);
        }
      } else {
        needDeletionCheck = !children.$stable;
        normalizeObjectSlots(children, slots);
      }
      deletionComparisonTarget = children;
    } else if (children) {
      normalizeVNodeSlots(instance, children);
      deletionComparisonTarget = { default: 1 };
    }
    if (needDeletionCheck) {
      for (const key in slots) {
        if (!isInternalKey(key) && deletionComparisonTarget[key] == null) {
          delete slots[key];
        }
      }
    }
  };
  const queuePostRenderEffect = queueEffectWithSuspense;
  function createRenderer(options) {
    return baseCreateRenderer(options);
  }
  function baseCreateRenderer(options, createHydrationFns) {
    const target = getGlobalThis$1();
    target.__VUE__ = true;
    const {
      insert: hostInsert,
      remove: hostRemove,
      patchProp: hostPatchProp,
      createElement: hostCreateElement,
      createText: hostCreateText,
      createComment: hostCreateComment,
      setText: hostSetText,
      setElementText: hostSetElementText,
      parentNode: hostParentNode,
      nextSibling: hostNextSibling,
      setScopeId: hostSetScopeId = NOOP,
      insertStaticContent: hostInsertStaticContent
    } = options;
    const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
      if (n1 === n2) {
        return;
      }
      if (n1 && !isSameVNodeType(n1, n2)) {
        anchor = getNextHostNode(n1);
        unmount(n1, parentComponent, parentSuspense, true);
        n1 = null;
      }
      if (n2.patchFlag === -2) {
        optimized = false;
        n2.dynamicChildren = null;
      }
      const { type, ref: ref3, shapeFlag } = n2;
      switch (type) {
        case Text:
          processText(n1, n2, container, anchor);
          break;
        case Comment:
          processCommentNode(n1, n2, container, anchor);
          break;
        case Static:
          if (n1 == null) {
            mountStaticNode(n2, container, anchor, namespace);
          }
          break;
        case Fragment:
          processFragment(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          break;
        default:
          if (shapeFlag & 1) {
            processElement(
              n1,
              n2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else if (shapeFlag & 6) {
            processComponent(
              n1,
              n2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else if (shapeFlag & 64) {
            type.process(
              n1,
              n2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized,
              internals
            );
          } else if (shapeFlag & 128) {
            type.process(
              n1,
              n2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized,
              internals
            );
          } else ;
      }
      if (ref3 != null && parentComponent) {
        setRef(ref3, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
      }
    };
    const processText = (n1, n2, container, anchor) => {
      if (n1 == null) {
        hostInsert(
          n2.el = hostCreateText(n2.children),
          container,
          anchor
        );
      } else {
        const el = n2.el = n1.el;
        if (n2.children !== n1.children) {
          hostSetText(el, n2.children);
        }
      }
    };
    const processCommentNode = (n1, n2, container, anchor) => {
      if (n1 == null) {
        hostInsert(
          n2.el = hostCreateComment(n2.children || ""),
          container,
          anchor
        );
      } else {
        n2.el = n1.el;
      }
    };
    const mountStaticNode = (n2, container, anchor, namespace) => {
      [n2.el, n2.anchor] = hostInsertStaticContent(
        n2.children,
        container,
        anchor,
        namespace,
        n2.el,
        n2.anchor
      );
    };
    const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
      let next;
      while (el && el !== anchor) {
        next = hostNextSibling(el);
        hostInsert(el, container, nextSibling);
        el = next;
      }
      hostInsert(anchor, container, nextSibling);
    };
    const removeStaticNode = ({ el, anchor }) => {
      let next;
      while (el && el !== anchor) {
        next = hostNextSibling(el);
        hostRemove(el);
        el = next;
      }
      hostRemove(anchor);
    };
    const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      if (n2.type === "svg") {
        namespace = "svg";
      } else if (n2.type === "math") {
        namespace = "mathml";
      }
      if (n1 == null) {
        mountElement(
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        patchElement(
          n1,
          n2,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    };
    const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      let el;
      let vnodeHook;
      const { props, shapeFlag, transition, dirs } = vnode;
      el = vnode.el = hostCreateElement(
        vnode.type,
        namespace,
        props && props.is,
        props
      );
      if (shapeFlag & 8) {
        hostSetElementText(el, vnode.children);
      } else if (shapeFlag & 16) {
        mountChildren(
          vnode.children,
          el,
          null,
          parentComponent,
          parentSuspense,
          resolveChildrenNamespace(vnode, namespace),
          slotScopeIds,
          optimized
        );
      }
      if (dirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "created");
      }
      setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
      if (props) {
        for (const key in props) {
          if (key !== "value" && !isReservedProp(key)) {
            hostPatchProp(el, key, null, props[key], namespace, parentComponent);
          }
        }
        if ("value" in props) {
          hostPatchProp(el, "value", null, props.value, namespace);
        }
        if (vnodeHook = props.onVnodeBeforeMount) {
          invokeVNodeHook(vnodeHook, parentComponent, vnode);
        }
      }
      if (dirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
      }
      const needCallTransitionHooks = needTransition(parentSuspense, transition);
      if (needCallTransitionHooks) {
        transition.beforeEnter(el);
      }
      hostInsert(el, container, anchor);
      if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
        queuePostRenderEffect(() => {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
          needCallTransitionHooks && transition.enter(el);
          dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
        }, parentSuspense);
      }
    };
    const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
      if (scopeId) {
        hostSetScopeId(el, scopeId);
      }
      if (slotScopeIds) {
        for (let i = 0; i < slotScopeIds.length; i++) {
          hostSetScopeId(el, slotScopeIds[i]);
        }
      }
      if (parentComponent) {
        let subTree = parentComponent.subTree;
        if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
          const parentVNode = parentComponent.vnode;
          setScopeId(
            el,
            parentVNode,
            parentVNode.scopeId,
            parentVNode.slotScopeIds,
            parentComponent.parent
          );
        }
      }
    };
    const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start2 = 0) => {
      for (let i = start2; i < children.length; i++) {
        const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
        patch(
          null,
          child,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    };
    const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      const el = n2.el = n1.el;
      let { patchFlag, dynamicChildren, dirs } = n2;
      patchFlag |= n1.patchFlag & 16;
      const oldProps = n1.props || EMPTY_OBJ;
      const newProps = n2.props || EMPTY_OBJ;
      let vnodeHook;
      parentComponent && toggleRecurse(parentComponent, false);
      if (vnodeHook = newProps.onVnodeBeforeUpdate) {
        invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
      }
      if (dirs) {
        invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
      }
      parentComponent && toggleRecurse(parentComponent, true);
      if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) {
        hostSetElementText(el, "");
      }
      if (dynamicChildren) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          el,
          parentComponent,
          parentSuspense,
          resolveChildrenNamespace(n2, namespace),
          slotScopeIds
        );
      } else if (!optimized) {
        patchChildren(
          n1,
          n2,
          el,
          null,
          parentComponent,
          parentSuspense,
          resolveChildrenNamespace(n2, namespace),
          slotScopeIds,
          false
        );
      }
      if (patchFlag > 0) {
        if (patchFlag & 16) {
          patchProps(el, oldProps, newProps, parentComponent, namespace);
        } else {
          if (patchFlag & 2) {
            if (oldProps.class !== newProps.class) {
              hostPatchProp(el, "class", null, newProps.class, namespace);
            }
          }
          if (patchFlag & 4) {
            hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
          }
          if (patchFlag & 8) {
            const propsToUpdate = n2.dynamicProps;
            for (let i = 0; i < propsToUpdate.length; i++) {
              const key = propsToUpdate[i];
              const prev = oldProps[key];
              const next = newProps[key];
              if (next !== prev || key === "value") {
                hostPatchProp(el, key, prev, next, namespace, parentComponent);
              }
            }
          }
        }
        if (patchFlag & 1) {
          if (n1.children !== n2.children) {
            hostSetElementText(el, n2.children);
          }
        }
      } else if (!optimized && dynamicChildren == null) {
        patchProps(el, oldProps, newProps, parentComponent, namespace);
      }
      if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
        queuePostRenderEffect(() => {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
          dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
        }, parentSuspense);
      }
    };
    const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
      for (let i = 0; i < newChildren.length; i++) {
        const oldVNode = oldChildren[i];
        const newVNode = newChildren[i];
        const container = (
          // oldVNode may be an errored async setup() component inside Suspense
          // which will not have a mounted element
          oldVNode.el && // - In the case of a Fragment, we need to provide the actual parent
          // of the Fragment itself so it can move its children.
          (oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
          // which also requires the correct parent container
          !isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
          oldVNode.shapeFlag & (6 | 64)) ? hostParentNode(oldVNode.el) : (
            // In other cases, the parent container is not actually used so we
            // just pass the block element here to avoid a DOM parentNode call.
            fallbackContainer
          )
        );
        patch(
          oldVNode,
          newVNode,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          true
        );
      }
    };
    const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
      if (oldProps !== newProps) {
        if (oldProps !== EMPTY_OBJ) {
          for (const key in oldProps) {
            if (!isReservedProp(key) && !(key in newProps)) {
              hostPatchProp(
                el,
                key,
                oldProps[key],
                null,
                namespace,
                parentComponent
              );
            }
          }
        }
        for (const key in newProps) {
          if (isReservedProp(key)) continue;
          const next = newProps[key];
          const prev = oldProps[key];
          if (next !== prev && key !== "value") {
            hostPatchProp(el, key, prev, next, namespace, parentComponent);
          }
        }
        if ("value" in newProps) {
          hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
        }
      }
    };
    const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
      const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
      let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
      if (fragmentSlotScopeIds) {
        slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
      }
      if (n1 == null) {
        hostInsert(fragmentStartAnchor, container, anchor);
        hostInsert(fragmentEndAnchor, container, anchor);
        mountChildren(
          // #10007
          // such fragment like `<></>` will be compiled into
          // a fragment which doesn't have a children.
          // In this case fallback to an empty array
          n2.children || [],
          container,
          fragmentEndAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
        // of renderSlot() with no valid children
        n1.dynamicChildren) {
          patchBlockChildren(
            n1.dynamicChildren,
            dynamicChildren,
            container,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds
          );
          if (
            // #2080 if the stable fragment has a key, it's a <template v-for> that may
            //  get moved around. Make sure all root level vnodes inherit el.
            // #2134 or if it's a component root, it may also get moved around
            // as the component is being moved.
            n2.key != null || parentComponent && n2 === parentComponent.subTree
          ) {
            traverseStaticChildren(
              n1,
              n2,
              true
              /* shallow */
            );
          }
        } else {
          patchChildren(
            n1,
            n2,
            container,
            fragmentEndAnchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        }
      }
    };
    const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      n2.slotScopeIds = slotScopeIds;
      if (n1 == null) {
        if (n2.shapeFlag & 512) {
          parentComponent.ctx.activate(
            n2,
            container,
            anchor,
            namespace,
            optimized
          );
        } else {
          mountComponent(
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            optimized
          );
        }
      } else {
        updateComponent(n1, n2, optimized);
      }
    };
    const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
      const instance = initialVNode.component = createComponentInstance(
        initialVNode,
        parentComponent,
        parentSuspense
      );
      if (isKeepAlive(initialVNode)) {
        instance.ctx.renderer = internals;
      }
      {
        setupComponent(instance, false, optimized);
      }
      if (instance.asyncDep) {
        parentSuspense && parentSuspense.registerDep(instance, setupRenderEffect, optimized);
        if (!initialVNode.el) {
          const placeholder = instance.subTree = createVNode(Comment);
          processCommentNode(null, placeholder, container, anchor);
        }
      } else {
        setupRenderEffect(
          instance,
          initialVNode,
          container,
          anchor,
          parentSuspense,
          namespace,
          optimized
        );
      }
    };
    const updateComponent = (n1, n2, optimized) => {
      const instance = n2.component = n1.component;
      if (shouldUpdateComponent(n1, n2, optimized)) {
        if (instance.asyncDep && !instance.asyncResolved) {
          updateComponentPreRender(instance, n2, optimized);
          return;
        } else {
          instance.next = n2;
          instance.update();
        }
      } else {
        n2.el = n1.el;
        instance.vnode = n2;
      }
    };
    const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
      const componentUpdateFn = () => {
        if (!instance.isMounted) {
          let vnodeHook;
          const { el, props } = initialVNode;
          const { bm, m, parent, root, type } = instance;
          const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
          toggleRecurse(instance, false);
          if (bm) {
            invokeArrayFns(bm);
          }
          if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
            invokeVNodeHook(vnodeHook, parent, initialVNode);
          }
          toggleRecurse(instance, true);
          {
            if (root.ce) {
              root.ce._injectChildStyle(type);
            }
            const subTree = instance.subTree = renderComponentRoot(instance);
            patch(
              null,
              subTree,
              container,
              anchor,
              instance,
              parentSuspense,
              namespace
            );
            initialVNode.el = subTree.el;
          }
          if (m) {
            queuePostRenderEffect(m, parentSuspense);
          }
          if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
            const scopedInitialVNode = initialVNode;
            queuePostRenderEffect(
              () => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
              parentSuspense
            );
          }
          if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) {
            instance.a && queuePostRenderEffect(instance.a, parentSuspense);
          }
          instance.isMounted = true;
          initialVNode = container = anchor = null;
        } else {
          let { next, bu, u, parent, vnode } = instance;
          {
            const nonHydratedAsyncRoot = locateNonHydratedAsyncRoot(instance);
            if (nonHydratedAsyncRoot) {
              if (next) {
                next.el = vnode.el;
                updateComponentPreRender(instance, next, optimized);
              }
              nonHydratedAsyncRoot.asyncDep.then(() => {
                if (!instance.isUnmounted) {
                  componentUpdateFn();
                }
              });
              return;
            }
          }
          let originNext = next;
          let vnodeHook;
          toggleRecurse(instance, false);
          if (next) {
            next.el = vnode.el;
            updateComponentPreRender(instance, next, optimized);
          } else {
            next = vnode;
          }
          if (bu) {
            invokeArrayFns(bu);
          }
          if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) {
            invokeVNodeHook(vnodeHook, parent, next, vnode);
          }
          toggleRecurse(instance, true);
          const nextTree = renderComponentRoot(instance);
          const prevTree = instance.subTree;
          instance.subTree = nextTree;
          patch(
            prevTree,
            nextTree,
            // parent may have changed if it's in a teleport
            hostParentNode(prevTree.el),
            // anchor may have changed if it's in a fragment
            getNextHostNode(prevTree),
            instance,
            parentSuspense,
            namespace
          );
          next.el = nextTree.el;
          if (originNext === null) {
            updateHOCHostEl(instance, nextTree.el);
          }
          if (u) {
            queuePostRenderEffect(u, parentSuspense);
          }
          if (vnodeHook = next.props && next.props.onVnodeUpdated) {
            queuePostRenderEffect(
              () => invokeVNodeHook(vnodeHook, parent, next, vnode),
              parentSuspense
            );
          }
        }
      };
      instance.scope.on();
      const effect2 = instance.effect = new ReactiveEffect(componentUpdateFn);
      instance.scope.off();
      const update = instance.update = effect2.run.bind(effect2);
      const job = instance.job = effect2.runIfDirty.bind(effect2);
      job.i = instance;
      job.id = instance.uid;
      effect2.scheduler = () => queueJob(job);
      toggleRecurse(instance, true);
      update();
    };
    const updateComponentPreRender = (instance, nextVNode, optimized) => {
      nextVNode.component = instance;
      const prevProps = instance.vnode.props;
      instance.vnode = nextVNode;
      instance.next = null;
      updateProps(instance, nextVNode.props, prevProps, optimized);
      updateSlots(instance, nextVNode.children, optimized);
      pauseTracking();
      flushPreFlushCbs(instance);
      resetTracking();
    };
    const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
      const c1 = n1 && n1.children;
      const prevShapeFlag = n1 ? n1.shapeFlag : 0;
      const c2 = n2.children;
      const { patchFlag, shapeFlag } = n2;
      if (patchFlag > 0) {
        if (patchFlag & 128) {
          patchKeyedChildren(
            c1,
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          return;
        } else if (patchFlag & 256) {
          patchUnkeyedChildren(
            c1,
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          return;
        }
      }
      if (shapeFlag & 8) {
        if (prevShapeFlag & 16) {
          unmountChildren(c1, parentComponent, parentSuspense);
        }
        if (c2 !== c1) {
          hostSetElementText(container, c2);
        }
      } else {
        if (prevShapeFlag & 16) {
          if (shapeFlag & 16) {
            patchKeyedChildren(
              c1,
              c2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else {
            unmountChildren(c1, parentComponent, parentSuspense, true);
          }
        } else {
          if (prevShapeFlag & 8) {
            hostSetElementText(container, "");
          }
          if (shapeFlag & 16) {
            mountChildren(
              c2,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          }
        }
      }
    };
    const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      c1 = c1 || EMPTY_ARR;
      c2 = c2 || EMPTY_ARR;
      const oldLength = c1.length;
      const newLength = c2.length;
      const commonLength = Math.min(oldLength, newLength);
      let i;
      for (i = 0; i < commonLength; i++) {
        const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
        patch(
          c1[i],
          nextChild,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
      if (oldLength > newLength) {
        unmountChildren(
          c1,
          parentComponent,
          parentSuspense,
          true,
          false,
          commonLength
        );
      } else {
        mountChildren(
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized,
          commonLength
        );
      }
    };
    const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
      let i = 0;
      const l2 = c2.length;
      let e1 = c1.length - 1;
      let e2 = l2 - 1;
      while (i <= e1 && i <= e2) {
        const n1 = c1[i];
        const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
        if (isSameVNodeType(n1, n2)) {
          patch(
            n1,
            n2,
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          break;
        }
        i++;
      }
      while (i <= e1 && i <= e2) {
        const n1 = c1[e1];
        const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
        if (isSameVNodeType(n1, n2)) {
          patch(
            n1,
            n2,
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          break;
        }
        e1--;
        e2--;
      }
      if (i > e1) {
        if (i <= e2) {
          const nextPos = e2 + 1;
          const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
          while (i <= e2) {
            patch(
              null,
              c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]),
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
            i++;
          }
        }
      } else if (i > e2) {
        while (i <= e1) {
          unmount(c1[i], parentComponent, parentSuspense, true);
          i++;
        }
      } else {
        const s1 = i;
        const s2 = i;
        const keyToNewIndexMap = /* @__PURE__ */ new Map();
        for (i = s2; i <= e2; i++) {
          const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
          if (nextChild.key != null) {
            keyToNewIndexMap.set(nextChild.key, i);
          }
        }
        let j;
        let patched = 0;
        const toBePatched = e2 - s2 + 1;
        let moved = false;
        let maxNewIndexSoFar = 0;
        const newIndexToOldIndexMap = new Array(toBePatched);
        for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
        for (i = s1; i <= e1; i++) {
          const prevChild = c1[i];
          if (patched >= toBePatched) {
            unmount(prevChild, parentComponent, parentSuspense, true);
            continue;
          }
          let newIndex;
          if (prevChild.key != null) {
            newIndex = keyToNewIndexMap.get(prevChild.key);
          } else {
            for (j = s2; j <= e2; j++) {
              if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
                newIndex = j;
                break;
              }
            }
          }
          if (newIndex === void 0) {
            unmount(prevChild, parentComponent, parentSuspense, true);
          } else {
            newIndexToOldIndexMap[newIndex - s2] = i + 1;
            if (newIndex >= maxNewIndexSoFar) {
              maxNewIndexSoFar = newIndex;
            } else {
              moved = true;
            }
            patch(
              prevChild,
              c2[newIndex],
              container,
              null,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
            patched++;
          }
        }
        const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
        j = increasingNewIndexSequence.length - 1;
        for (i = toBePatched - 1; i >= 0; i--) {
          const nextIndex = s2 + i;
          const nextChild = c2[nextIndex];
          const anchor = nextIndex + 1 < l2 ? c2[nextIndex + 1].el : parentAnchor;
          if (newIndexToOldIndexMap[i] === 0) {
            patch(
              null,
              nextChild,
              container,
              anchor,
              parentComponent,
              parentSuspense,
              namespace,
              slotScopeIds,
              optimized
            );
          } else if (moved) {
            if (j < 0 || i !== increasingNewIndexSequence[j]) {
              move(nextChild, container, anchor, 2);
            } else {
              j--;
            }
          }
        }
      }
    };
    const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
      const { el, type, transition, children, shapeFlag } = vnode;
      if (shapeFlag & 6) {
        move(vnode.component.subTree, container, anchor, moveType);
        return;
      }
      if (shapeFlag & 128) {
        vnode.suspense.move(container, anchor, moveType);
        return;
      }
      if (shapeFlag & 64) {
        type.move(vnode, container, anchor, internals);
        return;
      }
      if (type === Fragment) {
        hostInsert(el, container, anchor);
        for (let i = 0; i < children.length; i++) {
          move(children[i], container, anchor, moveType);
        }
        hostInsert(vnode.anchor, container, anchor);
        return;
      }
      if (type === Static) {
        moveStaticNode(vnode, container, anchor);
        return;
      }
      const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
      if (needTransition2) {
        if (moveType === 0) {
          transition.beforeEnter(el);
          hostInsert(el, container, anchor);
          queuePostRenderEffect(() => transition.enter(el), parentSuspense);
        } else {
          const { leave, delayLeave, afterLeave } = transition;
          const remove22 = () => hostInsert(el, container, anchor);
          const performLeave = () => {
            leave(el, () => {
              remove22();
              afterLeave && afterLeave();
            });
          };
          if (delayLeave) {
            delayLeave(el, remove22, performLeave);
          } else {
            performLeave();
          }
        }
      } else {
        hostInsert(el, container, anchor);
      }
    };
    const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
      const {
        type,
        props,
        ref: ref3,
        children,
        dynamicChildren,
        shapeFlag,
        patchFlag,
        dirs,
        cacheIndex
      } = vnode;
      if (patchFlag === -2) {
        optimized = false;
      }
      if (ref3 != null) {
        setRef(ref3, null, parentSuspense, vnode, true);
      }
      if (cacheIndex != null) {
        parentComponent.renderCache[cacheIndex] = void 0;
      }
      if (shapeFlag & 256) {
        parentComponent.ctx.deactivate(vnode);
        return;
      }
      const shouldInvokeDirs = shapeFlag & 1 && dirs;
      const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
      let vnodeHook;
      if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
        invokeVNodeHook(vnodeHook, parentComponent, vnode);
      }
      if (shapeFlag & 6) {
        unmountComponent(vnode.component, parentSuspense, doRemove);
      } else {
        if (shapeFlag & 128) {
          vnode.suspense.unmount(parentSuspense, doRemove);
          return;
        }
        if (shouldInvokeDirs) {
          invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
        }
        if (shapeFlag & 64) {
          vnode.type.remove(
            vnode,
            parentComponent,
            parentSuspense,
            internals,
            doRemove
          );
        } else if (dynamicChildren && // #5154
        // when v-once is used inside a block, setBlockTracking(-1) marks the
        // parent block with hasOnce: true
        // so that it doesn't take the fast path during unmount - otherwise
        // components nested in v-once are never unmounted.
        !dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
        (type !== Fragment || patchFlag > 0 && patchFlag & 64)) {
          unmountChildren(
            dynamicChildren,
            parentComponent,
            parentSuspense,
            false,
            true
          );
        } else if (type === Fragment && patchFlag & (128 | 256) || !optimized && shapeFlag & 16) {
          unmountChildren(children, parentComponent, parentSuspense);
        }
        if (doRemove) {
          remove2(vnode);
        }
      }
      if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs) {
        queuePostRenderEffect(() => {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
          shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
        }, parentSuspense);
      }
    };
    const remove2 = (vnode) => {
      const { type, el, anchor, transition } = vnode;
      if (type === Fragment) {
        {
          removeFragment(el, anchor);
        }
        return;
      }
      if (type === Static) {
        removeStaticNode(vnode);
        return;
      }
      const performRemove = () => {
        hostRemove(el);
        if (transition && !transition.persisted && transition.afterLeave) {
          transition.afterLeave();
        }
      };
      if (vnode.shapeFlag & 1 && transition && !transition.persisted) {
        const { leave, delayLeave } = transition;
        const performLeave = () => leave(el, performRemove);
        if (delayLeave) {
          delayLeave(vnode.el, performRemove, performLeave);
        } else {
          performLeave();
        }
      } else {
        performRemove();
      }
    };
    const removeFragment = (cur, end) => {
      let next;
      while (cur !== end) {
        next = hostNextSibling(cur);
        hostRemove(cur);
        cur = next;
      }
      hostRemove(end);
    };
    const unmountComponent = (instance, parentSuspense, doRemove) => {
      const { bum, scope, job, subTree, um, m, a } = instance;
      invalidateMount(m);
      invalidateMount(a);
      if (bum) {
        invokeArrayFns(bum);
      }
      scope.stop();
      if (job) {
        job.flags |= 8;
        unmount(subTree, instance, parentSuspense, doRemove);
      }
      if (um) {
        queuePostRenderEffect(um, parentSuspense);
      }
      queuePostRenderEffect(() => {
        instance.isUnmounted = true;
      }, parentSuspense);
      if (parentSuspense && parentSuspense.pendingBranch && !parentSuspense.isUnmounted && instance.asyncDep && !instance.asyncResolved && instance.suspenseId === parentSuspense.pendingId) {
        parentSuspense.deps--;
        if (parentSuspense.deps === 0) {
          parentSuspense.resolve();
        }
      }
    };
    const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start2 = 0) => {
      for (let i = start2; i < children.length; i++) {
        unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
      }
    };
    const getNextHostNode = (vnode) => {
      if (vnode.shapeFlag & 6) {
        return getNextHostNode(vnode.component.subTree);
      }
      if (vnode.shapeFlag & 128) {
        return vnode.suspense.next();
      }
      const el = hostNextSibling(vnode.anchor || vnode.el);
      const teleportEnd = el && el[TeleportEndKey];
      return teleportEnd ? hostNextSibling(teleportEnd) : el;
    };
    let isFlushing = false;
    const render = (vnode, container, namespace) => {
      if (vnode == null) {
        if (container._vnode) {
          unmount(container._vnode, null, null, true);
        }
      } else {
        patch(
          container._vnode || null,
          vnode,
          container,
          null,
          null,
          null,
          namespace
        );
      }
      container._vnode = vnode;
      if (!isFlushing) {
        isFlushing = true;
        flushPreFlushCbs();
        flushPostFlushCbs();
        isFlushing = false;
      }
    };
    const internals = {
      p: patch,
      um: unmount,
      m: move,
      r: remove2,
      mt: mountComponent,
      mc: mountChildren,
      pc: patchChildren,
      pbc: patchBlockChildren,
      n: getNextHostNode,
      o: options
    };
    let hydrate;
    return {
      render,
      hydrate,
      createApp: createAppAPI(render)
    };
  }
  function resolveChildrenNamespace({ type, props }, currentNamespace) {
    return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
  }
  function toggleRecurse({ effect: effect2, job }, allowed) {
    if (allowed) {
      effect2.flags |= 32;
      job.flags |= 4;
    } else {
      effect2.flags &= -33;
      job.flags &= -5;
    }
  }
  function needTransition(parentSuspense, transition) {
    return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
  }
  function traverseStaticChildren(n1, n2, shallow = false) {
    const ch1 = n1.children;
    const ch2 = n2.children;
    if (isArray$1(ch1) && isArray$1(ch2)) {
      for (let i = 0; i < ch1.length; i++) {
        const c1 = ch1[i];
        let c2 = ch2[i];
        if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
          if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
            c2 = ch2[i] = cloneIfMounted(ch2[i]);
            c2.el = c1.el;
          }
          if (!shallow && c2.patchFlag !== -2)
            traverseStaticChildren(c1, c2);
        }
        if (c2.type === Text) {
          c2.el = c1.el;
        }
      }
    }
  }
  function getSequence(arr) {
    const p2 = arr.slice();
    const result = [0];
    let i, j, u, v, c;
    const len = arr.length;
    for (i = 0; i < len; i++) {
      const arrI = arr[i];
      if (arrI !== 0) {
        j = result[result.length - 1];
        if (arr[j] < arrI) {
          p2[i] = j;
          result.push(i);
          continue;
        }
        u = 0;
        v = result.length - 1;
        while (u < v) {
          c = u + v >> 1;
          if (arr[result[c]] < arrI) {
            u = c + 1;
          } else {
            v = c;
          }
        }
        if (arrI < arr[result[u]]) {
          if (u > 0) {
            p2[i] = result[u - 1];
          }
          result[u] = i;
        }
      }
    }
    u = result.length;
    v = result[u - 1];
    while (u-- > 0) {
      result[u] = v;
      v = p2[v];
    }
    return result;
  }
  function locateNonHydratedAsyncRoot(instance) {
    const subComponent = instance.subTree.component;
    if (subComponent) {
      if (subComponent.asyncDep && !subComponent.asyncResolved) {
        return subComponent;
      } else {
        return locateNonHydratedAsyncRoot(subComponent);
      }
    }
  }
  function invalidateMount(hooks) {
    if (hooks) {
      for (let i = 0; i < hooks.length; i++)
        hooks[i].flags |= 8;
    }
  }
  const ssrContextKey = Symbol.for("v-scx");
  const useSSRContext = () => {
    {
      const ctx = inject(ssrContextKey);
      return ctx;
    }
  };
  function watch(source, cb, options) {
    return doWatch(source, cb, options);
  }
  function doWatch(source, cb, options = EMPTY_OBJ) {
    const { immediate, deep, flush, once } = options;
    const baseWatchOptions = extend({}, options);
    const runsImmediately = cb && immediate || !cb && flush !== "post";
    let ssrCleanup;
    if (isInSSRComponentSetup) {
      if (flush === "sync") {
        const ctx = useSSRContext();
        ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
      } else if (!runsImmediately) {
        const watchStopHandle = () => {
        };
        watchStopHandle.stop = NOOP;
        watchStopHandle.resume = NOOP;
        watchStopHandle.pause = NOOP;
        return watchStopHandle;
      }
    }
    const instance = currentInstance;
    baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, instance, type, args);
    let isPre = false;
    if (flush === "post") {
      baseWatchOptions.scheduler = (job) => {
        queuePostRenderEffect(job, instance && instance.suspense);
      };
    } else if (flush !== "sync") {
      isPre = true;
      baseWatchOptions.scheduler = (job, isFirstRun) => {
        if (isFirstRun) {
          job();
        } else {
          queueJob(job);
        }
      };
    }
    baseWatchOptions.augmentJob = (job) => {
      if (cb) {
        job.flags |= 4;
      }
      if (isPre) {
        job.flags |= 2;
        if (instance) {
          job.id = instance.uid;
          job.i = instance;
        }
      }
    };
    const watchHandle = watch$1(source, cb, baseWatchOptions);
    if (isInSSRComponentSetup) {
      if (ssrCleanup) {
        ssrCleanup.push(watchHandle);
      } else if (runsImmediately) {
        watchHandle();
      }
    }
    return watchHandle;
  }
  function instanceWatch(source, value, options) {
    const publicThis = this.proxy;
    const getter = isString$1(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
    let cb;
    if (isFunction$1(value)) {
      cb = value;
    } else {
      cb = value.handler;
      options = value;
    }
    const reset = setCurrentInstance(this);
    const res = doWatch(getter, cb.bind(publicThis), options);
    reset();
    return res;
  }
  function createPathGetter(ctx, path) {
    const segments = path.split(".");
    return () => {
      let cur = ctx;
      for (let i = 0; i < segments.length && cur; i++) {
        cur = cur[segments[i]];
      }
      return cur;
    };
  }
  const getModelModifiers = (props, modelName) => {
    return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
  };
  function emit(instance, event, ...rawArgs) {
    if (instance.isUnmounted) return;
    const props = instance.vnode.props || EMPTY_OBJ;
    let args = rawArgs;
    const isModelListener2 = event.startsWith("update:");
    const modifiers = isModelListener2 && getModelModifiers(props, event.slice(7));
    if (modifiers) {
      if (modifiers.trim) {
        args = rawArgs.map((a) => isString$1(a) ? a.trim() : a);
      }
      if (modifiers.number) {
        args = rawArgs.map(looseToNumber);
      }
    }
    let handlerName;
    let handler = props[handlerName = toHandlerKey(event)] || // also try camelCase event handler (#2249)
    props[handlerName = toHandlerKey(camelize(event))];
    if (!handler && isModelListener2) {
      handler = props[handlerName = toHandlerKey(hyphenate(event))];
    }
    if (handler) {
      callWithAsyncErrorHandling(
        handler,
        instance,
        6,
        args
      );
    }
    const onceHandler = props[handlerName + `Once`];
    if (onceHandler) {
      if (!instance.emitted) {
        instance.emitted = {};
      } else if (instance.emitted[handlerName]) {
        return;
      }
      instance.emitted[handlerName] = true;
      callWithAsyncErrorHandling(
        onceHandler,
        instance,
        6,
        args
      );
    }
  }
  function normalizeEmitsOptions(comp, appContext, asMixin = false) {
    const cache2 = appContext.emitsCache;
    const cached = cache2.get(comp);
    if (cached !== void 0) {
      return cached;
    }
    const raw = comp.emits;
    let normalized = {};
    let hasExtends = false;
    if (!isFunction$1(comp)) {
      const extendEmits = (raw2) => {
        const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
        if (normalizedFromExtend) {
          hasExtends = true;
          extend(normalized, normalizedFromExtend);
        }
      };
      if (!asMixin && appContext.mixins.length) {
        appContext.mixins.forEach(extendEmits);
      }
      if (comp.extends) {
        extendEmits(comp.extends);
      }
      if (comp.mixins) {
        comp.mixins.forEach(extendEmits);
      }
    }
    if (!raw && !hasExtends) {
      if (isObject$1(comp)) {
        cache2.set(comp, null);
      }
      return null;
    }
    if (isArray$1(raw)) {
      raw.forEach((key) => normalized[key] = null);
    } else {
      extend(normalized, raw);
    }
    if (isObject$1(comp)) {
      cache2.set(comp, normalized);
    }
    return normalized;
  }
  function isEmitListener(options, key) {
    if (!options || !isOn(key)) {
      return false;
    }
    key = key.slice(2).replace(/Once$/, "");
    return hasOwn$1(options, key[0].toLowerCase() + key.slice(1)) || hasOwn$1(options, hyphenate(key)) || hasOwn$1(options, key);
  }
  function markAttrsAccessed() {
  }
  function renderComponentRoot(instance) {
    const {
      type: Component,
      vnode,
      proxy,
      withProxy,
      propsOptions: [propsOptions],
      slots,
      attrs,
      emit: emit2,
      render,
      renderCache,
      props,
      data,
      setupState,
      ctx,
      inheritAttrs
    } = instance;
    const prev = setCurrentRenderingInstance(instance);
    let result;
    let fallthroughAttrs;
    try {
      if (vnode.shapeFlag & 4) {
        const proxyToUse = withProxy || proxy;
        const thisProxy = false ? new Proxy(proxyToUse, {
          get(target, key, receiver) {
            warn$1(
              `Property '${String(
                key
              )}' was accessed via 'this'. Avoid using 'this' in templates.`
            );
            return Reflect.get(target, key, receiver);
          }
        }) : proxyToUse;
        result = normalizeVNode(
          render.call(
            thisProxy,
            proxyToUse,
            renderCache,
            false ? shallowReadonly(props) : props,
            setupState,
            data,
            ctx
          )
        );
        fallthroughAttrs = attrs;
      } else {
        const render2 = Component;
        if (false) ;
        result = normalizeVNode(
          render2.length > 1 ? render2(
            false ? shallowReadonly(props) : props,
            false ? {
              get attrs() {
                markAttrsAccessed();
                return shallowReadonly(attrs);
              },
              slots,
              emit: emit2
            } : { attrs, slots, emit: emit2 }
          ) : render2(
            false ? shallowReadonly(props) : props,
            null
          )
        );
        fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
      }
    } catch (err) {
      blockStack.length = 0;
      handleError(err, instance, 1);
      result = createVNode(Comment);
    }
    let root = result;
    if (fallthroughAttrs && inheritAttrs !== false) {
      const keys = Object.keys(fallthroughAttrs);
      const { shapeFlag } = root;
      if (keys.length) {
        if (shapeFlag & (1 | 6)) {
          if (propsOptions && keys.some(isModelListener)) {
            fallthroughAttrs = filterModelListeners(
              fallthroughAttrs,
              propsOptions
            );
          }
          root = cloneVNode(root, fallthroughAttrs, false, true);
        }
      }
    }
    if (vnode.dirs) {
      root = cloneVNode(root, null, false, true);
      root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
    }
    if (vnode.transition) {
      setTransitionHooks(root, vnode.transition);
    }
    {
      result = root;
    }
    setCurrentRenderingInstance(prev);
    return result;
  }
  const getFunctionalFallthrough = (attrs) => {
    let res;
    for (const key in attrs) {
      if (key === "class" || key === "style" || isOn(key)) {
        (res || (res = {}))[key] = attrs[key];
      }
    }
    return res;
  };
  const filterModelListeners = (attrs, props) => {
    const res = {};
    for (const key in attrs) {
      if (!isModelListener(key) || !(key.slice(9) in props)) {
        res[key] = attrs[key];
      }
    }
    return res;
  };
  function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
    const { props: prevProps, children: prevChildren, component } = prevVNode;
    const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
    const emits = component.emitsOptions;
    if (nextVNode.dirs || nextVNode.transition) {
      return true;
    }
    if (optimized && patchFlag >= 0) {
      if (patchFlag & 1024) {
        return true;
      }
      if (patchFlag & 16) {
        if (!prevProps) {
          return !!nextProps;
        }
        return hasPropsChanged(prevProps, nextProps, emits);
      } else if (patchFlag & 8) {
        const dynamicProps = nextVNode.dynamicProps;
        for (let i = 0; i < dynamicProps.length; i++) {
          const key = dynamicProps[i];
          if (nextProps[key] !== prevProps[key] && !isEmitListener(emits, key)) {
            return true;
          }
        }
      }
    } else {
      if (prevChildren || nextChildren) {
        if (!nextChildren || !nextChildren.$stable) {
          return true;
        }
      }
      if (prevProps === nextProps) {
        return false;
      }
      if (!prevProps) {
        return !!nextProps;
      }
      if (!nextProps) {
        return true;
      }
      return hasPropsChanged(prevProps, nextProps, emits);
    }
    return false;
  }
  function hasPropsChanged(prevProps, nextProps, emitsOptions) {
    const nextKeys = Object.keys(nextProps);
    if (nextKeys.length !== Object.keys(prevProps).length) {
      return true;
    }
    for (let i = 0; i < nextKeys.length; i++) {
      const key = nextKeys[i];
      if (nextProps[key] !== prevProps[key] && !isEmitListener(emitsOptions, key)) {
        return true;
      }
    }
    return false;
  }
  function updateHOCHostEl({ vnode, parent }, el) {
    while (parent) {
      const root = parent.subTree;
      if (root.suspense && root.suspense.activeBranch === vnode) {
        root.el = vnode.el;
      }
      if (root === vnode) {
        (vnode = parent.vnode).el = el;
        parent = parent.parent;
      } else {
        break;
      }
    }
  }
  const isSuspense = (type) => type.__isSuspense;
  function queueEffectWithSuspense(fn, suspense) {
    if (suspense && suspense.pendingBranch) {
      if (isArray$1(fn)) {
        suspense.effects.push(...fn);
      } else {
        suspense.effects.push(fn);
      }
    } else {
      queuePostFlushCb(fn);
    }
  }
  const Fragment = Symbol.for("v-fgt");
  const Text = Symbol.for("v-txt");
  const Comment = Symbol.for("v-cmt");
  const Static = Symbol.for("v-stc");
  const blockStack = [];
  let currentBlock = null;
  function openBlock(disableTracking = false) {
    blockStack.push(currentBlock = disableTracking ? null : []);
  }
  function closeBlock() {
    blockStack.pop();
    currentBlock = blockStack[blockStack.length - 1] || null;
  }
  let isBlockTreeEnabled = 1;
  function setBlockTracking(value, inVOnce = false) {
    isBlockTreeEnabled += value;
    if (value < 0 && currentBlock && inVOnce) {
      currentBlock.hasOnce = true;
    }
  }
  function setupBlock(vnode) {
    vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
    closeBlock();
    if (isBlockTreeEnabled > 0 && currentBlock) {
      currentBlock.push(vnode);
    }
    return vnode;
  }
  function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
    return setupBlock(
      createBaseVNode(
        type,
        props,
        children,
        patchFlag,
        dynamicProps,
        shapeFlag,
        true
      )
    );
  }
  function createBlock(type, props, children, patchFlag, dynamicProps) {
    return setupBlock(
      createVNode(
        type,
        props,
        children,
        patchFlag,
        dynamicProps,
        true
      )
    );
  }
  function isVNode$1(value) {
    return value ? value.__v_isVNode === true : false;
  }
  function isSameVNodeType(n1, n2) {
    return n1.type === n2.type && n1.key === n2.key;
  }
  const normalizeKey = ({ key }) => key != null ? key : null;
  const normalizeRef = ({
    ref: ref3,
    ref_key,
    ref_for
  }) => {
    if (typeof ref3 === "number") {
      ref3 = "" + ref3;
    }
    return ref3 != null ? isString$1(ref3) || isRef(ref3) || isFunction$1(ref3) ? { i: currentRenderingInstance, r: ref3, k: ref_key, f: !!ref_for } : ref3 : null;
  };
  function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
    const vnode = {
      __v_isVNode: true,
      __v_skip: true,
      type,
      props,
      key: props && normalizeKey(props),
      ref: props && normalizeRef(props),
      scopeId: currentScopeId,
      slotScopeIds: null,
      children,
      component: null,
      suspense: null,
      ssContent: null,
      ssFallback: null,
      dirs: null,
      transition: null,
      el: null,
      anchor: null,
      target: null,
      targetStart: null,
      targetAnchor: null,
      staticCount: 0,
      shapeFlag,
      patchFlag,
      dynamicProps,
      dynamicChildren: null,
      appContext: null,
      ctx: currentRenderingInstance
    };
    if (needFullChildrenNormalization) {
      normalizeChildren(vnode, children);
      if (shapeFlag & 128) {
        type.normalize(vnode);
      }
    } else if (children) {
      vnode.shapeFlag |= isString$1(children) ? 8 : 16;
    }
    if (isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
    !isBlockNode && // has current parent block
    currentBlock && // presence of a patch flag indicates this node needs patching on updates.
    // component nodes also should always be patched, because even if the
    // component doesn't need to update, it needs to persist the instance on to
    // the next vnode so that it can be properly unmounted later.
    (vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
    // vnode should not be considered dynamic due to handler caching.
    vnode.patchFlag !== 32) {
      currentBlock.push(vnode);
    }
    return vnode;
  }
  const createVNode = _createVNode;
  function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
    if (!type || type === NULL_DYNAMIC_COMPONENT) {
      type = Comment;
    }
    if (isVNode$1(type)) {
      const cloned = cloneVNode(
        type,
        props,
        true
        /* mergeRef: true */
      );
      if (children) {
        normalizeChildren(cloned, children);
      }
      if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
        if (cloned.shapeFlag & 6) {
          currentBlock[currentBlock.indexOf(type)] = cloned;
        } else {
          currentBlock.push(cloned);
        }
      }
      cloned.patchFlag = -2;
      return cloned;
    }
    if (isClassComponent(type)) {
      type = type.__vccOpts;
    }
    if (props) {
      props = guardReactiveProps(props);
      let { class: klass, style } = props;
      if (klass && !isString$1(klass)) {
        props.class = normalizeClass(klass);
      }
      if (isObject$1(style)) {
        if (isProxy(style) && !isArray$1(style)) {
          style = extend({}, style);
        }
        props.style = normalizeStyle(style);
      }
    }
    const shapeFlag = isString$1(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject$1(type) ? 4 : isFunction$1(type) ? 2 : 0;
    return createBaseVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      shapeFlag,
      isBlockNode,
      true
    );
  }
  function guardReactiveProps(props) {
    if (!props) return null;
    return isProxy(props) || isInternalObject(props) ? extend({}, props) : props;
  }
  function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
    const { props, ref: ref3, patchFlag, children, transition } = vnode;
    const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
    const cloned = {
      __v_isVNode: true,
      __v_skip: true,
      type: vnode.type,
      props: mergedProps,
      key: mergedProps && normalizeKey(mergedProps),
      ref: extraProps && extraProps.ref ? (
        // #2078 in the case of <component :is="vnode" ref="extra"/>
        // if the vnode itself already has a ref, cloneVNode will need to merge
        // the refs so the single vnode can be set on multiple refs
        mergeRef && ref3 ? isArray$1(ref3) ? ref3.concat(normalizeRef(extraProps)) : [ref3, normalizeRef(extraProps)] : normalizeRef(extraProps)
      ) : ref3,
      scopeId: vnode.scopeId,
      slotScopeIds: vnode.slotScopeIds,
      children,
      target: vnode.target,
      targetStart: vnode.targetStart,
      targetAnchor: vnode.targetAnchor,
      staticCount: vnode.staticCount,
      shapeFlag: vnode.shapeFlag,
      // if the vnode is cloned with extra props, we can no longer assume its
      // existing patch flag to be reliable and need to add the FULL_PROPS flag.
      // note: preserve flag for fragments since they use the flag for children
      // fast paths only.
      patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
      dynamicProps: vnode.dynamicProps,
      dynamicChildren: vnode.dynamicChildren,
      appContext: vnode.appContext,
      dirs: vnode.dirs,
      transition,
      // These should technically only be non-null on mounted VNodes. However,
      // they *should* be copied for kept-alive vnodes. So we just always copy
      // them since them being non-null during a mount doesn't affect the logic as
      // they will simply be overwritten.
      component: vnode.component,
      suspense: vnode.suspense,
      ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
      ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
      el: vnode.el,
      anchor: vnode.anchor,
      ctx: vnode.ctx,
      ce: vnode.ce
    };
    if (transition && cloneTransition) {
      setTransitionHooks(
        cloned,
        transition.clone(cloned)
      );
    }
    return cloned;
  }
  function createTextVNode(text = " ", flag = 0) {
    return createVNode(Text, null, text, flag);
  }
  function createCommentVNode(text = "", asBlock = false) {
    return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
  }
  function normalizeVNode(child) {
    if (child == null || typeof child === "boolean") {
      return createVNode(Comment);
    } else if (isArray$1(child)) {
      return createVNode(
        Fragment,
        null,
        // #3666, avoid reference pollution when reusing vnode
        child.slice()
      );
    } else if (isVNode$1(child)) {
      return cloneIfMounted(child);
    } else {
      return createVNode(Text, null, String(child));
    }
  }
  function cloneIfMounted(child) {
    return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
  }
  function normalizeChildren(vnode, children) {
    let type = 0;
    const { shapeFlag } = vnode;
    if (children == null) {
      children = null;
    } else if (isArray$1(children)) {
      type = 16;
    } else if (typeof children === "object") {
      if (shapeFlag & (1 | 64)) {
        const slot = children.default;
        if (slot) {
          slot._c && (slot._d = false);
          normalizeChildren(vnode, slot());
          slot._c && (slot._d = true);
        }
        return;
      } else {
        type = 32;
        const slotFlag = children._;
        if (!slotFlag && !isInternalObject(children)) {
          children._ctx = currentRenderingInstance;
        } else if (slotFlag === 3 && currentRenderingInstance) {
          if (currentRenderingInstance.slots._ === 1) {
            children._ = 1;
          } else {
            children._ = 2;
            vnode.patchFlag |= 1024;
          }
        }
      }
    } else if (isFunction$1(children)) {
      children = { default: children, _ctx: currentRenderingInstance };
      type = 32;
    } else {
      children = String(children);
      if (shapeFlag & 64) {
        type = 16;
        children = [createTextVNode(children)];
      } else {
        type = 8;
      }
    }
    vnode.children = children;
    vnode.shapeFlag |= type;
  }
  function mergeProps(...args) {
    const ret = {};
    for (let i = 0; i < args.length; i++) {
      const toMerge = args[i];
      for (const key in toMerge) {
        if (key === "class") {
          if (ret.class !== toMerge.class) {
            ret.class = normalizeClass([ret.class, toMerge.class]);
          }
        } else if (key === "style") {
          ret.style = normalizeStyle([ret.style, toMerge.style]);
        } else if (isOn(key)) {
          const existing = ret[key];
          const incoming = toMerge[key];
          if (incoming && existing !== incoming && !(isArray$1(existing) && existing.includes(incoming))) {
            ret[key] = existing ? [].concat(existing, incoming) : incoming;
          }
        } else if (key !== "") {
          ret[key] = toMerge[key];
        }
      }
    }
    return ret;
  }
  function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
    callWithAsyncErrorHandling(hook, instance, 7, [
      vnode,
      prevVNode
    ]);
  }
  const emptyAppContext = createAppContext();
  let uid = 0;
  function createComponentInstance(vnode, parent, suspense) {
    const type = vnode.type;
    const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
    const instance = {
      uid: uid++,
      vnode,
      type,
      parent,
      appContext,
      root: null,
      // to be immediately set
      next: null,
      subTree: null,
      // will be set synchronously right after creation
      effect: null,
      update: null,
      // will be set synchronously right after creation
      job: null,
      scope: new EffectScope(
        true
        /* detached */
      ),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: parent ? parent.provides : Object.create(appContext.provides),
      ids: parent ? parent.ids : ["", 0, 0],
      accessCache: null,
      renderCache: [],
      // local resolved assets
      components: null,
      directives: null,
      // resolved props and emits options
      propsOptions: normalizePropsOptions(type, appContext),
      emitsOptions: normalizeEmitsOptions(type, appContext),
      // emit
      emit: null,
      // to be set immediately
      emitted: null,
      // props default value
      propsDefaults: EMPTY_OBJ,
      // inheritAttrs
      inheritAttrs: type.inheritAttrs,
      // state
      ctx: EMPTY_OBJ,
      data: EMPTY_OBJ,
      props: EMPTY_OBJ,
      attrs: EMPTY_OBJ,
      slots: EMPTY_OBJ,
      refs: EMPTY_OBJ,
      setupState: EMPTY_OBJ,
      setupContext: null,
      // suspense related
      suspense,
      suspenseId: suspense ? suspense.pendingId : 0,
      asyncDep: null,
      asyncResolved: false,
      // lifecycle hooks
      // not using enums here because it results in computed properties
      isMounted: false,
      isUnmounted: false,
      isDeactivated: false,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null
    };
    {
      instance.ctx = { _: instance };
    }
    instance.root = parent ? parent.root : instance;
    instance.emit = emit.bind(null, instance);
    if (vnode.ce) {
      vnode.ce(instance);
    }
    return instance;
  }
  let currentInstance = null;
  const getCurrentInstance$1 = () => currentInstance || currentRenderingInstance;
  let internalSetCurrentInstance;
  let setInSSRSetupState;
  {
    const g = getGlobalThis$1();
    const registerGlobalSetter = (key, setter) => {
      let setters;
      if (!(setters = g[key])) setters = g[key] = [];
      setters.push(setter);
      return (v) => {
        if (setters.length > 1) setters.forEach((set2) => set2(v));
        else setters[0](v);
      };
    };
    internalSetCurrentInstance = registerGlobalSetter(
      `__VUE_INSTANCE_SETTERS__`,
      (v) => currentInstance = v
    );
    setInSSRSetupState = registerGlobalSetter(
      `__VUE_SSR_SETTERS__`,
      (v) => isInSSRComponentSetup = v
    );
  }
  const setCurrentInstance = (instance) => {
    const prev = currentInstance;
    internalSetCurrentInstance(instance);
    instance.scope.on();
    return () => {
      instance.scope.off();
      internalSetCurrentInstance(prev);
    };
  };
  const unsetCurrentInstance = () => {
    currentInstance && currentInstance.scope.off();
    internalSetCurrentInstance(null);
  };
  function isStatefulComponent(instance) {
    return instance.vnode.shapeFlag & 4;
  }
  let isInSSRComponentSetup = false;
  function setupComponent(instance, isSSR = false, optimized = false) {
    isSSR && setInSSRSetupState(isSSR);
    const { props, children } = instance.vnode;
    const isStateful = isStatefulComponent(instance);
    initProps(instance, props, isStateful, isSSR);
    initSlots(instance, children, optimized);
    const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
    isSSR && setInSSRSetupState(false);
    return setupResult;
  }
  function setupStatefulComponent(instance, isSSR) {
    const Component = instance.type;
    instance.accessCache = /* @__PURE__ */ Object.create(null);
    instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
    const { setup } = Component;
    if (setup) {
      pauseTracking();
      const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
      const reset = setCurrentInstance(instance);
      const setupResult = callWithErrorHandling(
        setup,
        instance,
        0,
        [
          instance.props,
          setupContext
        ]
      );
      const isAsyncSetup = isPromise$1(setupResult);
      resetTracking();
      reset();
      if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) {
        markAsyncBoundary(instance);
      }
      if (isAsyncSetup) {
        setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
        if (isSSR) {
          return setupResult.then((resolvedResult) => {
            handleSetupResult(instance, resolvedResult);
          }).catch((e) => {
            handleError(e, instance, 0);
          });
        } else {
          instance.asyncDep = setupResult;
        }
      } else {
        handleSetupResult(instance, setupResult);
      }
    } else {
      finishComponentSetup(instance);
    }
  }
  function handleSetupResult(instance, setupResult, isSSR) {
    if (isFunction$1(setupResult)) {
      if (instance.type.__ssrInlineRender) {
        instance.ssrRender = setupResult;
      } else {
        instance.render = setupResult;
      }
    } else if (isObject$1(setupResult)) {
      instance.setupState = proxyRefs(setupResult);
    } else ;
    finishComponentSetup(instance);
  }
  function finishComponentSetup(instance, isSSR, skipOptions) {
    const Component = instance.type;
    if (!instance.render) {
      instance.render = Component.render || NOOP;
    }
    {
      const reset = setCurrentInstance(instance);
      pauseTracking();
      try {
        applyOptions(instance);
      } finally {
        resetTracking();
        reset();
      }
    }
  }
  const attrsProxyHandlers = {
    get(target, key) {
      track(target, "get", "");
      return target[key];
    }
  };
  function createSetupContext(instance) {
    const expose = (exposed) => {
      instance.exposed = exposed || {};
    };
    {
      return {
        attrs: new Proxy(instance.attrs, attrsProxyHandlers),
        slots: instance.slots,
        emit: instance.emit,
        expose
      };
    }
  }
  function getComponentPublicInstance(instance) {
    if (instance.exposed) {
      return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
        get(target, key) {
          if (key in target) {
            return target[key];
          } else if (key in publicPropertiesMap) {
            return publicPropertiesMap[key](instance);
          }
        },
        has(target, key) {
          return key in target || key in publicPropertiesMap;
        }
      }));
    } else {
      return instance.proxy;
    }
  }
  const classifyRE = /(?:^|[-_])(\w)/g;
  const classify = (str) => str.replace(classifyRE, (c) => c.toUpperCase()).replace(/[-_]/g, "");
  function getComponentName(Component, includeInferred = true) {
    return isFunction$1(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
  }
  function formatComponentName(instance, Component, isRoot = false) {
    let name = getComponentName(Component);
    if (!name && Component.__file) {
      const match = Component.__file.match(/([^/\\]+)\.\w+$/);
      if (match) {
        name = match[1];
      }
    }
    if (!name && instance && instance.parent) {
      const inferFromRegistry = (registry) => {
        for (const key in registry) {
          if (registry[key] === Component) {
            return key;
          }
        }
      };
      name = inferFromRegistry(
        instance.components || instance.parent.type.components
      ) || inferFromRegistry(instance.appContext.components);
    }
    return name ? classify(name) : isRoot ? `App` : `Anonymous`;
  }
  function isClassComponent(value) {
    return isFunction$1(value) && "__vccOpts" in value;
  }
  const computed = (getterOrOptions, debugOptions) => {
    const c = computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
    return c;
  };
  function h(type, propsOrChildren, children) {
    const l = arguments.length;
    if (l === 2) {
      if (isObject$1(propsOrChildren) && !isArray$1(propsOrChildren)) {
        if (isVNode$1(propsOrChildren)) {
          return createVNode(type, null, [propsOrChildren]);
        }
        return createVNode(type, propsOrChildren);
      } else {
        return createVNode(type, null, propsOrChildren);
      }
    } else {
      if (l > 3) {
        children = Array.prototype.slice.call(arguments, 2);
      } else if (l === 3 && isVNode$1(children)) {
        children = [children];
      }
      return createVNode(type, propsOrChildren, children);
    }
  }
  const version = "3.5.13";
  /**
  * @vue/runtime-dom v3.5.13
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **/
  let policy = void 0;
  const tt = typeof window !== "undefined" && window.trustedTypes;
  if (tt) {
    try {
      policy = /* @__PURE__ */ tt.createPolicy("vue", {
        createHTML: (val) => val
      });
    } catch (e) {
    }
  }
  const unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
  const svgNS = "http://www.w3.org/2000/svg";
  const mathmlNS = "http://www.w3.org/1998/Math/MathML";
  const doc = typeof document !== "undefined" ? document : null;
  const templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
  const nodeOps = {
    insert: (child, parent, anchor) => {
      parent.insertBefore(child, anchor || null);
    },
    remove: (child) => {
      const parent = child.parentNode;
      if (parent) {
        parent.removeChild(child);
      }
    },
    createElement: (tag, namespace, is, props) => {
      const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
      if (tag === "select" && props && props.multiple != null) {
        el.setAttribute("multiple", props.multiple);
      }
      return el;
    },
    createText: (text) => doc.createTextNode(text),
    createComment: (text) => doc.createComment(text),
    setText: (node, text) => {
      node.nodeValue = text;
    },
    setElementText: (el, text) => {
      el.textContent = text;
    },
    parentNode: (node) => node.parentNode,
    nextSibling: (node) => node.nextSibling,
    querySelector: (selector) => doc.querySelector(selector),
    setScopeId(el, id2) {
      el.setAttribute(id2, "");
    },
    // __UNSAFE__
    // Reason: innerHTML.
    // Static content here can only come from compiled templates.
    // As long as the user only uses trusted templates, this is safe.
    insertStaticContent(content, parent, anchor, namespace, start2, end) {
      const before = anchor ? anchor.previousSibling : parent.lastChild;
      if (start2 && (start2 === end || start2.nextSibling)) {
        while (true) {
          parent.insertBefore(start2.cloneNode(true), anchor);
          if (start2 === end || !(start2 = start2.nextSibling)) break;
        }
      } else {
        templateContainer.innerHTML = unsafeToTrustedHTML(
          namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content
        );
        const template = templateContainer.content;
        if (namespace === "svg" || namespace === "mathml") {
          const wrapper = template.firstChild;
          while (wrapper.firstChild) {
            template.appendChild(wrapper.firstChild);
          }
          template.removeChild(wrapper);
        }
        parent.insertBefore(template, anchor);
      }
      return [
        // first
        before ? before.nextSibling : parent.firstChild,
        // last
        anchor ? anchor.previousSibling : parent.lastChild
      ];
    }
  };
  const vtcKey = Symbol("_vtc");
  function patchClass(el, value, isSVG) {
    const transitionClasses = el[vtcKey];
    if (transitionClasses) {
      value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
    }
    if (value == null) {
      el.removeAttribute("class");
    } else if (isSVG) {
      el.setAttribute("class", value);
    } else {
      el.className = value;
    }
  }
  const vShowOriginalDisplay = Symbol("_vod");
  const vShowHidden = Symbol("_vsh");
  const CSS_VAR_TEXT = Symbol("");
  const displayRE = /(^|;)\s*display\s*:/;
  function patchStyle(el, prev, next) {
    const style = el.style;
    const isCssString = isString$1(next);
    let hasControlledDisplay = false;
    if (next && !isCssString) {
      if (prev) {
        if (!isString$1(prev)) {
          for (const key in prev) {
            if (next[key] == null) {
              setStyle(style, key, "");
            }
          }
        } else {
          for (const prevStyle of prev.split(";")) {
            const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
            if (next[key] == null) {
              setStyle(style, key, "");
            }
          }
        }
      }
      for (const key in next) {
        if (key === "display") {
          hasControlledDisplay = true;
        }
        setStyle(style, key, next[key]);
      }
    } else {
      if (isCssString) {
        if (prev !== next) {
          const cssVarText = style[CSS_VAR_TEXT];
          if (cssVarText) {
            next += ";" + cssVarText;
          }
          style.cssText = next;
          hasControlledDisplay = displayRE.test(next);
        }
      } else if (prev) {
        el.removeAttribute("style");
      }
    }
    if (vShowOriginalDisplay in el) {
      el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
      if (el[vShowHidden]) {
        style.display = "none";
      }
    }
  }
  const importantRE = /\s*!important$/;
  function setStyle(style, name, val) {
    if (isArray$1(val)) {
      val.forEach((v) => setStyle(style, name, v));
    } else {
      if (val == null) val = "";
      if (name.startsWith("--")) {
        style.setProperty(name, val);
      } else {
        const prefixed = autoPrefix(style, name);
        if (importantRE.test(val)) {
          style.setProperty(
            hyphenate(prefixed),
            val.replace(importantRE, ""),
            "important"
          );
        } else {
          style[prefixed] = val;
        }
      }
    }
  }
  const prefixes = ["Webkit", "Moz", "ms"];
  const prefixCache = {};
  function autoPrefix(style, rawName) {
    const cached = prefixCache[rawName];
    if (cached) {
      return cached;
    }
    let name = camelize(rawName);
    if (name !== "filter" && name in style) {
      return prefixCache[rawName] = name;
    }
    name = capitalize$1(name);
    for (let i = 0; i < prefixes.length; i++) {
      const prefixed = prefixes[i] + name;
      if (prefixed in style) {
        return prefixCache[rawName] = prefixed;
      }
    }
    return rawName;
  }
  const xlinkNS = "http://www.w3.org/1999/xlink";
  function patchAttr(el, key, value, isSVG, instance, isBoolean2 = isSpecialBooleanAttr(key)) {
    if (isSVG && key.startsWith("xlink:")) {
      if (value == null) {
        el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
      } else {
        el.setAttributeNS(xlinkNS, key, value);
      }
    } else {
      if (value == null || isBoolean2 && !includeBooleanAttr(value)) {
        el.removeAttribute(key);
      } else {
        el.setAttribute(
          key,
          isBoolean2 ? "" : isSymbol(value) ? String(value) : value
        );
      }
    }
  }
  function patchDOMProp(el, key, value, parentComponent, attrName) {
    if (key === "innerHTML" || key === "textContent") {
      if (value != null) {
        el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
      }
      return;
    }
    const tag = el.tagName;
    if (key === "value" && tag !== "PROGRESS" && // custom elements may use _value internally
    !tag.includes("-")) {
      const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
      const newValue = value == null ? (
        // #11647: value should be set as empty string for null and undefined,
        // but <input type="checkbox"> should be set as 'on'.
        el.type === "checkbox" ? "on" : ""
      ) : String(value);
      if (oldValue !== newValue || !("_value" in el)) {
        el.value = newValue;
      }
      if (value == null) {
        el.removeAttribute(key);
      }
      el._value = value;
      return;
    }
    let needRemove = false;
    if (value === "" || value == null) {
      const type = typeof el[key];
      if (type === "boolean") {
        value = includeBooleanAttr(value);
      } else if (value == null && type === "string") {
        value = "";
        needRemove = true;
      } else if (type === "number") {
        value = 0;
        needRemove = true;
      }
    }
    try {
      el[key] = value;
    } catch (e) {
    }
    needRemove && el.removeAttribute(attrName || key);
  }
  function addEventListener(el, event, handler, options) {
    el.addEventListener(event, handler, options);
  }
  function removeEventListener(el, event, handler, options) {
    el.removeEventListener(event, handler, options);
  }
  const veiKey = Symbol("_vei");
  function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
    const invokers = el[veiKey] || (el[veiKey] = {});
    const existingInvoker = invokers[rawName];
    if (nextValue && existingInvoker) {
      existingInvoker.value = nextValue;
    } else {
      const [name, options] = parseName(rawName);
      if (nextValue) {
        const invoker = invokers[rawName] = createInvoker(
          nextValue,
          instance
        );
        addEventListener(el, name, invoker, options);
      } else if (existingInvoker) {
        removeEventListener(el, name, existingInvoker, options);
        invokers[rawName] = void 0;
      }
    }
  }
  const optionsModifierRE = /(?:Once|Passive|Capture)$/;
  function parseName(name) {
    let options;
    if (optionsModifierRE.test(name)) {
      options = {};
      let m;
      while (m = name.match(optionsModifierRE)) {
        name = name.slice(0, name.length - m[0].length);
        options[m[0].toLowerCase()] = true;
      }
    }
    const event = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
    return [event, options];
  }
  let cachedNow = 0;
  const p = /* @__PURE__ */ Promise.resolve();
  const getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
  function createInvoker(initialValue, instance) {
    const invoker = (e) => {
      if (!e._vts) {
        e._vts = Date.now();
      } else if (e._vts <= invoker.attached) {
        return;
      }
      callWithAsyncErrorHandling(
        patchStopImmediatePropagation(e, invoker.value),
        instance,
        5,
        [e]
      );
    };
    invoker.value = initialValue;
    invoker.attached = getNow();
    return invoker;
  }
  function patchStopImmediatePropagation(e, value) {
    if (isArray$1(value)) {
      const originalStop = e.stopImmediatePropagation;
      e.stopImmediatePropagation = () => {
        originalStop.call(e);
        e._stopped = true;
      };
      return value.map(
        (fn) => (e2) => !e2._stopped && fn && fn(e2)
      );
    } else {
      return value;
    }
  }
  const isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // lowercase letter
  key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
  const patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
    const isSVG = namespace === "svg";
    if (key === "class") {
      patchClass(el, nextValue, isSVG);
    } else if (key === "style") {
      patchStyle(el, prevValue, nextValue);
    } else if (isOn(key)) {
      if (!isModelListener(key)) {
        patchEvent(el, key, prevValue, nextValue, parentComponent);
      }
    } else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
      patchDOMProp(el, key, nextValue);
      if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) {
        patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
      }
    } else if (
      // #11081 force set props for possible async custom element
      el._isVueCE && (/[A-Z]/.test(key) || !isString$1(nextValue))
    ) {
      patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
    } else {
      if (key === "true-value") {
        el._trueValue = nextValue;
      } else if (key === "false-value") {
        el._falseValue = nextValue;
      }
      patchAttr(el, key, nextValue, isSVG);
    }
  };
  function shouldSetAsProp(el, key, value, isSVG) {
    if (isSVG) {
      if (key === "innerHTML" || key === "textContent") {
        return true;
      }
      if (key in el && isNativeOn(key) && isFunction$1(value)) {
        return true;
      }
      return false;
    }
    if (key === "spellcheck" || key === "draggable" || key === "translate") {
      return false;
    }
    if (key === "form") {
      return false;
    }
    if (key === "list" && el.tagName === "INPUT") {
      return false;
    }
    if (key === "type" && el.tagName === "TEXTAREA") {
      return false;
    }
    if (key === "width" || key === "height") {
      const tag = el.tagName;
      if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") {
        return false;
      }
    }
    if (isNativeOn(key) && isString$1(value)) {
      return false;
    }
    return key in el;
  }
  const getModelAssigner = (vnode) => {
    const fn = vnode.props["onUpdate:modelValue"] || false;
    return isArray$1(fn) ? (value) => invokeArrayFns(fn, value) : fn;
  };
  function onCompositionStart(e) {
    e.target.composing = true;
  }
  function onCompositionEnd(e) {
    const target = e.target;
    if (target.composing) {
      target.composing = false;
      target.dispatchEvent(new Event("input"));
    }
  }
  const assignKey = Symbol("_assign");
  const vModelText = {
    created(el, { modifiers: { lazy, trim, number: number2 } }, vnode) {
      el[assignKey] = getModelAssigner(vnode);
      const castToNumber = number2 || vnode.props && vnode.props.type === "number";
      addEventListener(el, lazy ? "change" : "input", (e) => {
        if (e.target.composing) return;
        let domValue = el.value;
        if (trim) {
          domValue = domValue.trim();
        }
        if (castToNumber) {
          domValue = looseToNumber(domValue);
        }
        el[assignKey](domValue);
      });
      if (trim) {
        addEventListener(el, "change", () => {
          el.value = el.value.trim();
        });
      }
      if (!lazy) {
        addEventListener(el, "compositionstart", onCompositionStart);
        addEventListener(el, "compositionend", onCompositionEnd);
        addEventListener(el, "change", onCompositionEnd);
      }
    },
    // set value on mounted so it's after min/max for type="range"
    mounted(el, { value }) {
      el.value = value == null ? "" : value;
    },
    beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number: number2 } }, vnode) {
      el[assignKey] = getModelAssigner(vnode);
      if (el.composing) return;
      const elValue = (number2 || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
      const newValue = value == null ? "" : value;
      if (elValue === newValue) {
        return;
      }
      if (document.activeElement === el && el.type !== "range") {
        if (lazy && value === oldValue) {
          return;
        }
        if (trim && el.value.trim() === newValue) {
          return;
        }
      }
      el.value = newValue;
    }
  };
  const vModelRadio = {
    created(el, { value }, vnode) {
      el.checked = looseEqual(value, vnode.props.value);
      el[assignKey] = getModelAssigner(vnode);
      addEventListener(el, "change", () => {
        el[assignKey](getValue(el));
      });
    },
    beforeUpdate(el, { value, oldValue }, vnode) {
      el[assignKey] = getModelAssigner(vnode);
      if (value !== oldValue) {
        el.checked = looseEqual(value, vnode.props.value);
      }
    }
  };
  function getValue(el) {
    return "_value" in el ? el._value : el.value;
  }
  const systemModifiers = ["ctrl", "shift", "alt", "meta"];
  const modifierGuards = {
    stop: (e) => e.stopPropagation(),
    prevent: (e) => e.preventDefault(),
    self: (e) => e.target !== e.currentTarget,
    ctrl: (e) => !e.ctrlKey,
    shift: (e) => !e.shiftKey,
    alt: (e) => !e.altKey,
    meta: (e) => !e.metaKey,
    left: (e) => "button" in e && e.button !== 0,
    middle: (e) => "button" in e && e.button !== 1,
    right: (e) => "button" in e && e.button !== 2,
    exact: (e, modifiers) => systemModifiers.some((m) => e[`${m}Key`] && !modifiers.includes(m))
  };
  const withModifiers = (fn, modifiers) => {
    const cache2 = fn._withMods || (fn._withMods = {});
    const cacheKey = modifiers.join(".");
    return cache2[cacheKey] || (cache2[cacheKey] = (event, ...args) => {
      for (let i = 0; i < modifiers.length; i++) {
        const guard = modifierGuards[modifiers[i]];
        if (guard && guard(event, modifiers)) return;
      }
      return fn(event, ...args);
    });
  };
  const rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
  let renderer;
  function ensureRenderer() {
    return renderer || (renderer = createRenderer(rendererOptions));
  }
  const createApp = (...args) => {
    const app = ensureRenderer().createApp(...args);
    const { mount } = app;
    app.mount = (containerOrSelector) => {
      const container = normalizeContainer(containerOrSelector);
      if (!container) return;
      const component = app._component;
      if (!isFunction$1(component) && !component.render && !component.template) {
        component.template = container.innerHTML;
      }
      if (container.nodeType === 1) {
        container.textContent = "";
      }
      const proxy = mount(container, false, resolveRootNamespace(container));
      if (container instanceof Element) {
        container.removeAttribute("v-cloak");
        container.setAttribute("data-v-app", "");
      }
      return proxy;
    };
    return app;
  };
  function resolveRootNamespace(container) {
    if (container instanceof SVGElement) {
      return "svg";
    }
    if (typeof MathMLElement === "function" && container instanceof MathMLElement) {
      return "mathml";
    }
  }
  function normalizeContainer(container) {
    if (isString$1(container)) {
      const res = document.querySelector(container);
      return res;
    }
    return container;
  }
  /*!
   * pinia v2.3.1
   * (c) 2025 Eduardo San Martin Morote
   * @license MIT
   */
  let activePinia;
  const setActivePinia = (pinia) => activePinia = pinia;
  const piniaSymbol = (
    /* istanbul ignore next */
    Symbol()
  );
  function isPlainObject$1(o) {
    return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
  }
  var MutationType;
  (function(MutationType2) {
    MutationType2["direct"] = "direct";
    MutationType2["patchObject"] = "patch object";
    MutationType2["patchFunction"] = "patch function";
  })(MutationType || (MutationType = {}));
  function createPinia() {
    const scope = effectScope(true);
    const state = scope.run(() => ref({}));
    let _p = [];
    let toBeInstalled = [];
    const pinia = markRaw({
      install(app) {
        setActivePinia(pinia);
        {
          pinia._a = app;
          app.provide(piniaSymbol, pinia);
          app.config.globalProperties.$pinia = pinia;
          toBeInstalled.forEach((plugin) => _p.push(plugin));
          toBeInstalled = [];
        }
      },
      use(plugin) {
        if (!this._a && true) {
          toBeInstalled.push(plugin);
        } else {
          _p.push(plugin);
        }
        return this;
      },
      _p,
      // it's actually undefined here
      // @ts-expect-error
      _a: null,
      _e: scope,
      _s: /* @__PURE__ */ new Map(),
      state
    });
    return pinia;
  }
  const noop = () => {
  };
  function addSubscription(subscriptions, callback, detached, onCleanup = noop) {
    subscriptions.push(callback);
    const removeSubscription = () => {
      const idx = subscriptions.indexOf(callback);
      if (idx > -1) {
        subscriptions.splice(idx, 1);
        onCleanup();
      }
    };
    if (!detached && getCurrentScope()) {
      onScopeDispose(removeSubscription);
    }
    return removeSubscription;
  }
  function triggerSubscriptions(subscriptions, ...args) {
    subscriptions.slice().forEach((callback) => {
      callback(...args);
    });
  }
  const fallbackRunWithContext = (fn) => fn();
  const ACTION_MARKER = Symbol();
  const ACTION_NAME = Symbol();
  function mergeReactiveObjects(target, patchToApply) {
    if (target instanceof Map && patchToApply instanceof Map) {
      patchToApply.forEach((value, key) => target.set(key, value));
    } else if (target instanceof Set && patchToApply instanceof Set) {
      patchToApply.forEach(target.add, target);
    }
    for (const key in patchToApply) {
      if (!patchToApply.hasOwnProperty(key))
        continue;
      const subPatch = patchToApply[key];
      const targetValue = target[key];
      if (isPlainObject$1(targetValue) && isPlainObject$1(subPatch) && target.hasOwnProperty(key) && !isRef(subPatch) && !isReactive(subPatch)) {
        target[key] = mergeReactiveObjects(targetValue, subPatch);
      } else {
        target[key] = subPatch;
      }
    }
    return target;
  }
  const skipHydrateSymbol = (
    /* istanbul ignore next */
    Symbol()
  );
  function shouldHydrate(obj) {
    return !isPlainObject$1(obj) || !obj.hasOwnProperty(skipHydrateSymbol);
  }
  const { assign: assign$1 } = Object;
  function isComputed(o) {
    return !!(isRef(o) && o.effect);
  }
  function createOptionsStore(id2, options, pinia, hot) {
    const { state, actions, getters } = options;
    const initialState = pinia.state.value[id2];
    let store;
    function setup() {
      if (!initialState && true) {
        {
          pinia.state.value[id2] = state ? state() : {};
        }
      }
      const localState = toRefs(pinia.state.value[id2]);
      return assign$1(localState, actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
        computedGetters[name] = markRaw(computed(() => {
          setActivePinia(pinia);
          const store2 = pinia._s.get(id2);
          return getters[name].call(store2, store2);
        }));
        return computedGetters;
      }, {}));
    }
    store = createSetupStore(id2, setup, options, pinia, hot, true);
    return store;
  }
  function createSetupStore($id, setup, options = {}, pinia, hot, isOptionsStore) {
    let scope;
    const optionsForPlugin = assign$1({ actions: {} }, options);
    const $subscribeOptions = { deep: true };
    let isListening;
    let isSyncListening;
    let subscriptions = [];
    let actionSubscriptions = [];
    let debuggerEvents;
    const initialState = pinia.state.value[$id];
    if (!isOptionsStore && !initialState && true) {
      {
        pinia.state.value[$id] = {};
      }
    }
    ref({});
    let activeListener;
    function $patch(partialStateOrMutator) {
      let subscriptionMutation;
      isListening = isSyncListening = false;
      if (typeof partialStateOrMutator === "function") {
        partialStateOrMutator(pinia.state.value[$id]);
        subscriptionMutation = {
          type: MutationType.patchFunction,
          storeId: $id,
          events: debuggerEvents
        };
      } else {
        mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
        subscriptionMutation = {
          type: MutationType.patchObject,
          payload: partialStateOrMutator,
          storeId: $id,
          events: debuggerEvents
        };
      }
      const myListenerId = activeListener = Symbol();
      nextTick().then(() => {
        if (activeListener === myListenerId) {
          isListening = true;
        }
      });
      isSyncListening = true;
      triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
    }
    const $reset = isOptionsStore ? function $reset2() {
      const { state } = options;
      const newState = state ? state() : {};
      this.$patch(($state) => {
        assign$1($state, newState);
      });
    } : (
      /* istanbul ignore next */
      noop
    );
    function $dispose() {
      scope.stop();
      subscriptions = [];
      actionSubscriptions = [];
      pinia._s.delete($id);
    }
    const action = (fn, name = "") => {
      if (ACTION_MARKER in fn) {
        fn[ACTION_NAME] = name;
        return fn;
      }
      const wrappedAction = function() {
        setActivePinia(pinia);
        const args = Array.from(arguments);
        const afterCallbackList = [];
        const onErrorCallbackList = [];
        function after(callback) {
          afterCallbackList.push(callback);
        }
        function onError(callback) {
          onErrorCallbackList.push(callback);
        }
        triggerSubscriptions(actionSubscriptions, {
          args,
          name: wrappedAction[ACTION_NAME],
          store,
          after,
          onError
        });
        let ret;
        try {
          ret = fn.apply(this && this.$id === $id ? this : store, args);
        } catch (error) {
          triggerSubscriptions(onErrorCallbackList, error);
          throw error;
        }
        if (ret instanceof Promise) {
          return ret.then((value) => {
            triggerSubscriptions(afterCallbackList, value);
            return value;
          }).catch((error) => {
            triggerSubscriptions(onErrorCallbackList, error);
            return Promise.reject(error);
          });
        }
        triggerSubscriptions(afterCallbackList, ret);
        return ret;
      };
      wrappedAction[ACTION_MARKER] = true;
      wrappedAction[ACTION_NAME] = name;
      return wrappedAction;
    };
    const partialStore = {
      _p: pinia,
      // _s: scope,
      $id,
      $onAction: addSubscription.bind(null, actionSubscriptions),
      $patch,
      $reset,
      $subscribe(callback, options2 = {}) {
        const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () => stopWatcher());
        const stopWatcher = scope.run(() => watch(() => pinia.state.value[$id], (state) => {
          if (options2.flush === "sync" ? isSyncListening : isListening) {
            callback({
              storeId: $id,
              type: MutationType.direct,
              events: debuggerEvents
            }, state);
          }
        }, assign$1({}, $subscribeOptions, options2)));
        return removeSubscription;
      },
      $dispose
    };
    const store = reactive(partialStore);
    pinia._s.set($id, store);
    const runWithContext = pinia._a && pinia._a.runWithContext || fallbackRunWithContext;
    const setupStore = runWithContext(() => pinia._e.run(() => (scope = effectScope()).run(() => setup({ action }))));
    for (const key in setupStore) {
      const prop = setupStore[key];
      if (isRef(prop) && !isComputed(prop) || isReactive(prop)) {
        if (!isOptionsStore) {
          if (initialState && shouldHydrate(prop)) {
            if (isRef(prop)) {
              prop.value = initialState[key];
            } else {
              mergeReactiveObjects(prop, initialState[key]);
            }
          }
          {
            pinia.state.value[$id][key] = prop;
          }
        }
      } else if (typeof prop === "function") {
        const actionValue = action(prop, key);
        {
          setupStore[key] = actionValue;
        }
        optionsForPlugin.actions[key] = prop;
      } else ;
    }
    {
      assign$1(store, setupStore);
      assign$1(toRaw(store), setupStore);
    }
    Object.defineProperty(store, "$state", {
      get: () => pinia.state.value[$id],
      set: (state) => {
        $patch(($state) => {
          assign$1($state, state);
        });
      }
    });
    pinia._p.forEach((extender) => {
      {
        assign$1(store, scope.run(() => extender({
          store,
          app: pinia._a,
          pinia,
          options: optionsForPlugin
        })));
      }
    });
    if (initialState && isOptionsStore && options.hydrate) {
      options.hydrate(store.$state, initialState);
    }
    isListening = true;
    isSyncListening = true;
    return store;
  }
  /*! #__NO_SIDE_EFFECTS__ */
  // @__NO_SIDE_EFFECTS__
  function defineStore(idOrOptions, setup, setupOptions) {
    let id2;
    let options;
    const isSetupStore = typeof setup === "function";
    if (typeof idOrOptions === "string") {
      id2 = idOrOptions;
      options = isSetupStore ? setupOptions : setup;
    } else {
      options = idOrOptions;
      id2 = idOrOptions.id;
    }
    function useStore(pinia, hot) {
      const hasContext = hasInjectionContext();
      pinia = // in test mode, ignore the argument provided as we can always retrieve a
      // pinia instance with getActivePinia()
      pinia || (hasContext ? inject(piniaSymbol, null) : null);
      if (pinia)
        setActivePinia(pinia);
      pinia = activePinia;
      if (!pinia._s.has(id2)) {
        if (isSetupStore) {
          createSetupStore(id2, setup, options, pinia);
        } else {
          createOptionsStore(id2, options, pinia);
        }
      }
      const store = pinia._s.get(id2);
      return store;
    }
    useStore.$id = id2;
    return useStore;
  }
  const suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
  const suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
  const JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
  function jsonParseTransform(key, value) {
    if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
      warnKeyDropped(key);
      return;
    }
    return value;
  }
  function warnKeyDropped(key) {
    console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
  }
  function destr(value, options = {}) {
    if (typeof value !== "string") {
      return value;
    }
    if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) {
      return value.slice(1, -1);
    }
    const _value = value.trim();
    if (_value.length <= 9) {
      switch (_value.toLowerCase()) {
        case "true": {
          return true;
        }
        case "false": {
          return false;
        }
        case "undefined": {
          return void 0;
        }
        case "null": {
          return null;
        }
        case "nan": {
          return Number.NaN;
        }
        case "infinity": {
          return Number.POSITIVE_INFINITY;
        }
        case "-infinity": {
          return Number.NEGATIVE_INFINITY;
        }
      }
    }
    if (!JsonSigRx.test(value)) {
      if (options.strict) {
        throw new SyntaxError("[destr] Invalid JSON");
      }
      return value;
    }
    try {
      if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
        if (options.strict) {
          throw new Error("[destr] Possible prototype pollution");
        }
        return JSON.parse(value, jsonParseTransform);
      }
      return JSON.parse(value);
    } catch (error) {
      if (options.strict) {
        throw error;
      }
      return value;
    }
  }
  function get(obj, path) {
    if (obj == null)
      return void 0;
    let value = obj;
    for (let i = 0; i < path.length; i++) {
      if (value == null || value[path[i]] == null)
        return void 0;
      value = value[path[i]];
    }
    return value;
  }
  function set(obj, value, path) {
    if (path.length === 0)
      return value;
    const idx = path[0];
    if (path.length > 1) {
      value = set(
        typeof obj !== "object" || obj === null || !Object.prototype.hasOwnProperty.call(obj, idx) ? Number.isInteger(Number(path[1])) ? [] : {} : obj[idx],
        value,
        Array.prototype.slice.call(path, 1)
      );
    }
    if (Number.isInteger(Number(idx)) && Array.isArray(obj))
      return obj.slice()[idx];
    return Object.assign({}, obj, { [idx]: value });
  }
  function unset(obj, path) {
    if (obj == null || path.length === 0)
      return obj;
    if (path.length === 1) {
      if (obj == null)
        return obj;
      if (Number.isInteger(path[0]) && Array.isArray(obj))
        return Array.prototype.slice.call(obj, 0).splice(path[0], 1);
      const result = {};
      for (const p2 in obj)
        result[p2] = obj[p2];
      delete result[path[0]];
      return result;
    }
    if (obj[path[0]] == null) {
      if (Number.isInteger(path[0]) && Array.isArray(obj))
        return Array.prototype.concat.call([], obj);
      const result = {};
      for (const p2 in obj)
        result[p2] = obj[p2];
      return result;
    }
    return set(
      obj,
      unset(
        obj[path[0]],
        Array.prototype.slice.call(path, 1)
      ),
      [path[0]]
    );
  }
  function deepPickUnsafe(obj, paths) {
    return paths.map((p2) => p2.split(".")).map((p2) => [p2, get(obj, p2)]).filter((t) => t[1] !== void 0).reduce((acc, cur) => set(acc, cur[1], cur[0]), {});
  }
  function deepOmitUnsafe(obj, paths) {
    return paths.map((p2) => p2.split(".")).reduce((acc, cur) => unset(acc, cur), obj);
  }
  function hydrateStore(store, {
    storage,
    serializer,
    key,
    debug,
    pick,
    omit,
    beforeHydrate,
    afterHydrate
  }, context, runHooks = true) {
    try {
      if (runHooks)
        beforeHydrate == null ? void 0 : beforeHydrate(context);
      const fromStorage = storage.getItem(key);
      if (fromStorage) {
        const deserialized = serializer.deserialize(fromStorage);
        const picked = pick ? deepPickUnsafe(deserialized, pick) : deserialized;
        const omitted = omit ? deepOmitUnsafe(picked, omit) : picked;
        store.$patch(omitted);
      }
      if (runHooks)
        afterHydrate == null ? void 0 : afterHydrate(context);
    } catch (error) {
      if (debug)
        console.error("[pinia-plugin-persistedstate]", error);
    }
  }
  function persistState(state, {
    storage,
    serializer,
    key,
    debug,
    pick,
    omit
  }) {
    try {
      const picked = pick ? deepPickUnsafe(state, pick) : state;
      const omitted = omit ? deepOmitUnsafe(picked, omit) : picked;
      const toStorage = serializer.serialize(omitted);
      storage.setItem(key, toStorage);
    } catch (error) {
      if (debug)
        console.error("[pinia-plugin-persistedstate]", error);
    }
  }
  function createPersistence(context, optionsParser, auto) {
    const { pinia, store, options: { persist = auto } } = context;
    if (!persist)
      return;
    if (!(store.$id in pinia.state.value)) {
      const originalStore = pinia._s.get(store.$id.replace("__hot:", ""));
      if (originalStore)
        Promise.resolve().then(() => originalStore.$persist());
      return;
    }
    const persistenceOptions = Array.isArray(persist) ? persist : persist === true ? [{}] : [persist];
    const persistences = persistenceOptions.map(optionsParser);
    store.$hydrate = ({ runHooks = true } = {}) => {
      persistences.forEach((p2) => {
        hydrateStore(store, p2, context, runHooks);
      });
    };
    store.$persist = () => {
      persistences.forEach((p2) => {
        persistState(store.$state, p2);
      });
    };
    persistences.forEach((p2) => {
      hydrateStore(store, p2, context);
      store.$subscribe(
        (_mutation, state) => persistState(state, p2),
        { detached: true }
      );
    });
  }
  function createPersistedState(options = {}) {
    return function(context) {
      createPersistence(
        context,
        (p2) => ({
          key: (options.key ? options.key : (x) => x)(p2.key ?? context.store.$id),
          debug: p2.debug ?? options.debug ?? false,
          serializer: p2.serializer ?? options.serializer ?? {
            serialize: (data) => JSON.stringify(data),
            deserialize: (data) => destr(data)
          },
          storage: p2.storage ?? options.storage ?? window.localStorage,
          beforeHydrate: p2.beforeHydrate,
          afterHydrate: p2.afterHydrate,
          pick: p2.pick,
          omit: p2.omit
        }),
        options.auto ?? false
      );
    };
  }
  var src_default = createPersistedState();
  const ACTIONS = Object.freeze({
    ERROR: "error",
    DELETING: "deleting",
    ARCHIVING: "archiving"
  });
  const NOTIFICATION_TYPE = Object.freeze({
    SUCCESS: "success",
    ERROR: "error",
    NOTE: "note"
  });
  const BULK_STATUS = Object.freeze({
    IDLE: "idle",
    RUNNING: "running",
    COOLDOWN: "cooldown"
  });
  const STACK_FRAMES = 3;
  const reported = /* @__PURE__ */ new Set();
  const isNetworkError = (error) => {
    if ((error == null ? void 0 : error.name) === "TimeoutError" || (error == null ? void 0 : error.name) === "AbortError") {
      return true;
    }
    return (error == null ? void 0 : error.name) === "TypeError" && /^(Failed to fetch|NetworkError|Load failed)/.test(error.message ?? "");
  };
  const isErrorLike = (error) => typeof (error == null ? void 0 : error.message) === "string" && typeof (error == null ? void 0 : error.name) === "string";
  const getVersion$1 = () => {
    try {
      return chrome.runtime.getManifest().version;
    } catch {
      return null;
    }
  };
  const isExtensionSource = (filename) => {
    try {
      return typeof filename === "string" && filename.startsWith(chrome.runtime.getURL(""));
    } catch {
      return false;
    }
  };
  const describeReason = (reason) => {
    var _a;
    if (reason === null || reason === void 0) {
      return String(reason);
    }
    return ((_a = reason.constructor) == null ? void 0 : _a.name) ?? typeof reason;
  };
  const shortStack = (error) => typeof (error == null ? void 0 : error.stack) === "string" ? error.stack.split("\n").slice(1, STACK_FRAMES + 1).map((line) => line.trim()).join(" | ") : null;
  function reportError(place, error = null, context = {}) {
    if (isNetworkError(error)) {
      return;
    }
    const message = isErrorLike(error) ? error.message : error === null || error === void 0 ? "" : String(error);
    const key = `${place}|${message}|${context.reason ?? ""}`;
    if (reported.has(key)) {
      return;
    }
    reported.add(key);
    const details = isErrorLike(error) ? { name: error.name, stack: shortStack(error) } : {};
    console.debug("[dac] error", { place, message, version: getVersion$1(), ...details, ...context });
  }
  function listenUncaughtErrors() {
    window.addEventListener("error", (event) => {
      if (!isExtensionSource(event.filename)) {
        return;
      }
      if (!event.error && /^ResizeObserver loop/.test(event.message ?? "")) {
        return;
      }
      reportError("uncaught.error", event.error ?? event.message, {
        source: `${event.filename}:${event.lineno}:${event.colno}`
      });
    });
    window.addEventListener("unhandledrejection", (event) => {
      reportError("uncaught.rejection", event.reason, {
        reasonType: describeReason(event.reason)
      });
    });
  }
  function reportVueError(error, instance, info) {
    reportError("vue", error, { info });
    console.error(error);
  }
  let idCounter = 0;
  const useNotificationsStore = /* @__PURE__ */ defineStore(
    "dac-notifications",
    () => {
      const notifications = ref([]);
      const timers = /* @__PURE__ */ new Map();
      const removeNotification = (id2) => {
        var _a;
        clearTimeout((_a = timers.get(id2)) == null ? void 0 : _a.timeout);
        timers.delete(id2);
        notifications.value = notifications.value.filter((n) => n.id !== id2);
      };
      const syncTimer = (notification2) => {
        const timer = timers.get(notification2.id);
        if (!timer) {
          return;
        }
        const shouldTick = !document.hidden && !notification2.isHovered;
        if (shouldTick && !timer.timeout) {
          timer.startedAt = Date.now();
          timer.timeout = setTimeout(() => removeNotification(notification2.id), timer.left);
        } else if (!shouldTick && timer.timeout) {
          clearTimeout(timer.timeout);
          timer.timeout = null;
          timer.left -= Date.now() - timer.startedAt;
        }
        notification2.isTicking = shouldTick;
      };
      document.addEventListener("visibilitychange", () => notifications.value.forEach(syncTimer));
      const addNotification = (text, type = NOTIFICATION_TYPE.NOTE, ttl = 3e3, isClosable = true) => {
        const id2 = ++idCounter;
        notifications.value.push({
          id: id2,
          text,
          type,
          isClosable,
          ttl,
          isHovered: false,
          isTicking: false
        });
        if (ttl > 0) {
          timers.set(id2, { timeout: null, left: ttl, startedAt: 0 });
          syncTimer(notifications.value.at(-1));
        }
      };
      const setHovered = (notification2, isHovered) => {
        notification2.isHovered = isHovered;
        syncTimer(notification2);
      };
      return {
        notifications,
        addNotification,
        removeNotification,
        setHovered
      };
    }
  );
  /*!
    * shared v11.3.0
    * (c) 2026 kazuya kawaguchi
    * Released under the MIT License.
    */
  function warn(msg, err) {
    if (typeof console !== "undefined") {
      console.warn(`[intlify] ` + msg);
      if (err) {
        console.warn(err.stack);
      }
    }
  }
  const inBrowser = typeof window !== "undefined";
  const makeSymbol = (name, shareable = false) => !shareable ? Symbol(name) : Symbol.for(name);
  const generateFormatCacheKey = (locale, key, source) => friendlyJSONstringify({ l: locale, k: key, s: source });
  const friendlyJSONstringify = (json) => JSON.stringify(json).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029").replace(/\u0027/g, "\\u0027");
  const isNumber = (val) => typeof val === "number" && isFinite(val);
  const isDate = (val) => toTypeString(val) === "[object Date]";
  const isRegExp = (val) => toTypeString(val) === "[object RegExp]";
  const isEmptyObject = (val) => isPlainObject(val) && Object.keys(val).length === 0;
  const assign = Object.assign;
  const _create = Object.create;
  const create = (obj = null) => _create(obj);
  let _globalThis;
  const getGlobalThis = () => {
    return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : create());
  };
  function escapeHtml(rawText) {
    return rawText.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/\//g, "&#x2F;").replace(/=/g, "&#x3D;");
  }
  function escapeAttributeValue(value) {
    return value.replace(/&(?![a-zA-Z0-9#]{2,6};)/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&apos;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function sanitizeTranslatedHtml(html) {
    html = html.replace(/(\w+)\s*=\s*"([^"]*)"/g, (_2, attrName, attrValue) => `${attrName}="${escapeAttributeValue(attrValue)}"`);
    html = html.replace(/(\w+)\s*=\s*'([^']*)'/g, (_2, attrName, attrValue) => `${attrName}='${escapeAttributeValue(attrValue)}'`);
    const eventHandlerPattern = /\s*on\w+\s*=\s*["']?[^"'>]+["']?/gi;
    if (eventHandlerPattern.test(html)) {
      html = html.replace(/(\s+)(on)(\w+\s*=)/gi, "$1&#111;n$3");
    }
    const javascriptUrlPattern = [
      // In href, src, action, formaction attributes
      /(\s+(?:href|src|action|formaction)\s*=\s*["']?)\s*javascript:/gi,
      // In style attributes within url()
      /(style\s*=\s*["'][^"']*url\s*\(\s*)javascript:/gi
    ];
    javascriptUrlPattern.forEach((pattern) => {
      html = html.replace(pattern, "$1javascript&#58;");
    });
    return html;
  }
  const hasOwnProperty = Object.prototype.hasOwnProperty;
  function hasOwn(obj, key) {
    return hasOwnProperty.call(obj, key);
  }
  const isArray = Array.isArray;
  const isFunction = (val) => typeof val === "function";
  const isString = (val) => typeof val === "string";
  const isBoolean = (val) => typeof val === "boolean";
  const isObject = (val) => val !== null && typeof val === "object";
  const isPromise = (val) => {
    return isObject(val) && isFunction(val.then) && isFunction(val.catch);
  };
  const objectToString = Object.prototype.toString;
  const toTypeString = (value) => objectToString.call(value);
  const isPlainObject = (val) => toTypeString(val) === "[object Object]";
  const toDisplayString = (val) => {
    return val == null ? "" : isArray(val) || isPlainObject(val) && val.toString === objectToString ? JSON.stringify(val, null, 2) : String(val);
  };
  function join(items, separator = "") {
    return items.reduce((str, item, index) => index === 0 ? str + item : str + separator + item, "");
  }
  const isNotObjectOrIsArray = (val) => !isObject(val) || isArray(val);
  function deepCopy(src, des) {
    if (isNotObjectOrIsArray(src) || isNotObjectOrIsArray(des)) {
      throw new Error("Invalid value");
    }
    const stack2 = [{ src, des }];
    while (stack2.length) {
      const { src: src2, des: des2 } = stack2.pop();
      Object.keys(src2).forEach((key) => {
        if (key === "__proto__") {
          return;
        }
        if (isObject(src2[key]) && !isObject(des2[key])) {
          des2[key] = Array.isArray(src2[key]) ? [] : create();
        }
        if (isNotObjectOrIsArray(des2[key]) || isNotObjectOrIsArray(src2[key])) {
          des2[key] = src2[key];
        } else {
          stack2.push({ src: src2[key], des: des2[key] });
        }
      });
    }
  }
  /*!
    * message-compiler v11.3.0
    * (c) 2026 kazuya kawaguchi
    * Released under the MIT License.
    */
  function createPosition(line, column, offset) {
    return { line, column, offset };
  }
  function createLocation(start2, end, source) {
    const loc = { start: start2, end };
    return loc;
  }
  const CompileErrorCodes = {
    // tokenizer error codes
    EXPECTED_TOKEN: 1,
    INVALID_TOKEN_IN_PLACEHOLDER: 2,
    UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER: 3,
    UNKNOWN_ESCAPE_SEQUENCE: 4,
    INVALID_UNICODE_ESCAPE_SEQUENCE: 5,
    UNBALANCED_CLOSING_BRACE: 6,
    UNTERMINATED_CLOSING_BRACE: 7,
    EMPTY_PLACEHOLDER: 8,
    NOT_ALLOW_NEST_PLACEHOLDER: 9,
    INVALID_LINKED_FORMAT: 10,
    // parser error codes
    MUST_HAVE_MESSAGES_IN_PLURAL: 11,
    UNEXPECTED_EMPTY_LINKED_MODIFIER: 12,
    UNEXPECTED_EMPTY_LINKED_KEY: 13,
    UNEXPECTED_LEXICAL_ANALYSIS: 14
  };
  const COMPILE_ERROR_CODES_EXTEND_POINT = 17;
  function createCompileError(code, loc, options = {}) {
    const { domain, messages, args } = options;
    const msg = code;
    const error = new SyntaxError(String(msg));
    error.code = code;
    if (loc) {
      error.location = loc;
    }
    error.domain = domain;
    return error;
  }
  function defaultOnError(error) {
    throw error;
  }
  const CHAR_SP = " ";
  const CHAR_CR = "\r";
  const CHAR_LF = "\n";
  const CHAR_LS = String.fromCharCode(8232);
  const CHAR_PS = String.fromCharCode(8233);
  function createScanner(str) {
    const _buf = str;
    let _index = 0;
    let _line = 1;
    let _column = 1;
    let _peekOffset = 0;
    const isCRLF = (index2) => _buf[index2] === CHAR_CR && _buf[index2 + 1] === CHAR_LF;
    const isLF = (index2) => _buf[index2] === CHAR_LF;
    const isPS = (index2) => _buf[index2] === CHAR_PS;
    const isLS = (index2) => _buf[index2] === CHAR_LS;
    const isLineEnd = (index2) => isCRLF(index2) || isLF(index2) || isPS(index2) || isLS(index2);
    const index = () => _index;
    const line = () => _line;
    const column = () => _column;
    const peekOffset = () => _peekOffset;
    const charAt = (offset) => isCRLF(offset) || isPS(offset) || isLS(offset) ? CHAR_LF : _buf[offset];
    const currentChar = () => charAt(_index);
    const currentPeek = () => charAt(_index + _peekOffset);
    function next() {
      _peekOffset = 0;
      if (isLineEnd(_index)) {
        _line++;
        _column = 0;
      }
      if (isCRLF(_index)) {
        _index++;
      }
      _index++;
      _column++;
      return _buf[_index];
    }
    function peek() {
      if (isCRLF(_index + _peekOffset)) {
        _peekOffset++;
      }
      _peekOffset++;
      return _buf[_index + _peekOffset];
    }
    function reset() {
      _index = 0;
      _line = 1;
      _column = 1;
      _peekOffset = 0;
    }
    function resetPeek(offset = 0) {
      _peekOffset = offset;
    }
    function skipToPeek() {
      const target = _index + _peekOffset;
      while (target !== _index) {
        next();
      }
      _peekOffset = 0;
    }
    return {
      index,
      line,
      column,
      peekOffset,
      charAt,
      currentChar,
      currentPeek,
      next,
      peek,
      reset,
      resetPeek,
      skipToPeek
    };
  }
  const EOF = void 0;
  const DOT = ".";
  const LITERAL_DELIMITER = "'";
  const ERROR_DOMAIN$3 = "tokenizer";
  function createTokenizer(source, options = {}) {
    const location2 = options.location !== false;
    const _scnr = createScanner(source);
    const currentOffset = () => _scnr.index();
    const currentPosition = () => createPosition(_scnr.line(), _scnr.column(), _scnr.index());
    const _initLoc = currentPosition();
    const _initOffset = currentOffset();
    const _context = {
      currentType: 13,
      offset: _initOffset,
      startLoc: _initLoc,
      endLoc: _initLoc,
      lastType: 13,
      lastOffset: _initOffset,
      lastStartLoc: _initLoc,
      lastEndLoc: _initLoc,
      braceNest: 0,
      inLinked: false,
      text: ""
    };
    const context = () => _context;
    const { onError } = options;
    function emitError(code, pos, offset, ...args) {
      const ctx = context();
      pos.column += offset;
      pos.offset += offset;
      if (onError) {
        const loc = location2 ? createLocation(ctx.startLoc, pos) : null;
        const err = createCompileError(code, loc, {
          domain: ERROR_DOMAIN$3,
          args
        });
        onError(err);
      }
    }
    function getToken(context2, type, value) {
      context2.endLoc = currentPosition();
      context2.currentType = type;
      const token = { type };
      if (location2) {
        token.loc = createLocation(context2.startLoc, context2.endLoc);
      }
      if (value != null) {
        token.value = value;
      }
      return token;
    }
    const getEndToken = (context2) => getToken(
      context2,
      13
      /* TokenTypes.EOF */
    );
    function eat(scnr, ch) {
      if (scnr.currentChar() === ch) {
        scnr.next();
        return ch;
      } else {
        emitError(CompileErrorCodes.EXPECTED_TOKEN, currentPosition(), 0, ch);
        return "";
      }
    }
    function peekSpaces(scnr) {
      let buf = "";
      while (scnr.currentPeek() === CHAR_SP || scnr.currentPeek() === CHAR_LF) {
        buf += scnr.currentPeek();
        scnr.peek();
      }
      return buf;
    }
    function skipSpaces(scnr) {
      const buf = peekSpaces(scnr);
      scnr.skipToPeek();
      return buf;
    }
    function isIdentifierStart(ch) {
      if (ch === EOF) {
        return false;
      }
      const cc = ch.charCodeAt(0);
      return cc >= 97 && cc <= 122 || // a-z
      cc >= 65 && cc <= 90 || // A-Z
      cc === 95;
    }
    function isNumberStart(ch) {
      if (ch === EOF) {
        return false;
      }
      const cc = ch.charCodeAt(0);
      return cc >= 48 && cc <= 57;
    }
    function isNamedIdentifierStart(scnr, context2) {
      const { currentType } = context2;
      if (currentType !== 2) {
        return false;
      }
      peekSpaces(scnr);
      const ret = isIdentifierStart(scnr.currentPeek());
      scnr.resetPeek();
      return ret;
    }
    function isListIdentifierStart(scnr, context2) {
      const { currentType } = context2;
      if (currentType !== 2) {
        return false;
      }
      peekSpaces(scnr);
      const ch = scnr.currentPeek() === "-" ? scnr.peek() : scnr.currentPeek();
      const ret = isNumberStart(ch);
      scnr.resetPeek();
      return ret;
    }
    function isLiteralStart(scnr, context2) {
      const { currentType } = context2;
      if (currentType !== 2) {
        return false;
      }
      peekSpaces(scnr);
      const ret = scnr.currentPeek() === LITERAL_DELIMITER;
      scnr.resetPeek();
      return ret;
    }
    function isLinkedDotStart(scnr, context2) {
      const { currentType } = context2;
      if (currentType !== 7) {
        return false;
      }
      peekSpaces(scnr);
      const ret = scnr.currentPeek() === ".";
      scnr.resetPeek();
      return ret;
    }
    function isLinkedModifierStart(scnr, context2) {
      const { currentType } = context2;
      if (currentType !== 8) {
        return false;
      }
      peekSpaces(scnr);
      const ret = isIdentifierStart(scnr.currentPeek());
      scnr.resetPeek();
      return ret;
    }
    function isLinkedDelimiterStart(scnr, context2) {
      const { currentType } = context2;
      if (!(currentType === 7 || currentType === 11)) {
        return false;
      }
      peekSpaces(scnr);
      const ret = scnr.currentPeek() === ":";
      scnr.resetPeek();
      return ret;
    }
    function isLinkedReferStart(scnr, context2) {
      const { currentType } = context2;
      if (currentType !== 9) {
        return false;
      }
      const fn = () => {
        const ch = scnr.currentPeek();
        if (ch === "{") {
          return isIdentifierStart(scnr.peek());
        } else if (ch === "@" || ch === "|" || ch === ":" || ch === "." || ch === CHAR_SP || !ch) {
          return false;
        } else if (ch === CHAR_LF) {
          scnr.peek();
          return fn();
        } else {
          return isTextStart(scnr, false);
        }
      };
      const ret = fn();
      scnr.resetPeek();
      return ret;
    }
    function isPluralStart(scnr) {
      peekSpaces(scnr);
      const ret = scnr.currentPeek() === "|";
      scnr.resetPeek();
      return ret;
    }
    function isTextStart(scnr, reset = true) {
      const fn = (hasSpace = false, prev = "") => {
        const ch = scnr.currentPeek();
        if (ch === "{") {
          return hasSpace;
        } else if (ch === "@" || !ch) {
          return hasSpace;
        } else if (ch === "|") {
          return !(prev === CHAR_SP || prev === CHAR_LF);
        } else if (ch === CHAR_SP) {
          scnr.peek();
          return fn(true, CHAR_SP);
        } else if (ch === CHAR_LF) {
          scnr.peek();
          return fn(true, CHAR_LF);
        } else {
          return true;
        }
      };
      const ret = fn();
      reset && scnr.resetPeek();
      return ret;
    }
    function takeChar(scnr, fn) {
      const ch = scnr.currentChar();
      if (ch === EOF) {
        return EOF;
      }
      if (fn(ch)) {
        scnr.next();
        return ch;
      }
      return null;
    }
    function isIdentifier(ch) {
      const cc = ch.charCodeAt(0);
      return cc >= 97 && cc <= 122 || // a-z
      cc >= 65 && cc <= 90 || // A-Z
      cc >= 48 && cc <= 57 || // 0-9
      cc === 95 || // _
      cc === 36;
    }
    function takeIdentifierChar(scnr) {
      return takeChar(scnr, isIdentifier);
    }
    function isNamedIdentifier(ch) {
      const cc = ch.charCodeAt(0);
      return cc >= 97 && cc <= 122 || // a-z
      cc >= 65 && cc <= 90 || // A-Z
      cc >= 48 && cc <= 57 || // 0-9
      cc === 95 || // _
      cc === 36 || // $
      cc === 45;
    }
    function takeNamedIdentifierChar(scnr) {
      return takeChar(scnr, isNamedIdentifier);
    }
    function isDigit(ch) {
      const cc = ch.charCodeAt(0);
      return cc >= 48 && cc <= 57;
    }
    function takeDigit(scnr) {
      return takeChar(scnr, isDigit);
    }
    function isHexDigit(ch) {
      const cc = ch.charCodeAt(0);
      return cc >= 48 && cc <= 57 || // 0-9
      cc >= 65 && cc <= 70 || // A-F
      cc >= 97 && cc <= 102;
    }
    function takeHexDigit(scnr) {
      return takeChar(scnr, isHexDigit);
    }
    function getDigits(scnr) {
      let ch = "";
      let num = "";
      while (ch = takeDigit(scnr)) {
        num += ch;
      }
      return num;
    }
    function readText(scnr) {
      let buf = "";
      while (true) {
        const ch = scnr.currentChar();
        if (ch === "\\") {
          const nextCh = scnr.peek();
          if (nextCh === "{" || nextCh === "}" || nextCh === "@" || nextCh === "|" || nextCh === "\\") {
            buf += ch + nextCh;
            scnr.next();
            scnr.next();
          } else {
            scnr.resetPeek();
            buf += ch;
            scnr.next();
          }
        } else if (ch === "{" || ch === "}" || ch === "@" || ch === "|" || !ch) {
          break;
        } else if (ch === CHAR_SP || ch === CHAR_LF) {
          if (isTextStart(scnr)) {
            buf += ch;
            scnr.next();
          } else if (isPluralStart(scnr)) {
            break;
          } else {
            buf += ch;
            scnr.next();
          }
        } else {
          buf += ch;
          scnr.next();
        }
      }
      return buf;
    }
    function readNamedIdentifier(scnr) {
      skipSpaces(scnr);
      let ch = "";
      let name = "";
      while (ch = takeNamedIdentifierChar(scnr)) {
        name += ch;
      }
      const currentChar = scnr.currentChar();
      if (currentChar && currentChar !== "}" && currentChar !== EOF && currentChar !== CHAR_SP && currentChar !== CHAR_LF && currentChar !== "　") {
        const invalidPart = readInvalidIdentifier(scnr);
        emitError(CompileErrorCodes.INVALID_TOKEN_IN_PLACEHOLDER, currentPosition(), 0, name + invalidPart);
        return name + invalidPart;
      }
      if (scnr.currentChar() === EOF) {
        emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
      }
      return name;
    }
    function readListIdentifier(scnr) {
      skipSpaces(scnr);
      let value = "";
      if (scnr.currentChar() === "-") {
        scnr.next();
        value += `-${getDigits(scnr)}`;
      } else {
        value += getDigits(scnr);
      }
      if (scnr.currentChar() === EOF) {
        emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
      }
      return value;
    }
    function isLiteral2(ch) {
      return ch !== LITERAL_DELIMITER && ch !== CHAR_LF;
    }
    function readLiteral(scnr) {
      skipSpaces(scnr);
      eat(scnr, `'`);
      let ch = "";
      let literal = "";
      while (ch = takeChar(scnr, isLiteral2)) {
        if (ch === "\\") {
          literal += readEscapeSequence(scnr);
        } else {
          literal += ch;
        }
      }
      const current = scnr.currentChar();
      if (current === CHAR_LF || current === EOF) {
        emitError(CompileErrorCodes.UNTERMINATED_SINGLE_QUOTE_IN_PLACEHOLDER, currentPosition(), 0);
        if (current === CHAR_LF) {
          scnr.next();
          eat(scnr, `'`);
        }
        return literal;
      }
      eat(scnr, `'`);
      return literal;
    }
    function readEscapeSequence(scnr) {
      const ch = scnr.currentChar();
      switch (ch) {
        case "\\":
        case `'`:
          scnr.next();
          return `\\${ch}`;
        case "u":
          return readUnicodeEscapeSequence(scnr, ch, 4);
        case "U":
          return readUnicodeEscapeSequence(scnr, ch, 6);
        default:
          emitError(CompileErrorCodes.UNKNOWN_ESCAPE_SEQUENCE, currentPosition(), 0, ch);
          return "";
      }
    }
    function readUnicodeEscapeSequence(scnr, unicode, digits) {
      eat(scnr, unicode);
      let sequence = "";
      for (let i = 0; i < digits; i++) {
        const ch = takeHexDigit(scnr);
        if (!ch) {
          emitError(CompileErrorCodes.INVALID_UNICODE_ESCAPE_SEQUENCE, currentPosition(), 0, `\\${unicode}${sequence}${scnr.currentChar()}`);
          break;
        }
        sequence += ch;
      }
      return `\\${unicode}${sequence}`;
    }
    function isInvalidIdentifier(ch) {
      return ch !== "{" && ch !== "}" && ch !== CHAR_SP && ch !== CHAR_LF;
    }
    function readInvalidIdentifier(scnr) {
      skipSpaces(scnr);
      let ch = "";
      let identifiers = "";
      while (ch = takeChar(scnr, isInvalidIdentifier)) {
        identifiers += ch;
      }
      return identifiers;
    }
    function readLinkedModifier(scnr) {
      let ch = "";
      let name = "";
      while (ch = takeIdentifierChar(scnr)) {
        name += ch;
      }
      return name;
    }
    function readLinkedRefer(scnr) {
      const fn = (buf) => {
        const ch = scnr.currentChar();
        if (ch === "{" || ch === "@" || ch === "|" || ch === "(" || ch === ")" || !ch) {
          return buf;
        } else if (ch === CHAR_SP) {
          return buf;
        } else if (ch === CHAR_LF || ch === DOT) {
          buf += ch;
          scnr.next();
          return fn(buf);
        } else {
          buf += ch;
          scnr.next();
          return fn(buf);
        }
      };
      return fn("");
    }
    function readPlural(scnr) {
      skipSpaces(scnr);
      const plural = eat(
        scnr,
        "|"
        /* TokenChars.Pipe */
      );
      skipSpaces(scnr);
      return plural;
    }
    function readTokenInPlaceholder(scnr, context2) {
      let token = null;
      const ch = scnr.currentChar();
      switch (ch) {
        case "{":
          if (context2.braceNest >= 1) {
            emitError(CompileErrorCodes.NOT_ALLOW_NEST_PLACEHOLDER, currentPosition(), 0);
          }
          scnr.next();
          token = getToken(
            context2,
            2,
            "{"
            /* TokenChars.BraceLeft */
          );
          skipSpaces(scnr);
          context2.braceNest++;
          return token;
        case "}":
          if (context2.braceNest > 0 && context2.currentType === 2) {
            emitError(CompileErrorCodes.EMPTY_PLACEHOLDER, currentPosition(), 0);
          }
          scnr.next();
          token = getToken(
            context2,
            3,
            "}"
            /* TokenChars.BraceRight */
          );
          context2.braceNest--;
          context2.braceNest > 0 && skipSpaces(scnr);
          if (context2.inLinked && context2.braceNest === 0) {
            context2.inLinked = false;
          }
          return token;
        case "@":
          if (context2.braceNest > 0) {
            emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
          }
          token = readTokenInLinked(scnr, context2) || getEndToken(context2);
          context2.braceNest = 0;
          return token;
        default: {
          let validNamedIdentifier = true;
          let validListIdentifier = true;
          let validLiteral = true;
          if (isPluralStart(scnr)) {
            if (context2.braceNest > 0) {
              emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
            }
            token = getToken(context2, 1, readPlural(scnr));
            context2.braceNest = 0;
            context2.inLinked = false;
            return token;
          }
          if (context2.braceNest > 0 && (context2.currentType === 4 || context2.currentType === 5 || context2.currentType === 6)) {
            emitError(CompileErrorCodes.UNTERMINATED_CLOSING_BRACE, currentPosition(), 0);
            context2.braceNest = 0;
            return readToken(scnr, context2);
          }
          if (validNamedIdentifier = isNamedIdentifierStart(scnr, context2)) {
            token = getToken(context2, 4, readNamedIdentifier(scnr));
            skipSpaces(scnr);
            return token;
          }
          if (validListIdentifier = isListIdentifierStart(scnr, context2)) {
            token = getToken(context2, 5, readListIdentifier(scnr));
            skipSpaces(scnr);
            return token;
          }
          if (validLiteral = isLiteralStart(scnr, context2)) {
            token = getToken(context2, 6, readLiteral(scnr));
            skipSpaces(scnr);
            return token;
          }
          if (!validNamedIdentifier && !validListIdentifier && !validLiteral) {
            token = getToken(context2, 12, readInvalidIdentifier(scnr));
            emitError(CompileErrorCodes.INVALID_TOKEN_IN_PLACEHOLDER, currentPosition(), 0, token.value);
            skipSpaces(scnr);
            return token;
          }
          break;
        }
      }
      return token;
    }
    function readTokenInLinked(scnr, context2) {
      const { currentType } = context2;
      let token = null;
      const ch = scnr.currentChar();
      if ((currentType === 7 || currentType === 8 || currentType === 11 || currentType === 9) && (ch === CHAR_LF || ch === CHAR_SP)) {
        emitError(CompileErrorCodes.INVALID_LINKED_FORMAT, currentPosition(), 0);
      }
      switch (ch) {
        case "@":
          scnr.next();
          token = getToken(
            context2,
            7,
            "@"
            /* TokenChars.LinkedAlias */
          );
          context2.inLinked = true;
          return token;
        case ".":
          skipSpaces(scnr);
          scnr.next();
          return getToken(
            context2,
            8,
            "."
            /* TokenChars.LinkedDot */
          );
        case ":":
          skipSpaces(scnr);
          scnr.next();
          return getToken(
            context2,
            9,
            ":"
            /* TokenChars.LinkedDelimiter */
          );
        default:
          if (isPluralStart(scnr)) {
            token = getToken(context2, 1, readPlural(scnr));
            context2.braceNest = 0;
            context2.inLinked = false;
            return token;
          }
          if (isLinkedDotStart(scnr, context2) || isLinkedDelimiterStart(scnr, context2)) {
            skipSpaces(scnr);
            return readTokenInLinked(scnr, context2);
          }
          if (isLinkedModifierStart(scnr, context2)) {
            skipSpaces(scnr);
            return getToken(context2, 11, readLinkedModifier(scnr));
          }
          if (isLinkedReferStart(scnr, context2)) {
            skipSpaces(scnr);
            if (ch === "{") {
              return readTokenInPlaceholder(scnr, context2) || token;
            } else {
              return getToken(context2, 10, readLinkedRefer(scnr));
            }
          }
          if (currentType === 7) {
            emitError(CompileErrorCodes.INVALID_LINKED_FORMAT, currentPosition(), 0);
          }
          context2.braceNest = 0;
          context2.inLinked = false;
          return readToken(scnr, context2);
      }
    }
    function readToken(scnr, context2) {
      let token = {
        type: 13
        /* TokenTypes.EOF */
      };
      if (context2.braceNest > 0) {
        return readTokenInPlaceholder(scnr, context2) || getEndToken(context2);
      }
      if (context2.inLinked) {
        return readTokenInLinked(scnr, context2) || getEndToken(context2);
      }
      const ch = scnr.currentChar();
      switch (ch) {
        case "{":
          return readTokenInPlaceholder(scnr, context2) || getEndToken(context2);
        case "}":
          emitError(CompileErrorCodes.UNBALANCED_CLOSING_BRACE, currentPosition(), 0);
          scnr.next();
          return getToken(
            context2,
            3,
            "}"
            /* TokenChars.BraceRight */
          );
        case "@":
          return readTokenInLinked(scnr, context2) || getEndToken(context2);
        default: {
          if (isPluralStart(scnr)) {
            token = getToken(context2, 1, readPlural(scnr));
            context2.braceNest = 0;
            context2.inLinked = false;
            return token;
          }
          if (isTextStart(scnr)) {
            return getToken(context2, 0, readText(scnr));
          }
          break;
        }
      }
      return token;
    }
    function nextToken() {
      const { currentType, offset, startLoc, endLoc } = _context;
      _context.lastType = currentType;
      _context.lastOffset = offset;
      _context.lastStartLoc = startLoc;
      _context.lastEndLoc = endLoc;
      _context.offset = currentOffset();
      _context.startLoc = currentPosition();
      if (_scnr.currentChar() === EOF) {
        return getToken(
          _context,
          13
          /* TokenTypes.EOF */
        );
      }
      return readToken(_scnr, _context);
    }
    return {
      nextToken,
      currentOffset,
      currentPosition,
      context
    };
  }
  const ERROR_DOMAIN$2 = "parser";
  const KNOWN_ESCAPES = /(?:\\\\|\\'|\\u([0-9a-fA-F]{4})|\\U([0-9a-fA-F]{6}))/g;
  const TEXT_ESCAPES = /\\([\\@{}|])/g;
  function fromTextEscapeSequence(_match, char) {
    return char;
  }
  function fromEscapeSequence(match, codePoint4, codePoint6) {
    switch (match) {
      case `\\\\`:
        return `\\`;
      // eslint-disable-next-line no-useless-escape
      case `\\'`:
        return `'`;
      default: {
        const codePoint = parseInt(codePoint4 || codePoint6, 16);
        if (codePoint <= 55295 || codePoint >= 57344) {
          return String.fromCodePoint(codePoint);
        }
        return "�";
      }
    }
  }
  function createParser(options = {}) {
    const location2 = options.location !== false;
    const { onError } = options;
    function emitError(tokenzer, code, start2, offset, ...args) {
      const end = tokenzer.currentPosition();
      end.offset += offset;
      end.column += offset;
      if (onError) {
        const loc = location2 ? createLocation(start2, end) : null;
        const err = createCompileError(code, loc, {
          domain: ERROR_DOMAIN$2,
          args
        });
        onError(err);
      }
    }
    function startNode(type, offset, loc) {
      const node = { type };
      if (location2) {
        node.start = offset;
        node.end = offset;
        node.loc = { start: loc, end: loc };
      }
      return node;
    }
    function endNode(node, offset, pos, type) {
      if (location2) {
        node.end = offset;
        if (node.loc) {
          node.loc.end = pos;
        }
      }
    }
    function parseText(tokenizer, value) {
      const context = tokenizer.context();
      const node = startNode(3, context.offset, context.startLoc);
      node.value = value.replace(TEXT_ESCAPES, fromTextEscapeSequence);
      endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
      return node;
    }
    function parseList(tokenizer, index) {
      const context = tokenizer.context();
      const { lastOffset: offset, lastStartLoc: loc } = context;
      const node = startNode(5, offset, loc);
      node.index = parseInt(index, 10);
      tokenizer.nextToken();
      endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
      return node;
    }
    function parseNamed(tokenizer, key) {
      const context = tokenizer.context();
      const { lastOffset: offset, lastStartLoc: loc } = context;
      const node = startNode(4, offset, loc);
      node.key = key;
      tokenizer.nextToken();
      endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
      return node;
    }
    function parseLiteral(tokenizer, value) {
      const context = tokenizer.context();
      const { lastOffset: offset, lastStartLoc: loc } = context;
      const node = startNode(9, offset, loc);
      node.value = value.replace(KNOWN_ESCAPES, fromEscapeSequence);
      tokenizer.nextToken();
      endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
      return node;
    }
    function parseLinkedModifier(tokenizer) {
      const token = tokenizer.nextToken();
      const context = tokenizer.context();
      const { lastOffset: offset, lastStartLoc: loc } = context;
      const node = startNode(8, offset, loc);
      if (token.type !== 11) {
        emitError(tokenizer, CompileErrorCodes.UNEXPECTED_EMPTY_LINKED_MODIFIER, context.lastStartLoc, 0);
        node.value = "";
        endNode(node, offset, loc);
        return {
          nextConsumeToken: token,
          node
        };
      }
      if (token.value == null) {
        emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
      }
      node.value = token.value || "";
      endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
      return {
        node
      };
    }
    function parseLinkedKey(tokenizer, value) {
      const context = tokenizer.context();
      const node = startNode(7, context.offset, context.startLoc);
      node.value = value;
      endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
      return node;
    }
    function parseLinked(tokenizer) {
      const context = tokenizer.context();
      const linkedNode = startNode(6, context.offset, context.startLoc);
      let token = tokenizer.nextToken();
      if (token.type === 8) {
        const parsed = parseLinkedModifier(tokenizer);
        linkedNode.modifier = parsed.node;
        token = parsed.nextConsumeToken || tokenizer.nextToken();
      }
      if (token.type !== 9) {
        emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
      }
      token = tokenizer.nextToken();
      if (token.type === 2) {
        token = tokenizer.nextToken();
      }
      switch (token.type) {
        case 10:
          if (token.value == null) {
            emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
          }
          linkedNode.key = parseLinkedKey(tokenizer, token.value || "");
          break;
        case 4:
          if (token.value == null) {
            emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
          }
          linkedNode.key = parseNamed(tokenizer, token.value || "");
          break;
        case 5:
          if (token.value == null) {
            emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
          }
          linkedNode.key = parseList(tokenizer, token.value || "");
          break;
        case 6:
          if (token.value == null) {
            emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
          }
          linkedNode.key = parseLiteral(tokenizer, token.value || "");
          break;
        default: {
          emitError(tokenizer, CompileErrorCodes.UNEXPECTED_EMPTY_LINKED_KEY, context.lastStartLoc, 0);
          const nextContext = tokenizer.context();
          const emptyLinkedKeyNode = startNode(7, nextContext.offset, nextContext.startLoc);
          emptyLinkedKeyNode.value = "";
          endNode(emptyLinkedKeyNode, nextContext.offset, nextContext.startLoc);
          linkedNode.key = emptyLinkedKeyNode;
          endNode(linkedNode, nextContext.offset, nextContext.startLoc);
          return {
            nextConsumeToken: token,
            node: linkedNode
          };
        }
      }
      endNode(linkedNode, tokenizer.currentOffset(), tokenizer.currentPosition());
      return {
        node: linkedNode
      };
    }
    function parseMessage(tokenizer) {
      const context = tokenizer.context();
      const startOffset = context.currentType === 1 ? tokenizer.currentOffset() : context.offset;
      const startLoc = context.currentType === 1 ? context.endLoc : context.startLoc;
      const node = startNode(2, startOffset, startLoc);
      node.items = [];
      let nextToken = null;
      do {
        const token = nextToken || tokenizer.nextToken();
        nextToken = null;
        switch (token.type) {
          case 0:
            if (token.value == null) {
              emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
            }
            node.items.push(parseText(tokenizer, token.value || ""));
            break;
          case 5:
            if (token.value == null) {
              emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
            }
            node.items.push(parseList(tokenizer, token.value || ""));
            break;
          case 4:
            if (token.value == null) {
              emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
            }
            node.items.push(parseNamed(tokenizer, token.value || ""));
            break;
          case 6:
            if (token.value == null) {
              emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, getTokenCaption(token));
            }
            node.items.push(parseLiteral(tokenizer, token.value || ""));
            break;
          case 7: {
            const parsed = parseLinked(tokenizer);
            node.items.push(parsed.node);
            nextToken = parsed.nextConsumeToken || null;
            break;
          }
        }
      } while (context.currentType !== 13 && context.currentType !== 1);
      const endOffset = context.currentType === 1 ? context.lastOffset : tokenizer.currentOffset();
      const endLoc = context.currentType === 1 ? context.lastEndLoc : tokenizer.currentPosition();
      endNode(node, endOffset, endLoc);
      return node;
    }
    function parsePlural(tokenizer, offset, loc, msgNode) {
      const context = tokenizer.context();
      let hasEmptyMessage = msgNode.items.length === 0;
      const node = startNode(1, offset, loc);
      node.cases = [];
      node.cases.push(msgNode);
      do {
        const msg = parseMessage(tokenizer);
        if (!hasEmptyMessage) {
          hasEmptyMessage = msg.items.length === 0;
        }
        node.cases.push(msg);
      } while (context.currentType !== 13);
      if (hasEmptyMessage) {
        emitError(tokenizer, CompileErrorCodes.MUST_HAVE_MESSAGES_IN_PLURAL, loc, 0);
      }
      endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
      return node;
    }
    function parseResource(tokenizer) {
      const context = tokenizer.context();
      const { offset, startLoc } = context;
      const msgNode = parseMessage(tokenizer);
      if (context.currentType === 13) {
        return msgNode;
      } else {
        return parsePlural(tokenizer, offset, startLoc, msgNode);
      }
    }
    function parse2(source) {
      const tokenizer = createTokenizer(source, assign({}, options));
      const context = tokenizer.context();
      const node = startNode(0, context.offset, context.startLoc);
      if (location2 && node.loc) {
        node.loc.source = source;
      }
      node.body = parseResource(tokenizer);
      if (options.onCacheKey) {
        node.cacheKey = options.onCacheKey(source);
      }
      if (context.currentType !== 13) {
        emitError(tokenizer, CompileErrorCodes.UNEXPECTED_LEXICAL_ANALYSIS, context.lastStartLoc, 0, source[context.offset] || "");
      }
      endNode(node, tokenizer.currentOffset(), tokenizer.currentPosition());
      return node;
    }
    return { parse: parse2 };
  }
  function getTokenCaption(token) {
    if (token.type === 13) {
      return "EOF";
    }
    const name = (token.value || "").replace(/\r?\n/gu, "\\n");
    return name.length > 10 ? name.slice(0, 9) + "…" : name;
  }
  function createTransformer(ast, options = {}) {
    const _context = {
      ast,
      helpers: /* @__PURE__ */ new Set()
    };
    const context = () => _context;
    const helper = (name) => {
      _context.helpers.add(name);
      return name;
    };
    return { context, helper };
  }
  function traverseNodes(nodes, transformer) {
    for (let i = 0; i < nodes.length; i++) {
      traverseNode(nodes[i], transformer);
    }
  }
  function traverseNode(node, transformer) {
    switch (node.type) {
      case 1:
        traverseNodes(node.cases, transformer);
        transformer.helper(
          "plural"
          /* HelperNameMap.PLURAL */
        );
        break;
      case 2:
        traverseNodes(node.items, transformer);
        break;
      case 6: {
        const linked = node;
        traverseNode(linked.key, transformer);
        transformer.helper(
          "linked"
          /* HelperNameMap.LINKED */
        );
        transformer.helper(
          "type"
          /* HelperNameMap.TYPE */
        );
        break;
      }
      case 5:
        transformer.helper(
          "interpolate"
          /* HelperNameMap.INTERPOLATE */
        );
        transformer.helper(
          "list"
          /* HelperNameMap.LIST */
        );
        break;
      case 4:
        transformer.helper(
          "interpolate"
          /* HelperNameMap.INTERPOLATE */
        );
        transformer.helper(
          "named"
          /* HelperNameMap.NAMED */
        );
        break;
    }
  }
  function transform(ast, options = {}) {
    const transformer = createTransformer(ast);
    transformer.helper(
      "normalize"
      /* HelperNameMap.NORMALIZE */
    );
    ast.body && traverseNode(ast.body, transformer);
    const context = transformer.context();
    ast.helpers = Array.from(context.helpers);
  }
  function optimize(ast) {
    const body = ast.body;
    if (body.type === 2) {
      optimizeMessageNode(body);
    } else {
      body.cases.forEach((c) => optimizeMessageNode(c));
    }
    return ast;
  }
  function optimizeMessageNode(message) {
    if (message.items.length === 1) {
      const item = message.items[0];
      if (item.type === 3 || item.type === 9) {
        message.static = item.value;
        delete item.value;
      }
    } else {
      const values = [];
      for (let i = 0; i < message.items.length; i++) {
        const item = message.items[i];
        if (!(item.type === 3 || item.type === 9)) {
          break;
        }
        if (item.value == null) {
          break;
        }
        values.push(item.value);
      }
      if (values.length === message.items.length) {
        message.static = join(values);
        for (let i = 0; i < message.items.length; i++) {
          const item = message.items[i];
          if (item.type === 3 || item.type === 9) {
            delete item.value;
          }
        }
      }
    }
  }
  function minify(node) {
    node.t = node.type;
    switch (node.type) {
      case 0: {
        const resource = node;
        minify(resource.body);
        resource.b = resource.body;
        delete resource.body;
        break;
      }
      case 1: {
        const plural = node;
        const cases = plural.cases;
        for (let i = 0; i < cases.length; i++) {
          minify(cases[i]);
        }
        plural.c = cases;
        delete plural.cases;
        break;
      }
      case 2: {
        const message = node;
        const items = message.items;
        for (let i = 0; i < items.length; i++) {
          minify(items[i]);
        }
        message.i = items;
        delete message.items;
        if (message.static) {
          message.s = message.static;
          delete message.static;
        }
        break;
      }
      case 3:
      case 9:
      case 8:
      case 7: {
        const valueNode = node;
        if (valueNode.value) {
          valueNode.v = valueNode.value;
          delete valueNode.value;
        }
        break;
      }
      case 6: {
        const linked = node;
        minify(linked.key);
        linked.k = linked.key;
        delete linked.key;
        if (linked.modifier) {
          minify(linked.modifier);
          linked.m = linked.modifier;
          delete linked.modifier;
        }
        break;
      }
      case 5: {
        const list = node;
        list.i = list.index;
        delete list.index;
        break;
      }
      case 4: {
        const named = node;
        named.k = named.key;
        delete named.key;
        break;
      }
    }
    delete node.type;
  }
  function createCodeGenerator(ast, options) {
    const { filename, breakLineCode, needIndent: _needIndent } = options;
    const location2 = options.location !== false;
    const _context = {
      filename,
      code: "",
      column: 1,
      line: 1,
      offset: 0,
      map: void 0,
      breakLineCode,
      needIndent: _needIndent,
      indentLevel: 0
    };
    if (location2 && ast.loc) {
      _context.source = ast.loc.source;
    }
    const context = () => _context;
    function push(code, node) {
      _context.code += code;
    }
    function _newline(n, withBreakLine = true) {
      const _breakLineCode = withBreakLine ? breakLineCode : "";
      push(_needIndent ? _breakLineCode + `  `.repeat(n) : _breakLineCode);
    }
    function indent(withNewLine = true) {
      const level = ++_context.indentLevel;
      withNewLine && _newline(level);
    }
    function deindent(withNewLine = true) {
      const level = --_context.indentLevel;
      withNewLine && _newline(level);
    }
    function newline() {
      _newline(_context.indentLevel);
    }
    const helper = (key) => `_${key}`;
    const needIndent = () => _context.needIndent;
    return {
      context,
      push,
      indent,
      deindent,
      newline,
      helper,
      needIndent
    };
  }
  function generateLinkedNode(generator, node) {
    const { helper } = generator;
    generator.push(`${helper(
      "linked"
      /* HelperNameMap.LINKED */
    )}(`);
    generateNode(generator, node.key);
    if (node.modifier) {
      generator.push(`, `);
      generateNode(generator, node.modifier);
      generator.push(`, _type`);
    } else {
      generator.push(`, undefined, _type`);
    }
    generator.push(`)`);
  }
  function generateMessageNode(generator, node) {
    const { helper, needIndent } = generator;
    generator.push(`${helper(
      "normalize"
      /* HelperNameMap.NORMALIZE */
    )}([`);
    generator.indent(needIndent());
    const length = node.items.length;
    for (let i = 0; i < length; i++) {
      generateNode(generator, node.items[i]);
      if (i === length - 1) {
        break;
      }
      generator.push(", ");
    }
    generator.deindent(needIndent());
    generator.push("])");
  }
  function generatePluralNode(generator, node) {
    const { helper, needIndent } = generator;
    if (node.cases.length > 1) {
      generator.push(`${helper(
        "plural"
        /* HelperNameMap.PLURAL */
      )}([`);
      generator.indent(needIndent());
      const length = node.cases.length;
      for (let i = 0; i < length; i++) {
        generateNode(generator, node.cases[i]);
        if (i === length - 1) {
          break;
        }
        generator.push(", ");
      }
      generator.deindent(needIndent());
      generator.push(`])`);
    }
  }
  function generateResource(generator, node) {
    if (node.body) {
      generateNode(generator, node.body);
    } else {
      generator.push("null");
    }
  }
  function generateNode(generator, node) {
    const { helper } = generator;
    switch (node.type) {
      case 0:
        generateResource(generator, node);
        break;
      case 1:
        generatePluralNode(generator, node);
        break;
      case 2:
        generateMessageNode(generator, node);
        break;
      case 6:
        generateLinkedNode(generator, node);
        break;
      case 8:
        generator.push(JSON.stringify(node.value), node);
        break;
      case 7:
        generator.push(JSON.stringify(node.value), node);
        break;
      case 5:
        generator.push(`${helper(
          "interpolate"
          /* HelperNameMap.INTERPOLATE */
        )}(${helper(
          "list"
          /* HelperNameMap.LIST */
        )}(${node.index}))`, node);
        break;
      case 4:
        generator.push(`${helper(
          "interpolate"
          /* HelperNameMap.INTERPOLATE */
        )}(${helper(
          "named"
          /* HelperNameMap.NAMED */
        )}(${JSON.stringify(node.key)}))`, node);
        break;
      case 9:
        generator.push(JSON.stringify(node.value), node);
        break;
      case 3:
        generator.push(JSON.stringify(node.value), node);
        break;
    }
  }
  const generate = (ast, options = {}) => {
    const mode = isString(options.mode) ? options.mode : "normal";
    const filename = isString(options.filename) ? options.filename : "message.intl";
    !!options.sourceMap;
    const breakLineCode = options.breakLineCode != null ? options.breakLineCode : mode === "arrow" ? ";" : "\n";
    const needIndent = options.needIndent ? options.needIndent : mode !== "arrow";
    const helpers = ast.helpers || [];
    const generator = createCodeGenerator(ast, {
      filename,
      breakLineCode,
      needIndent
    });
    generator.push(mode === "normal" ? `function __msg__ (ctx) {` : `(ctx) => {`);
    generator.indent(needIndent);
    if (helpers.length > 0) {
      generator.push(`const { ${join(helpers.map((s) => `${s}: _${s}`), ", ")} } = ctx`);
      generator.newline();
    }
    generator.push(`return `);
    generateNode(generator, ast);
    generator.deindent(needIndent);
    generator.push(`}`);
    delete ast.helpers;
    const { code, map } = generator.context();
    return {
      ast,
      code,
      map: map ? map.toJSON() : void 0
      // eslint-disable-line @typescript-eslint/no-explicit-any
    };
  };
  function baseCompile$1(source, options = {}) {
    const assignedOptions = assign({}, options);
    const jit = !!assignedOptions.jit;
    const enalbeMinify = !!assignedOptions.minify;
    const enambeOptimize = assignedOptions.optimize == null ? true : assignedOptions.optimize;
    const parser = createParser(assignedOptions);
    const ast = parser.parse(source);
    if (!jit) {
      transform(ast, assignedOptions);
      return generate(ast, assignedOptions);
    } else {
      enambeOptimize && optimize(ast);
      enalbeMinify && minify(ast);
      return { ast, code: "" };
    }
  }
  /*!
    * core-base v11.3.0
    * (c) 2026 kazuya kawaguchi
    * Released under the MIT License.
    */
  function initFeatureFlags$1() {
    if (typeof __INTLIFY_PROD_DEVTOOLS__ !== "boolean") {
      getGlobalThis().__INTLIFY_PROD_DEVTOOLS__ = false;
    }
    if (typeof __INTLIFY_DROP_MESSAGE_COMPILER__ !== "boolean") {
      getGlobalThis().__INTLIFY_DROP_MESSAGE_COMPILER__ = false;
    }
  }
  function isMessageAST(val) {
    return isObject(val) && resolveType(val) === 0 && (hasOwn(val, "b") || hasOwn(val, "body"));
  }
  const PROPS_BODY = ["b", "body"];
  function resolveBody(node) {
    return resolveProps(node, PROPS_BODY);
  }
  const PROPS_CASES = ["c", "cases"];
  function resolveCases(node) {
    return resolveProps(node, PROPS_CASES, []);
  }
  const PROPS_STATIC = ["s", "static"];
  function resolveStatic(node) {
    return resolveProps(node, PROPS_STATIC);
  }
  const PROPS_ITEMS = ["i", "items"];
  function resolveItems(node) {
    return resolveProps(node, PROPS_ITEMS, []);
  }
  const PROPS_TYPE = ["t", "type"];
  function resolveType(node) {
    return resolveProps(node, PROPS_TYPE);
  }
  const PROPS_VALUE = ["v", "value"];
  function resolveValue$1(node, type) {
    const resolved = resolveProps(node, PROPS_VALUE);
    if (resolved != null) {
      return resolved;
    } else {
      throw createUnhandleNodeError(type);
    }
  }
  const PROPS_MODIFIER = ["m", "modifier"];
  function resolveLinkedModifier(node) {
    return resolveProps(node, PROPS_MODIFIER);
  }
  const PROPS_KEY = ["k", "key"];
  function resolveLinkedKey(node) {
    const resolved = resolveProps(node, PROPS_KEY);
    if (resolved) {
      return resolved;
    } else {
      throw createUnhandleNodeError(
        6
        /* NodeTypes.Linked */
      );
    }
  }
  function resolveProps(node, props, defaultValue) {
    for (let i = 0; i < props.length; i++) {
      const prop = props[i];
      if (hasOwn(node, prop) && node[prop] != null) {
        return node[prop];
      }
    }
    return defaultValue;
  }
  const AST_NODE_PROPS_KEYS = [
    ...PROPS_BODY,
    ...PROPS_CASES,
    ...PROPS_STATIC,
    ...PROPS_ITEMS,
    ...PROPS_KEY,
    ...PROPS_MODIFIER,
    ...PROPS_VALUE,
    ...PROPS_TYPE
  ];
  function createUnhandleNodeError(type) {
    return new Error(`unhandled node type: ${type}`);
  }
  function format(ast) {
    const msg = (ctx) => formatParts(ctx, ast);
    return msg;
  }
  function formatParts(ctx, ast) {
    const body = resolveBody(ast);
    if (body == null) {
      throw createUnhandleNodeError(
        0
        /* NodeTypes.Resource */
      );
    }
    const type = resolveType(body);
    if (type === 1) {
      const plural = body;
      const cases = resolveCases(plural);
      return ctx.plural(cases.reduce((messages, c) => [
        ...messages,
        formatMessageParts(ctx, c)
      ], []));
    } else {
      return formatMessageParts(ctx, body);
    }
  }
  function formatMessageParts(ctx, node) {
    const static_ = resolveStatic(node);
    if (static_ != null) {
      return ctx.type === "text" ? static_ : ctx.normalize([static_]);
    } else {
      const messages = resolveItems(node).reduce((acm, c) => [...acm, formatMessagePart(ctx, c)], []);
      return ctx.normalize(messages);
    }
  }
  function formatMessagePart(ctx, node) {
    const type = resolveType(node);
    switch (type) {
      case 3: {
        return resolveValue$1(node, type);
      }
      case 9: {
        return resolveValue$1(node, type);
      }
      case 4: {
        const named = node;
        if (hasOwn(named, "k") && named.k) {
          return ctx.interpolate(ctx.named(named.k));
        }
        if (hasOwn(named, "key") && named.key) {
          return ctx.interpolate(ctx.named(named.key));
        }
        throw createUnhandleNodeError(type);
      }
      case 5: {
        const list = node;
        if (hasOwn(list, "i") && isNumber(list.i)) {
          return ctx.interpolate(ctx.list(list.i));
        }
        if (hasOwn(list, "index") && isNumber(list.index)) {
          return ctx.interpolate(ctx.list(list.index));
        }
        throw createUnhandleNodeError(type);
      }
      case 6: {
        const linked = node;
        const modifier = resolveLinkedModifier(linked);
        const key = resolveLinkedKey(linked);
        return ctx.linked(formatMessagePart(ctx, key), modifier ? formatMessagePart(ctx, modifier) : void 0, ctx.type);
      }
      case 7: {
        return resolveValue$1(node, type);
      }
      case 8: {
        return resolveValue$1(node, type);
      }
      default:
        throw new Error(`unhandled node on format message part: ${type}`);
    }
  }
  const defaultOnCacheKey = (message) => message;
  let compileCache = create();
  function baseCompile(message, options = {}) {
    let detectError = false;
    const onError = options.onError || defaultOnError;
    options.onError = (err) => {
      detectError = true;
      onError(err);
    };
    return { ...baseCompile$1(message, options), detectError };
  }
  // @__NO_SIDE_EFFECTS__
  function compile(message, context) {
    if (!__INTLIFY_DROP_MESSAGE_COMPILER__ && isString(message)) {
      isBoolean(context.warnHtmlMessage) ? context.warnHtmlMessage : true;
      const onCacheKey = context.onCacheKey || defaultOnCacheKey;
      const cacheKey = onCacheKey(message);
      const cached = compileCache[cacheKey];
      if (cached) {
        return cached;
      }
      const { ast, detectError } = baseCompile(message, {
        ...context,
        location: false,
        jit: true
      });
      const msg = format(ast);
      return !detectError ? compileCache[cacheKey] = msg : msg;
    } else {
      const cacheKey = message.cacheKey;
      if (cacheKey) {
        const cached = compileCache[cacheKey];
        if (cached) {
          return cached;
        }
        return compileCache[cacheKey] = format(message);
      } else {
        return format(message);
      }
    }
  }
  let devtools = null;
  function setDevToolsHook(hook) {
    devtools = hook;
  }
  function initI18nDevTools(i18n2, version2, meta) {
    devtools && devtools.emit("i18n:init", {
      timestamp: Date.now(),
      i18n: i18n2,
      version: version2,
      meta
    });
  }
  const translateDevTools = /* @__PURE__ */ createDevToolsHook("function:translate");
  function createDevToolsHook(hook) {
    return (payloads) => devtools && devtools.emit(hook, payloads);
  }
  const CoreErrorCodes = {
    INVALID_ARGUMENT: COMPILE_ERROR_CODES_EXTEND_POINT,
    // 17
    INVALID_DATE_ARGUMENT: 18,
    INVALID_ISO_DATE_ARGUMENT: 19,
    NOT_SUPPORT_LOCALE_PROMISE_VALUE: 21,
    NOT_SUPPORT_LOCALE_ASYNC_FUNCTION: 22,
    NOT_SUPPORT_LOCALE_TYPE: 23
  };
  const CORE_ERROR_CODES_EXTEND_POINT = 24;
  function createCoreError(code) {
    return createCompileError(code, null, void 0);
  }
  function getLocale(context, options) {
    return options.locale != null ? resolveLocale$1(options.locale) : resolveLocale$1(context.locale);
  }
  let _resolveLocale;
  function resolveLocale$1(locale) {
    if (isString(locale)) {
      return locale;
    } else {
      if (isFunction(locale)) {
        if (locale.resolvedOnce && _resolveLocale != null) {
          return _resolveLocale;
        } else if (locale.constructor.name === "Function") {
          const resolve = locale();
          if (isPromise(resolve)) {
            throw createCoreError(CoreErrorCodes.NOT_SUPPORT_LOCALE_PROMISE_VALUE);
          }
          return _resolveLocale = resolve;
        } else {
          throw createCoreError(CoreErrorCodes.NOT_SUPPORT_LOCALE_ASYNC_FUNCTION);
        }
      } else {
        throw createCoreError(CoreErrorCodes.NOT_SUPPORT_LOCALE_TYPE);
      }
    }
  }
  function fallbackWithSimple(ctx, fallback, start2) {
    return [.../* @__PURE__ */ new Set([
      start2,
      ...isArray(fallback) ? fallback : isObject(fallback) ? Object.keys(fallback) : isString(fallback) ? [fallback] : [start2]
    ])];
  }
  function fallbackWithLocaleChain(ctx, fallback, start2) {
    const startLocale = isString(start2) ? start2 : DEFAULT_LOCALE;
    const context = ctx;
    if (!context.__localeChainCache) {
      context.__localeChainCache = /* @__PURE__ */ new Map();
    }
    let chain = context.__localeChainCache.get(startLocale);
    if (!chain) {
      chain = [];
      let block = [start2];
      while (isArray(block)) {
        block = appendBlockToChain(chain, block, fallback);
      }
      const defaults = isArray(fallback) || !isPlainObject(fallback) ? fallback : fallback["default"] ? fallback["default"] : null;
      block = isString(defaults) ? [defaults] : defaults;
      if (isArray(block)) {
        appendBlockToChain(chain, block, false);
      }
      context.__localeChainCache.set(startLocale, chain);
    }
    return chain;
  }
  function appendBlockToChain(chain, block, blocks) {
    let follow = true;
    for (let i = 0; i < block.length && isBoolean(follow); i++) {
      const locale = block[i];
      if (isString(locale)) {
        follow = appendLocaleToChain(chain, block[i], blocks);
      }
    }
    return follow;
  }
  function appendLocaleToChain(chain, locale, blocks) {
    let follow;
    const tokens = locale.split("-");
    do {
      const target = tokens.join("-");
      follow = appendItemToChain(chain, target, blocks);
      tokens.splice(-1, 1);
    } while (tokens.length && follow === true);
    return follow;
  }
  function appendItemToChain(chain, target, blocks) {
    let follow = false;
    if (!chain.includes(target)) {
      follow = true;
      if (target) {
        follow = target[target.length - 1] !== "!";
        const locale = target.replace(/!/g, "");
        chain.push(locale);
        if ((isArray(blocks) || isPlainObject(blocks)) && blocks[locale]) {
          follow = blocks[locale];
        }
      }
    }
    return follow;
  }
  const pathStateMachine = [];
  pathStateMachine[
    0
    /* States.BEFORE_PATH */
  ] = {
    [
      "w"
      /* PathCharTypes.WORKSPACE */
    ]: [
      0
      /* States.BEFORE_PATH */
    ],
    [
      "i"
      /* PathCharTypes.IDENT */
    ]: [
      3,
      0
      /* Actions.APPEND */
    ],
    [
      "["
      /* PathCharTypes.LEFT_BRACKET */
    ]: [
      4
      /* States.IN_SUB_PATH */
    ],
    [
      "o"
      /* PathCharTypes.END_OF_FAIL */
    ]: [
      7
      /* States.AFTER_PATH */
    ]
  };
  pathStateMachine[
    1
    /* States.IN_PATH */
  ] = {
    [
      "w"
      /* PathCharTypes.WORKSPACE */
    ]: [
      1
      /* States.IN_PATH */
    ],
    [
      "."
      /* PathCharTypes.DOT */
    ]: [
      2
      /* States.BEFORE_IDENT */
    ],
    [
      "["
      /* PathCharTypes.LEFT_BRACKET */
    ]: [
      4
      /* States.IN_SUB_PATH */
    ],
    [
      "o"
      /* PathCharTypes.END_OF_FAIL */
    ]: [
      7
      /* States.AFTER_PATH */
    ]
  };
  pathStateMachine[
    2
    /* States.BEFORE_IDENT */
  ] = {
    [
      "w"
      /* PathCharTypes.WORKSPACE */
    ]: [
      2
      /* States.BEFORE_IDENT */
    ],
    [
      "i"
      /* PathCharTypes.IDENT */
    ]: [
      3,
      0
      /* Actions.APPEND */
    ],
    [
      "0"
      /* PathCharTypes.ZERO */
    ]: [
      3,
      0
      /* Actions.APPEND */
    ]
  };
  pathStateMachine[
    3
    /* States.IN_IDENT */
  ] = {
    [
      "i"
      /* PathCharTypes.IDENT */
    ]: [
      3,
      0
      /* Actions.APPEND */
    ],
    [
      "0"
      /* PathCharTypes.ZERO */
    ]: [
      3,
      0
      /* Actions.APPEND */
    ],
    [
      "w"
      /* PathCharTypes.WORKSPACE */
    ]: [
      1,
      1
      /* Actions.PUSH */
    ],
    [
      "."
      /* PathCharTypes.DOT */
    ]: [
      2,
      1
      /* Actions.PUSH */
    ],
    [
      "["
      /* PathCharTypes.LEFT_BRACKET */
    ]: [
      4,
      1
      /* Actions.PUSH */
    ],
    [
      "o"
      /* PathCharTypes.END_OF_FAIL */
    ]: [
      7,
      1
      /* Actions.PUSH */
    ]
  };
  pathStateMachine[
    4
    /* States.IN_SUB_PATH */
  ] = {
    [
      "'"
      /* PathCharTypes.SINGLE_QUOTE */
    ]: [
      5,
      0
      /* Actions.APPEND */
    ],
    [
      '"'
      /* PathCharTypes.DOUBLE_QUOTE */
    ]: [
      6,
      0
      /* Actions.APPEND */
    ],
    [
      "["
      /* PathCharTypes.LEFT_BRACKET */
    ]: [
      4,
      2
      /* Actions.INC_SUB_PATH_DEPTH */
    ],
    [
      "]"
      /* PathCharTypes.RIGHT_BRACKET */
    ]: [
      1,
      3
      /* Actions.PUSH_SUB_PATH */
    ],
    [
      "o"
      /* PathCharTypes.END_OF_FAIL */
    ]: 8,
    [
      "l"
      /* PathCharTypes.ELSE */
    ]: [
      4,
      0
      /* Actions.APPEND */
    ]
  };
  pathStateMachine[
    5
    /* States.IN_SINGLE_QUOTE */
  ] = {
    [
      "'"
      /* PathCharTypes.SINGLE_QUOTE */
    ]: [
      4,
      0
      /* Actions.APPEND */
    ],
    [
      "o"
      /* PathCharTypes.END_OF_FAIL */
    ]: 8,
    [
      "l"
      /* PathCharTypes.ELSE */
    ]: [
      5,
      0
      /* Actions.APPEND */
    ]
  };
  pathStateMachine[
    6
    /* States.IN_DOUBLE_QUOTE */
  ] = {
    [
      '"'
      /* PathCharTypes.DOUBLE_QUOTE */
    ]: [
      4,
      0
      /* Actions.APPEND */
    ],
    [
      "o"
      /* PathCharTypes.END_OF_FAIL */
    ]: 8,
    [
      "l"
      /* PathCharTypes.ELSE */
    ]: [
      6,
      0
      /* Actions.APPEND */
    ]
  };
  const literalValueRE = /^\s?(?:true|false|-?[\d.]+|'[^']*'|"[^"]*")\s?$/;
  function isLiteral(exp) {
    return literalValueRE.test(exp);
  }
  function stripQuotes(str) {
    const a = str.charCodeAt(0);
    const b = str.charCodeAt(str.length - 1);
    return a === b && (a === 34 || a === 39) ? str.slice(1, -1) : str;
  }
  function getPathCharType(ch) {
    if (ch === void 0 || ch === null) {
      return "o";
    }
    const code = ch.charCodeAt(0);
    switch (code) {
      case 91:
      // [
      case 93:
      // ]
      case 46:
      // .
      case 34:
      // "
      case 39:
        return ch;
      case 95:
      // _
      case 36:
      // $
      case 45:
        return "i";
      case 9:
      // Tab (HT)
      case 10:
      // Newline (LF)
      case 13:
      // Return (CR)
      case 160:
      // No-break space (NBSP)
      case 65279:
      // Byte Order Mark (BOM)
      case 8232:
      // Line Separator (LS)
      case 8233:
        return "w";
    }
    return "i";
  }
  function formatSubPath(path) {
    const trimmed = path.trim();
    if (path.charAt(0) === "0" && isNaN(parseInt(path))) {
      return false;
    }
    return isLiteral(trimmed) ? stripQuotes(trimmed) : "*" + trimmed;
  }
  function parse(path) {
    const keys = [];
    let index = -1;
    let mode = 0;
    let subPathDepth = 0;
    let c;
    let key;
    let newChar;
    let type;
    let transition;
    let action;
    let typeMap;
    const actions = [];
    actions[
      0
      /* Actions.APPEND */
    ] = () => {
      if (key === void 0) {
        key = newChar;
      } else {
        key += newChar;
      }
    };
    actions[
      1
      /* Actions.PUSH */
    ] = () => {
      if (key !== void 0) {
        keys.push(key);
        key = void 0;
      }
    };
    actions[
      2
      /* Actions.INC_SUB_PATH_DEPTH */
    ] = () => {
      actions[
        0
        /* Actions.APPEND */
      ]();
      subPathDepth++;
    };
    actions[
      3
      /* Actions.PUSH_SUB_PATH */
    ] = () => {
      if (subPathDepth > 0) {
        subPathDepth--;
        mode = 4;
        actions[
          0
          /* Actions.APPEND */
        ]();
      } else {
        subPathDepth = 0;
        if (key === void 0) {
          return false;
        }
        key = formatSubPath(key);
        if (key === false) {
          return false;
        } else {
          actions[
            1
            /* Actions.PUSH */
          ]();
        }
      }
    };
    function maybeUnescapeQuote() {
      const nextChar = path[index + 1];
      if (mode === 5 && nextChar === "'" || mode === 6 && nextChar === '"') {
        index++;
        newChar = "\\" + nextChar;
        actions[
          0
          /* Actions.APPEND */
        ]();
        return true;
      }
    }
    while (mode !== null) {
      index++;
      c = path[index];
      if (c === "\\" && maybeUnescapeQuote()) {
        continue;
      }
      type = getPathCharType(c);
      typeMap = pathStateMachine[mode];
      transition = typeMap[type] || typeMap[
        "l"
        /* PathCharTypes.ELSE */
      ] || 8;
      if (transition === 8) {
        return;
      }
      mode = transition[0];
      if (transition[1] !== void 0) {
        action = actions[transition[1]];
        if (action) {
          newChar = c;
          if (action() === false) {
            return;
          }
        }
      }
      if (mode === 7) {
        return keys;
      }
    }
  }
  const cache = /* @__PURE__ */ new Map();
  function resolveWithKeyValue(obj, path) {
    return isObject(obj) ? obj[path] : null;
  }
  function resolveValue(obj, path) {
    if (!isObject(obj)) {
      return null;
    }
    let hit = cache.get(path);
    if (!hit) {
      hit = parse(path);
      if (hit) {
        cache.set(path, hit);
      }
    }
    if (!hit) {
      return null;
    }
    const len = hit.length;
    let last = obj;
    let i = 0;
    while (i < len) {
      const key = hit[i];
      if (AST_NODE_PROPS_KEYS.includes(key) && isMessageAST(last)) {
        return null;
      }
      if (!isObject(last)) {
        return null;
      }
      if (!hasOwn(last, key)) {
        return null;
      }
      const val = last[key];
      if (val === void 0) {
        return null;
      }
      if (isFunction(last)) {
        return null;
      }
      last = val;
      i++;
    }
    return last;
  }
  const VERSION$1 = "11.3.0";
  const NOT_REOSLVED = -1;
  const DEFAULT_LOCALE = "en-US";
  const MISSING_RESOLVE_VALUE = "";
  const capitalize = (str) => `${str.charAt(0).toLocaleUpperCase()}${str.substr(1)}`;
  function getDefaultLinkedModifiers() {
    return {
      upper: (val, type) => {
        return type === "text" && isString(val) ? val.toUpperCase() : type === "vnode" && isObject(val) && "__v_isVNode" in val ? val.children.toUpperCase() : val;
      },
      lower: (val, type) => {
        return type === "text" && isString(val) ? val.toLowerCase() : type === "vnode" && isObject(val) && "__v_isVNode" in val ? val.children.toLowerCase() : val;
      },
      capitalize: (val, type) => {
        return type === "text" && isString(val) ? capitalize(val) : type === "vnode" && isObject(val) && "__v_isVNode" in val ? capitalize(val.children) : val;
      }
    };
  }
  let _compiler;
  function registerMessageCompiler(compiler) {
    _compiler = compiler;
  }
  let _resolver;
  function registerMessageResolver(resolver) {
    _resolver = resolver;
  }
  let _fallbacker;
  function registerLocaleFallbacker(fallbacker) {
    _fallbacker = fallbacker;
  }
  let _additionalMeta = null;
  const setAdditionalMeta = /* @__NO_SIDE_EFFECTS__ */ (meta) => {
    _additionalMeta = meta;
  };
  const getAdditionalMeta = /* @__NO_SIDE_EFFECTS__ */ () => _additionalMeta;
  let _fallbackContext = null;
  const setFallbackContext = (context) => {
    _fallbackContext = context;
  };
  const getFallbackContext = () => _fallbackContext;
  let _cid = 0;
  function createCoreContext(options = {}) {
    const onWarn = isFunction(options.onWarn) ? options.onWarn : warn;
    const version2 = isString(options.version) ? options.version : VERSION$1;
    const locale = isString(options.locale) || isFunction(options.locale) ? options.locale : DEFAULT_LOCALE;
    const _locale = isFunction(locale) ? DEFAULT_LOCALE : locale;
    const fallbackLocale = isArray(options.fallbackLocale) || isPlainObject(options.fallbackLocale) || isString(options.fallbackLocale) || options.fallbackLocale === false ? options.fallbackLocale : _locale;
    const messages = isPlainObject(options.messages) ? options.messages : createResources(_locale);
    const datetimeFormats = isPlainObject(options.datetimeFormats) ? options.datetimeFormats : createResources(_locale);
    const numberFormats = isPlainObject(options.numberFormats) ? options.numberFormats : createResources(_locale);
    const modifiers = assign(create(), options.modifiers, getDefaultLinkedModifiers());
    const pluralRules = options.pluralRules || create();
    const missing = isFunction(options.missing) ? options.missing : null;
    const missingWarn = isBoolean(options.missingWarn) || isRegExp(options.missingWarn) ? options.missingWarn : true;
    const fallbackWarn = isBoolean(options.fallbackWarn) || isRegExp(options.fallbackWarn) ? options.fallbackWarn : true;
    const fallbackFormat = !!options.fallbackFormat;
    const unresolving = !!options.unresolving;
    const postTranslation = isFunction(options.postTranslation) ? options.postTranslation : null;
    const processor = isPlainObject(options.processor) ? options.processor : null;
    const warnHtmlMessage = isBoolean(options.warnHtmlMessage) ? options.warnHtmlMessage : true;
    const escapeParameter = !!options.escapeParameter;
    const messageCompiler = isFunction(options.messageCompiler) ? options.messageCompiler : _compiler;
    const messageResolver = isFunction(options.messageResolver) ? options.messageResolver : _resolver || resolveWithKeyValue;
    const localeFallbacker = isFunction(options.localeFallbacker) ? options.localeFallbacker : _fallbacker || fallbackWithSimple;
    const fallbackContext = isObject(options.fallbackContext) ? options.fallbackContext : void 0;
    const internalOptions = options;
    const __datetimeFormatters = isObject(internalOptions.__datetimeFormatters) ? internalOptions.__datetimeFormatters : /* @__PURE__ */ new Map();
    const __numberFormatters = isObject(internalOptions.__numberFormatters) ? internalOptions.__numberFormatters : /* @__PURE__ */ new Map();
    const __meta = isObject(internalOptions.__meta) ? internalOptions.__meta : {};
    _cid++;
    const context = {
      version: version2,
      cid: _cid,
      locale,
      fallbackLocale,
      messages,
      modifiers,
      pluralRules,
      missing,
      missingWarn,
      fallbackWarn,
      fallbackFormat,
      unresolving,
      postTranslation,
      processor,
      warnHtmlMessage,
      escapeParameter,
      messageCompiler,
      messageResolver,
      localeFallbacker,
      fallbackContext,
      onWarn,
      __meta
    };
    {
      context.datetimeFormats = datetimeFormats;
      context.numberFormats = numberFormats;
      context.__datetimeFormatters = __datetimeFormatters;
      context.__numberFormatters = __numberFormatters;
    }
    if (__INTLIFY_PROD_DEVTOOLS__) {
      initI18nDevTools(context, version2, __meta);
    }
    return context;
  }
  const createResources = (locale) => ({ [locale]: create() });
  function handleMissing(context, key, locale, missingWarn, type) {
    const { missing, onWarn } = context;
    if (missing !== null) {
      const ret = missing(context, locale, key, type);
      return isString(ret) ? ret : key;
    } else {
      return key;
    }
  }
  function updateFallbackLocale(ctx, locale, fallback) {
    const context = ctx;
    context.__localeChainCache = /* @__PURE__ */ new Map();
    ctx.localeFallbacker(ctx, fallback, locale);
  }
  function isAlmostSameLocale(locale, compareLocale) {
    if (locale === compareLocale)
      return false;
    return locale.split("-")[0] === compareLocale.split("-")[0];
  }
  function isImplicitFallback(targetLocale, locales) {
    const index = locales.indexOf(targetLocale);
    if (index === -1) {
      return false;
    }
    for (let i = index + 1; i < locales.length; i++) {
      if (isAlmostSameLocale(targetLocale, locales[i])) {
        return true;
      }
    }
    return false;
  }
  function datetime(context, ...args) {
    const { datetimeFormats, unresolving, fallbackLocale, onWarn, localeFallbacker } = context;
    const { __datetimeFormatters } = context;
    if (!isString(args[0]) && !isDate(args[0]) && !isNumber(args[0])) {
      return MISSING_RESOLVE_VALUE;
    }
    const [key, value, options, overrides] = parseDateTimeArgs(...args);
    const missingWarn = isBoolean(options.missingWarn) ? options.missingWarn : context.missingWarn;
    isBoolean(options.fallbackWarn) ? options.fallbackWarn : context.fallbackWarn;
    const part = !!options.part;
    const locale = getLocale(context, options);
    const locales = localeFallbacker(
      context,
      // eslint-disable-line @typescript-eslint/no-explicit-any
      fallbackLocale,
      locale
    );
    if (!isString(key) || key === "") {
      return new Intl.DateTimeFormat(locale.replace(/!/g, ""), overrides).format(value);
    }
    let datetimeFormat = {};
    let targetLocale;
    let format2 = null;
    const type = "datetime format";
    for (let i = 0; i < locales.length; i++) {
      targetLocale = locales[i];
      datetimeFormat = datetimeFormats[targetLocale] || {};
      format2 = datetimeFormat[key];
      if (isPlainObject(format2))
        break;
      handleMissing(context, key, targetLocale, missingWarn, type);
    }
    if (!isPlainObject(format2) || !isString(targetLocale)) {
      return unresolving ? NOT_REOSLVED : key;
    }
    let id2 = `${targetLocale}__${key}`;
    if (!isEmptyObject(overrides)) {
      id2 = `${id2}__${JSON.stringify(overrides)}`;
    }
    let formatter = __datetimeFormatters.get(id2);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat(targetLocale, assign({}, format2, overrides));
      __datetimeFormatters.set(id2, formatter);
    }
    return !part ? formatter.format(value) : formatter.formatToParts(value);
  }
  const DATETIME_FORMAT_OPTIONS_KEYS = [
    "localeMatcher",
    "weekday",
    "era",
    "year",
    "month",
    "day",
    "hour",
    "minute",
    "second",
    "timeZoneName",
    "formatMatcher",
    "hour12",
    "timeZone",
    "dateStyle",
    "timeStyle",
    "calendar",
    "dayPeriod",
    "numberingSystem",
    "hourCycle",
    "fractionalSecondDigits"
  ];
  function parseDateTimeArgs(...args) {
    const [arg1, arg2, arg3, arg4] = args;
    const options = create();
    let overrides = create();
    let value;
    if (isString(arg1)) {
      const matches = arg1.match(/(\d{4}-\d{2}-\d{2})(T|\s)?(.*)/);
      if (!matches) {
        throw createCoreError(CoreErrorCodes.INVALID_ISO_DATE_ARGUMENT);
      }
      const dateTime = matches[3] ? matches[3].trim().startsWith("T") ? `${matches[1].trim()}${matches[3].trim()}` : `${matches[1].trim()}T${matches[3].trim()}` : matches[1].trim();
      value = new Date(dateTime);
      try {
        value.toISOString();
      } catch {
        throw createCoreError(CoreErrorCodes.INVALID_ISO_DATE_ARGUMENT);
      }
    } else if (isDate(arg1)) {
      if (isNaN(arg1.getTime())) {
        throw createCoreError(CoreErrorCodes.INVALID_DATE_ARGUMENT);
      }
      value = arg1;
    } else if (isNumber(arg1)) {
      value = arg1;
    } else {
      throw createCoreError(CoreErrorCodes.INVALID_ARGUMENT);
    }
    if (isString(arg2)) {
      options.key = arg2;
    } else if (isPlainObject(arg2)) {
      Object.keys(arg2).forEach((key) => {
        if (DATETIME_FORMAT_OPTIONS_KEYS.includes(key)) {
          overrides[key] = arg2[key];
        } else {
          options[key] = arg2[key];
        }
      });
    }
    if (isString(arg3)) {
      options.locale = arg3;
    } else if (isPlainObject(arg3)) {
      overrides = arg3;
    }
    if (isPlainObject(arg4)) {
      overrides = arg4;
    }
    return [options.key || "", value, options, overrides];
  }
  function clearDateTimeFormat(ctx, locale, format2) {
    const context = ctx;
    for (const key in format2) {
      const id2 = `${locale}__${key}`;
      if (!context.__datetimeFormatters.has(id2)) {
        continue;
      }
      context.__datetimeFormatters.delete(id2);
    }
  }
  function number(context, ...args) {
    const { numberFormats, unresolving, fallbackLocale, onWarn, localeFallbacker } = context;
    const { __numberFormatters } = context;
    if (!isNumber(args[0])) {
      return MISSING_RESOLVE_VALUE;
    }
    const [key, value, options, overrides] = parseNumberArgs(...args);
    const missingWarn = isBoolean(options.missingWarn) ? options.missingWarn : context.missingWarn;
    isBoolean(options.fallbackWarn) ? options.fallbackWarn : context.fallbackWarn;
    const part = !!options.part;
    const locale = getLocale(context, options);
    const locales = localeFallbacker(
      context,
      // eslint-disable-line @typescript-eslint/no-explicit-any
      fallbackLocale,
      locale
    );
    if (!isString(key) || key === "") {
      return new Intl.NumberFormat(locale.replace(/!/g, ""), overrides).format(value);
    }
    let numberFormat = {};
    let targetLocale;
    let format2 = null;
    const type = "number format";
    for (let i = 0; i < locales.length; i++) {
      targetLocale = locales[i];
      numberFormat = numberFormats[targetLocale] || {};
      format2 = numberFormat[key];
      if (isPlainObject(format2))
        break;
      handleMissing(context, key, targetLocale, missingWarn, type);
    }
    if (!isPlainObject(format2) || !isString(targetLocale)) {
      return unresolving ? NOT_REOSLVED : key;
    }
    let id2 = `${targetLocale}__${key}`;
    if (!isEmptyObject(overrides)) {
      id2 = `${id2}__${JSON.stringify(overrides)}`;
    }
    let formatter = __numberFormatters.get(id2);
    if (!formatter) {
      formatter = new Intl.NumberFormat(targetLocale, assign({}, format2, overrides));
      __numberFormatters.set(id2, formatter);
    }
    return !part ? formatter.format(value) : formatter.formatToParts(value);
  }
  const NUMBER_FORMAT_OPTIONS_KEYS = [
    "localeMatcher",
    "style",
    "currency",
    "currencyDisplay",
    "currencySign",
    "useGrouping",
    "minimumIntegerDigits",
    "minimumFractionDigits",
    "maximumFractionDigits",
    "minimumSignificantDigits",
    "maximumSignificantDigits",
    "compactDisplay",
    "notation",
    "signDisplay",
    "unit",
    "unitDisplay",
    "roundingMode",
    "roundingPriority",
    "roundingIncrement",
    "trailingZeroDisplay"
  ];
  function parseNumberArgs(...args) {
    const [arg1, arg2, arg3, arg4] = args;
    const options = create();
    let overrides = create();
    if (!isNumber(arg1)) {
      throw createCoreError(CoreErrorCodes.INVALID_ARGUMENT);
    }
    const value = arg1;
    if (isString(arg2)) {
      options.key = arg2;
    } else if (isPlainObject(arg2)) {
      Object.keys(arg2).forEach((key) => {
        if (NUMBER_FORMAT_OPTIONS_KEYS.includes(key)) {
          overrides[key] = arg2[key];
        } else {
          options[key] = arg2[key];
        }
      });
    }
    if (isString(arg3)) {
      options.locale = arg3;
    } else if (isPlainObject(arg3)) {
      overrides = arg3;
    }
    if (isPlainObject(arg4)) {
      overrides = arg4;
    }
    return [options.key || "", value, options, overrides];
  }
  function clearNumberFormat(ctx, locale, format2) {
    const context = ctx;
    for (const key in format2) {
      const id2 = `${locale}__${key}`;
      if (!context.__numberFormatters.has(id2)) {
        continue;
      }
      context.__numberFormatters.delete(id2);
    }
  }
  const DEFAULT_MODIFIER = (str) => str;
  const DEFAULT_MESSAGE = (ctx) => "";
  const DEFAULT_MESSAGE_DATA_TYPE = "text";
  const DEFAULT_NORMALIZE = (values) => values.length === 0 ? "" : join(values);
  const DEFAULT_INTERPOLATE = toDisplayString;
  function pluralDefault(choice, choicesLength) {
    choice = Math.abs(choice);
    if (choicesLength === 2) {
      return choice === 1 ? 0 : 1;
    }
    return Math.min(choice, 2);
  }
  function getPluralIndex(options) {
    var _a, _b;
    const index = isNumber(options.pluralIndex) ? options.pluralIndex : -1;
    return isNumber((_a = options.named) == null ? void 0 : _a.count) ? options.named.count : isNumber((_b = options.named) == null ? void 0 : _b.n) ? options.named.n : index;
  }
  function createMessageContext(options = {}) {
    var _a, _b, _c, _d;
    const locale = options.locale;
    const pluralIndex = getPluralIndex(options);
    const pluralRule = isString(locale) && isFunction((_a = options.pluralRules) == null ? void 0 : _a[locale]) ? options.pluralRules[locale] : pluralDefault;
    const orgPluralRule = pluralRule === pluralDefault ? void 0 : pluralDefault;
    const plural = (messages) => messages[pluralRule(pluralIndex, messages.length, orgPluralRule)];
    const _list = options.list || [];
    const list = (index) => _list[index];
    const _named = options.named || create();
    if (isNumber(options.pluralIndex)) {
      _named.count || (_named.count = options.pluralIndex);
      _named.n || (_named.n = options.pluralIndex);
    }
    const named = (key) => _named[key];
    function message(key, useLinked) {
      const msg = isFunction(options.messages) ? options.messages(key, !!useLinked) : isObject(options.messages) ? options.messages[key] : false;
      return !msg ? options.parent ? options.parent.message(key) : DEFAULT_MESSAGE : msg;
    }
    const _modifier = (name) => options.modifiers ? options.modifiers[name] : DEFAULT_MODIFIER;
    const normalize = isFunction((_b = options.processor) == null ? void 0 : _b.normalize) ? options.processor.normalize : DEFAULT_NORMALIZE;
    const interpolate = isFunction((_c = options.processor) == null ? void 0 : _c.interpolate) ? options.processor.interpolate : DEFAULT_INTERPOLATE;
    const type = isString((_d = options.processor) == null ? void 0 : _d.type) ? options.processor.type : DEFAULT_MESSAGE_DATA_TYPE;
    const linked = (key, ...args) => {
      const [arg1, arg2] = args;
      let type2 = "text";
      let modifier = "";
      if (args.length === 1) {
        if (isObject(arg1)) {
          modifier = arg1.modifier || modifier;
          type2 = arg1.type || type2;
        } else if (isString(arg1)) {
          modifier = arg1 || modifier;
        }
      } else if (args.length === 2) {
        if (isString(arg1)) {
          modifier = arg1 || modifier;
        }
        if (isString(arg2)) {
          type2 = arg2 || type2;
        }
      }
      const ret = message(key, true)(ctx);
      const resolved = ret === "" || ret === void 0 ? key : ret;
      const msg = (
        // The message in vnode resolved with linked are returned as an array by processor.nomalize
        type2 === "vnode" && isArray(resolved) && modifier ? resolved[0] : resolved
      );
      return modifier ? _modifier(modifier)(msg, type2) : msg;
    };
    const ctx = {
      [
        "list"
        /* HelperNameMap.LIST */
      ]: list,
      [
        "named"
        /* HelperNameMap.NAMED */
      ]: named,
      [
        "plural"
        /* HelperNameMap.PLURAL */
      ]: plural,
      [
        "linked"
        /* HelperNameMap.LINKED */
      ]: linked,
      [
        "message"
        /* HelperNameMap.MESSAGE */
      ]: message,
      [
        "type"
        /* HelperNameMap.TYPE */
      ]: type,
      [
        "interpolate"
        /* HelperNameMap.INTERPOLATE */
      ]: interpolate,
      [
        "normalize"
        /* HelperNameMap.NORMALIZE */
      ]: normalize,
      [
        "values"
        /* HelperNameMap.VALUES */
      ]: assign(create(), _list, _named)
    };
    return ctx;
  }
  const NOOP_MESSAGE_FUNCTION = () => "";
  const isMessageFunction = (val) => isFunction(val);
  function translate(context, ...args) {
    const { fallbackFormat, postTranslation, unresolving, messageCompiler, fallbackLocale, messages } = context;
    const [key, options] = parseTranslateArgs(...args);
    const missingWarn = isBoolean(options.missingWarn) ? options.missingWarn : context.missingWarn;
    const fallbackWarn = isBoolean(options.fallbackWarn) ? options.fallbackWarn : context.fallbackWarn;
    const escapeParameter = isBoolean(options.escapeParameter) ? options.escapeParameter : context.escapeParameter;
    const resolvedMessage = !!options.resolvedMessage;
    const defaultMsgOrKey = isString(options.default) || isBoolean(options.default) ? !isBoolean(options.default) ? options.default : !messageCompiler ? () => key : key : fallbackFormat ? !messageCompiler ? () => key : key : null;
    const enableDefaultMsg = fallbackFormat || defaultMsgOrKey != null && (isString(defaultMsgOrKey) || isFunction(defaultMsgOrKey));
    const locale = getLocale(context, options);
    escapeParameter && escapeParams(options);
    let [formatScope, targetLocale, message] = !resolvedMessage ? resolveMessageFormat(context, key, locale, fallbackLocale, fallbackWarn, missingWarn) : [
      key,
      locale,
      messages[locale] || create()
    ];
    let format2 = formatScope;
    let cacheBaseKey = key;
    if (!resolvedMessage && !(isString(format2) || isMessageAST(format2) || isMessageFunction(format2))) {
      if (enableDefaultMsg) {
        format2 = defaultMsgOrKey;
        cacheBaseKey = format2;
      }
    }
    if (!resolvedMessage && (!(isString(format2) || isMessageAST(format2) || isMessageFunction(format2)) || !isString(targetLocale))) {
      return unresolving ? NOT_REOSLVED : key;
    }
    let occurred = false;
    const onError = () => {
      occurred = true;
    };
    const msg = !isMessageFunction(format2) ? compileMessageFormat(context, key, targetLocale, format2, cacheBaseKey, onError) : format2;
    if (occurred) {
      return format2;
    }
    const ctxOptions = getMessageContextOptions(context, targetLocale, message, options);
    const msgContext = createMessageContext(ctxOptions);
    const messaged = evaluateMessage(context, msg, msgContext);
    let ret = postTranslation ? postTranslation(messaged, key) : messaged;
    if (escapeParameter && isString(ret)) {
      ret = sanitizeTranslatedHtml(ret);
    }
    if (__INTLIFY_PROD_DEVTOOLS__) {
      const payloads = {
        timestamp: Date.now(),
        key: isString(key) ? key : isMessageFunction(format2) ? format2.key : "",
        locale: targetLocale || (isMessageFunction(format2) ? format2.locale : ""),
        format: isString(format2) ? format2 : isMessageFunction(format2) ? format2.source : "",
        message: ret
      };
      payloads.meta = assign({}, context.__meta, /* @__PURE__ */ getAdditionalMeta() || {});
      translateDevTools(payloads);
    }
    return ret;
  }
  function escapeParams(options) {
    if (isArray(options.list)) {
      options.list = options.list.map((item) => isString(item) ? escapeHtml(item) : item);
    } else if (isObject(options.named)) {
      Object.keys(options.named).forEach((key) => {
        if (isString(options.named[key])) {
          options.named[key] = escapeHtml(options.named[key]);
        }
      });
    }
  }
  function resolveMessageFormat(context, key, locale, fallbackLocale, fallbackWarn, missingWarn) {
    const { messages, onWarn, messageResolver: resolveValue2, localeFallbacker } = context;
    const locales = localeFallbacker(context, fallbackLocale, locale);
    let message = create();
    let targetLocale;
    let format2 = null;
    const type = "translate";
    for (let i = 0; i < locales.length; i++) {
      targetLocale = locales[i];
      message = messages[targetLocale] || create();
      if ((format2 = resolveValue2(message, key)) === null) {
        format2 = message[key];
      }
      if (isString(format2) || isMessageAST(format2) || isMessageFunction(format2)) {
        break;
      }
      if (!isImplicitFallback(targetLocale, locales)) {
        const missingRet = handleMissing(
          context,
          // eslint-disable-line @typescript-eslint/no-explicit-any
          key,
          targetLocale,
          missingWarn,
          type
        );
        if (missingRet !== key) {
          format2 = missingRet;
        }
      }
    }
    return [format2, targetLocale, message];
  }
  function compileMessageFormat(context, key, targetLocale, format2, cacheBaseKey, onError) {
    const { messageCompiler, warnHtmlMessage } = context;
    if (isMessageFunction(format2)) {
      const msg2 = format2;
      msg2.locale = msg2.locale || targetLocale;
      msg2.key = msg2.key || key;
      return msg2;
    }
    if (messageCompiler == null) {
      const msg2 = () => format2;
      msg2.locale = targetLocale;
      msg2.key = key;
      return msg2;
    }
    const msg = messageCompiler(format2, getCompileContext(context, targetLocale, cacheBaseKey, format2, warnHtmlMessage, onError));
    msg.locale = targetLocale;
    msg.key = key;
    msg.source = format2;
    return msg;
  }
  function evaluateMessage(context, msg, msgCtx) {
    const messaged = msg(msgCtx);
    return messaged;
  }
  function parseTranslateArgs(...args) {
    const [arg1, arg2, arg3] = args;
    const options = create();
    if (!isString(arg1) && !isNumber(arg1) && !isMessageFunction(arg1) && !isMessageAST(arg1)) {
      throw createCoreError(CoreErrorCodes.INVALID_ARGUMENT);
    }
    const key = isNumber(arg1) ? String(arg1) : isMessageFunction(arg1) ? arg1 : arg1;
    if (isNumber(arg2)) {
      options.plural = arg2;
    } else if (isString(arg2)) {
      options.default = arg2;
    } else if (isPlainObject(arg2) && !isEmptyObject(arg2)) {
      options.named = arg2;
    } else if (isArray(arg2)) {
      options.list = arg2;
    }
    if (isNumber(arg3)) {
      options.plural = arg3;
    } else if (isString(arg3)) {
      options.default = arg3;
    } else if (isPlainObject(arg3)) {
      assign(options, arg3);
    }
    return [key, options];
  }
  function getCompileContext(context, locale, key, source, warnHtmlMessage, onError) {
    return {
      locale,
      key,
      warnHtmlMessage,
      onError: (err) => {
        onError && onError(err);
        throw err;
      },
      onCacheKey: (source2) => generateFormatCacheKey(locale, key, source2)
    };
  }
  function getMessageContextOptions(context, locale, message, options) {
    const { modifiers, pluralRules, messageResolver: resolveValue2, fallbackLocale, fallbackWarn, missingWarn, fallbackContext } = context;
    const resolveMessage = (key, useLinked) => {
      let val = resolveValue2(message, key);
      if (val == null && (fallbackContext || useLinked)) {
        const [, , message2] = resolveMessageFormat(
          fallbackContext || context,
          // NOTE: if has fallbackContext, fallback to root, else if use linked, fallback to local context
          key,
          locale,
          fallbackLocale,
          fallbackWarn,
          missingWarn
        );
        val = resolveValue2(message2, key);
      }
      if (isString(val) || isMessageAST(val)) {
        let occurred = false;
        const onError = () => {
          occurred = true;
        };
        const msg = compileMessageFormat(context, key, locale, val, key, onError);
        return !occurred ? msg : NOOP_MESSAGE_FUNCTION;
      } else if (isMessageFunction(val)) {
        return val;
      } else {
        return NOOP_MESSAGE_FUNCTION;
      }
    };
    const ctxOptions = {
      locale,
      modifiers,
      pluralRules,
      messages: resolveMessage
    };
    if (context.processor) {
      ctxOptions.processor = context.processor;
    }
    if (options.list) {
      ctxOptions.list = options.list;
    }
    if (options.named) {
      ctxOptions.named = options.named;
    }
    if (isNumber(options.plural)) {
      ctxOptions.pluralIndex = options.plural;
    }
    return ctxOptions;
  }
  {
    initFeatureFlags$1();
  }
  /*!
    * vue-i18n v11.3.0
    * (c) 2026 kazuya kawaguchi
    * Released under the MIT License.
    */
  const VERSION = "11.3.0";
  function initFeatureFlags() {
    if (typeof __VUE_I18N_FULL_INSTALL__ !== "boolean") {
      getGlobalThis().__VUE_I18N_FULL_INSTALL__ = true;
    }
    if (typeof __VUE_I18N_LEGACY_API__ !== "boolean") {
      getGlobalThis().__VUE_I18N_LEGACY_API__ = true;
    }
    if (typeof __INTLIFY_DROP_MESSAGE_COMPILER__ !== "boolean") {
      getGlobalThis().__INTLIFY_DROP_MESSAGE_COMPILER__ = false;
    }
    if (typeof __INTLIFY_PROD_DEVTOOLS__ !== "boolean") {
      getGlobalThis().__INTLIFY_PROD_DEVTOOLS__ = false;
    }
  }
  const I18nErrorCodes = {
    // composer module errors
    UNEXPECTED_RETURN_TYPE: CORE_ERROR_CODES_EXTEND_POINT,
    // 24
    // legacy module errors
    INVALID_ARGUMENT: 25,
    // i18n module errors
    MUST_BE_CALL_SETUP_TOP: 26,
    NOT_INSTALLED: 27,
    // directive module errors
    REQUIRED_VALUE: 28,
    INVALID_VALUE: 29,
    NOT_INSTALLED_WITH_PROVIDE: 31,
    // unexpected error
    UNEXPECTED_ERROR: 32
  };
  function createI18nError(code, ...args) {
    return createCompileError(code, null, void 0);
  }
  const TranslateVNodeSymbol = /* @__PURE__ */ makeSymbol("__translateVNode");
  const DatetimePartsSymbol = /* @__PURE__ */ makeSymbol("__datetimeParts");
  const NumberPartsSymbol = /* @__PURE__ */ makeSymbol("__numberParts");
  const SetPluralRulesSymbol = makeSymbol("__setPluralRules");
  const InejctWithOptionSymbol = /* @__PURE__ */ makeSymbol("__injectWithOption");
  const DisposeSymbol = /* @__PURE__ */ makeSymbol("__dispose");
  function handleFlatJson(obj) {
    if (!isObject(obj)) {
      return obj;
    }
    if (isMessageAST(obj)) {
      return obj;
    }
    for (const key in obj) {
      if (!hasOwn(obj, key)) {
        continue;
      }
      if (!key.includes(".")) {
        if (isObject(obj[key])) {
          handleFlatJson(obj[key]);
        }
      } else {
        const subKeys = key.split(".");
        const lastIndex = subKeys.length - 1;
        let currentObj = obj;
        let hasStringValue = false;
        for (let i = 0; i < lastIndex; i++) {
          if (subKeys[i] === "__proto__") {
            throw new Error(`unsafe key: ${subKeys[i]}`);
          }
          if (!(subKeys[i] in currentObj)) {
            currentObj[subKeys[i]] = create();
          }
          if (!isObject(currentObj[subKeys[i]])) {
            hasStringValue = true;
            break;
          }
          currentObj = currentObj[subKeys[i]];
        }
        if (!hasStringValue) {
          if (!isMessageAST(currentObj)) {
            currentObj[subKeys[lastIndex]] = obj[key];
            delete obj[key];
          } else {
            if (!AST_NODE_PROPS_KEYS.includes(subKeys[lastIndex])) {
              delete obj[key];
            }
          }
        }
        if (!isMessageAST(currentObj)) {
          const target = currentObj[subKeys[lastIndex]];
          if (isObject(target)) {
            handleFlatJson(target);
          }
        }
      }
    }
    return obj;
  }
  function getLocaleMessages(locale, options) {
    const { messages, __i18n, messageResolver, flatJson } = options;
    const ret = isPlainObject(messages) ? messages : isArray(__i18n) ? create() : { [locale]: create() };
    if (isArray(__i18n)) {
      __i18n.forEach((custom) => {
        if ("locale" in custom && "resource" in custom) {
          const { locale: locale2, resource } = custom;
          if (locale2) {
            ret[locale2] = ret[locale2] || create();
            deepCopy(resource, ret[locale2]);
          } else {
            deepCopy(resource, ret);
          }
        } else {
          isString(custom) && deepCopy(JSON.parse(custom), ret);
        }
      });
    }
    if (messageResolver == null && flatJson) {
      for (const key in ret) {
        if (hasOwn(ret, key)) {
          handleFlatJson(ret[key]);
        }
      }
    }
    return ret;
  }
  function getComponentOptions(instance) {
    return instance.type;
  }
  function adjustI18nResources(gl, options, componentOptions) {
    let messages = isObject(options.messages) ? options.messages : create();
    if ("__i18nGlobal" in componentOptions) {
      messages = getLocaleMessages(gl.locale.value, {
        messages,
        __i18n: componentOptions.__i18nGlobal
      });
    }
    const locales = Object.keys(messages);
    if (locales.length) {
      locales.forEach((locale) => {
        gl.mergeLocaleMessage(locale, messages[locale]);
      });
    }
    {
      if (isObject(options.datetimeFormats)) {
        const locales2 = Object.keys(options.datetimeFormats);
        if (locales2.length) {
          locales2.forEach((locale) => {
            gl.mergeDateTimeFormat(locale, options.datetimeFormats[locale]);
          });
        }
      }
      if (isObject(options.numberFormats)) {
        const locales2 = Object.keys(options.numberFormats);
        if (locales2.length) {
          locales2.forEach((locale) => {
            gl.mergeNumberFormat(locale, options.numberFormats[locale]);
          });
        }
      }
    }
  }
  function createTextNode(key) {
    return createVNode(Text, null, key, 0);
  }
  function getCurrentInstance() {
    {
      return getCurrentInstance$1();
    }
  }
  const DEVTOOLS_META = "__INTLIFY_META__";
  const NOOP_RETURN_ARRAY = () => [];
  const NOOP_RETURN_FALSE = () => false;
  let composerID = 0;
  function defineCoreMissingHandler(missing) {
    return (ctx, locale, key, type) => {
      return missing(locale, key, getCurrentInstance() || void 0, type);
    };
  }
  const getMetaInfo = /* @__NO_SIDE_EFFECTS__ */ () => {
    const instance = getCurrentInstance();
    let meta = null;
    return instance && (meta = getComponentOptions(instance)[DEVTOOLS_META]) ? { [DEVTOOLS_META]: meta } : null;
  };
  function createComposer(options = {}) {
    const { __root, __injectWithOption } = options;
    const _isGlobal = __root === void 0;
    const flatJson = options.flatJson;
    const _ref = inBrowser ? ref : shallowRef;
    let _inheritLocale = isBoolean(options.inheritLocale) ? options.inheritLocale : true;
    const _locale = _ref(
      // prettier-ignore
      __root && _inheritLocale ? __root.locale.value : isString(options.locale) ? options.locale : DEFAULT_LOCALE
    );
    const _fallbackLocale = _ref(
      // prettier-ignore
      __root && _inheritLocale ? __root.fallbackLocale.value : isString(options.fallbackLocale) || isArray(options.fallbackLocale) || isPlainObject(options.fallbackLocale) || options.fallbackLocale === false ? options.fallbackLocale : _locale.value
    );
    const _messages = _ref(getLocaleMessages(_locale.value, options));
    const _datetimeFormats = _ref(isPlainObject(options.datetimeFormats) ? options.datetimeFormats : { [_locale.value]: {} });
    const _numberFormats = _ref(isPlainObject(options.numberFormats) ? options.numberFormats : { [_locale.value]: {} });
    let _missingWarn = __root ? __root.missingWarn : isBoolean(options.missingWarn) || isRegExp(options.missingWarn) ? options.missingWarn : true;
    let _fallbackWarn = __root ? __root.fallbackWarn : isBoolean(options.fallbackWarn) || isRegExp(options.fallbackWarn) ? options.fallbackWarn : true;
    let _fallbackRoot = __root ? __root.fallbackRoot : isBoolean(options.fallbackRoot) ? options.fallbackRoot : true;
    let _fallbackFormat = !!options.fallbackFormat;
    let _missing = isFunction(options.missing) ? options.missing : null;
    let _runtimeMissing = isFunction(options.missing) ? defineCoreMissingHandler(options.missing) : null;
    let _postTranslation = isFunction(options.postTranslation) ? options.postTranslation : null;
    let _warnHtmlMessage = __root ? __root.warnHtmlMessage : isBoolean(options.warnHtmlMessage) ? options.warnHtmlMessage : true;
    let _escapeParameter = !!options.escapeParameter;
    const _modifiers = __root ? __root.modifiers : isPlainObject(options.modifiers) ? options.modifiers : {};
    let _pluralRules = options.pluralRules || __root && __root.pluralRules;
    let _context;
    const getCoreContext = () => {
      _isGlobal && setFallbackContext(null);
      const ctxOptions = {
        version: VERSION,
        locale: _locale.value,
        fallbackLocale: _fallbackLocale.value,
        messages: _messages.value,
        modifiers: _modifiers,
        pluralRules: _pluralRules,
        missing: _runtimeMissing === null ? void 0 : _runtimeMissing,
        missingWarn: _missingWarn,
        fallbackWarn: _fallbackWarn,
        fallbackFormat: _fallbackFormat,
        unresolving: true,
        postTranslation: _postTranslation === null ? void 0 : _postTranslation,
        warnHtmlMessage: _warnHtmlMessage,
        escapeParameter: _escapeParameter,
        messageResolver: options.messageResolver,
        messageCompiler: options.messageCompiler,
        __meta: { framework: "vue" }
      };
      {
        ctxOptions.datetimeFormats = _datetimeFormats.value;
        ctxOptions.numberFormats = _numberFormats.value;
        ctxOptions.__datetimeFormatters = isPlainObject(_context) ? _context.__datetimeFormatters : void 0;
        ctxOptions.__numberFormatters = isPlainObject(_context) ? _context.__numberFormatters : void 0;
      }
      const ctx = createCoreContext(ctxOptions);
      _isGlobal && setFallbackContext(ctx);
      return ctx;
    };
    _context = getCoreContext();
    updateFallbackLocale(_context, _locale.value, _fallbackLocale.value);
    function trackReactivityValues() {
      return [
        _locale.value,
        _fallbackLocale.value,
        _messages.value,
        _datetimeFormats.value,
        _numberFormats.value
      ];
    }
    const locale = computed({
      get: () => _locale.value,
      set: (val) => {
        _context.locale = val;
        _locale.value = val;
      }
    });
    const fallbackLocale = computed({
      get: () => _fallbackLocale.value,
      set: (val) => {
        _context.fallbackLocale = val;
        _fallbackLocale.value = val;
        updateFallbackLocale(_context, _locale.value, val);
      }
    });
    const messages = computed(() => _messages.value);
    const datetimeFormats = /* @__PURE__ */ computed(() => _datetimeFormats.value);
    const numberFormats = /* @__PURE__ */ computed(() => _numberFormats.value);
    function getPostTranslationHandler() {
      return isFunction(_postTranslation) ? _postTranslation : null;
    }
    function setPostTranslationHandler(handler) {
      _postTranslation = handler;
      _context.postTranslation = handler;
    }
    function getMissingHandler() {
      return _missing;
    }
    function setMissingHandler(handler) {
      if (handler !== null) {
        _runtimeMissing = defineCoreMissingHandler(handler);
      }
      _missing = handler;
      _context.missing = _runtimeMissing;
    }
    const wrapWithDeps = (fn, argumentParser, warnType, fallbackSuccess, fallbackFail, successCondition) => {
      trackReactivityValues();
      let ret;
      try {
        if (__INTLIFY_PROD_DEVTOOLS__) {
          /* @__PURE__ */ setAdditionalMeta(/* @__PURE__ */ getMetaInfo());
        }
        if (!_isGlobal) {
          _context.fallbackContext = __root ? getFallbackContext() : void 0;
        }
        ret = fn(_context);
      } finally {
        if (__INTLIFY_PROD_DEVTOOLS__) ;
        if (!_isGlobal) {
          _context.fallbackContext = void 0;
        }
      }
      if (warnType !== "translate exists" && // for not `te` (e.g `t`)
      isNumber(ret) && ret === NOT_REOSLVED || warnType === "translate exists" && !ret) {
        const [key, arg2] = argumentParser();
        return __root && _fallbackRoot ? fallbackSuccess(__root) : fallbackFail(key);
      } else if (successCondition(ret)) {
        return ret;
      } else {
        throw createI18nError(I18nErrorCodes.UNEXPECTED_RETURN_TYPE);
      }
    };
    function t(...args) {
      return wrapWithDeps((context) => Reflect.apply(translate, null, [context, ...args]), () => parseTranslateArgs(...args), "translate", (root) => Reflect.apply(root.t, root, [...args]), (key) => key, (val) => isString(val));
    }
    function rt(...args) {
      const [arg1, arg2, arg3] = args;
      if (arg3 && !isObject(arg3)) {
        throw createI18nError(I18nErrorCodes.INVALID_ARGUMENT);
      }
      return t(...[arg1, arg2, assign({ resolvedMessage: true }, arg3 || {})]);
    }
    function d(...args) {
      return wrapWithDeps((context) => Reflect.apply(datetime, null, [context, ...args]), () => parseDateTimeArgs(...args), "datetime format", (root) => Reflect.apply(root.d, root, [...args]), () => MISSING_RESOLVE_VALUE, (val) => isString(val) || isArray(val));
    }
    function n(...args) {
      return wrapWithDeps((context) => Reflect.apply(number, null, [context, ...args]), () => parseNumberArgs(...args), "number format", (root) => Reflect.apply(root.n, root, [...args]), () => MISSING_RESOLVE_VALUE, (val) => isString(val) || isArray(val));
    }
    function normalize(values) {
      return values.map((val) => isString(val) || isNumber(val) || isBoolean(val) ? createTextNode(String(val)) : val);
    }
    const interpolate = (val) => val;
    const processor = {
      normalize,
      interpolate,
      type: "vnode"
    };
    function translateVNode(...args) {
      return wrapWithDeps((context) => {
        let ret;
        const _context2 = context;
        try {
          _context2.processor = processor;
          ret = Reflect.apply(translate, null, [_context2, ...args]);
        } finally {
          _context2.processor = null;
        }
        return ret;
      }, () => parseTranslateArgs(...args), "translate", (root) => root[TranslateVNodeSymbol](...args), (key) => [createTextNode(key)], (val) => isArray(val));
    }
    function numberParts(...args) {
      return wrapWithDeps((context) => Reflect.apply(number, null, [context, ...args]), () => parseNumberArgs(...args), "number format", (root) => root[NumberPartsSymbol](...args), NOOP_RETURN_ARRAY, (val) => isString(val) || isArray(val));
    }
    function datetimeParts(...args) {
      return wrapWithDeps((context) => Reflect.apply(datetime, null, [context, ...args]), () => parseDateTimeArgs(...args), "datetime format", (root) => root[DatetimePartsSymbol](...args), NOOP_RETURN_ARRAY, (val) => isString(val) || isArray(val));
    }
    function setPluralRules(rules) {
      _pluralRules = rules;
      _context.pluralRules = _pluralRules;
    }
    function te(key, locale2) {
      return wrapWithDeps(() => {
        if (!key) {
          return false;
        }
        const targetLocale = isString(locale2) ? locale2 : _locale.value;
        const locales = isString(locale2) ? [targetLocale] : fallbackWithLocaleChain(_context, _fallbackLocale.value, targetLocale);
        for (let i = 0; i < locales.length; i++) {
          const message = getLocaleMessage(locales[i]);
          let resolved = _context.messageResolver(message, key);
          if (resolved === null) {
            resolved = message[key];
          }
          if (isMessageAST(resolved) || isMessageFunction(resolved) || isString(resolved)) {
            return true;
          }
        }
        return false;
      }, () => [key], "translate exists", (root) => {
        return Reflect.apply(root.te, root, [key, locale2]);
      }, NOOP_RETURN_FALSE, (val) => isBoolean(val));
    }
    function resolveMessages(key) {
      let messages2 = null;
      const locales = fallbackWithLocaleChain(_context, _fallbackLocale.value, _locale.value);
      for (let i = 0; i < locales.length; i++) {
        const targetLocaleMessages = _messages.value[locales[i]] || {};
        const messageValue = _context.messageResolver(targetLocaleMessages, key);
        if (messageValue != null) {
          messages2 = messageValue;
          break;
        }
      }
      return messages2;
    }
    function tm(key) {
      const messages2 = resolveMessages(key);
      return messages2 != null ? messages2 : __root ? __root.tm(key) || {} : {};
    }
    function getLocaleMessage(locale2) {
      return _messages.value[locale2] || {};
    }
    function setLocaleMessage(locale2, message) {
      if (flatJson) {
        const _message = { [locale2]: message };
        for (const key in _message) {
          if (hasOwn(_message, key)) {
            handleFlatJson(_message[key]);
          }
        }
        message = _message[locale2];
      }
      _messages.value[locale2] = message;
      _context.messages = _messages.value;
    }
    function mergeLocaleMessage(locale2, message) {
      _messages.value[locale2] = _messages.value[locale2] || {};
      const _message = { [locale2]: message };
      if (flatJson) {
        for (const key in _message) {
          if (hasOwn(_message, key)) {
            handleFlatJson(_message[key]);
          }
        }
      }
      message = _message[locale2];
      deepCopy(message, _messages.value[locale2]);
      _context.messages = _messages.value;
    }
    function getDateTimeFormat(locale2) {
      return _datetimeFormats.value[locale2] || {};
    }
    function setDateTimeFormat(locale2, format2) {
      _datetimeFormats.value[locale2] = format2;
      _context.datetimeFormats = _datetimeFormats.value;
      clearDateTimeFormat(_context, locale2, format2);
    }
    function mergeDateTimeFormat(locale2, format2) {
      _datetimeFormats.value[locale2] = assign(_datetimeFormats.value[locale2] || {}, format2);
      _context.datetimeFormats = _datetimeFormats.value;
      clearDateTimeFormat(_context, locale2, format2);
    }
    function getNumberFormat(locale2) {
      return _numberFormats.value[locale2] || {};
    }
    function setNumberFormat(locale2, format2) {
      _numberFormats.value[locale2] = format2;
      _context.numberFormats = _numberFormats.value;
      clearNumberFormat(_context, locale2, format2);
    }
    function mergeNumberFormat(locale2, format2) {
      _numberFormats.value[locale2] = assign(_numberFormats.value[locale2] || {}, format2);
      _context.numberFormats = _numberFormats.value;
      clearNumberFormat(_context, locale2, format2);
    }
    composerID++;
    if (__root && inBrowser) {
      watch(__root.locale, (val) => {
        if (_inheritLocale) {
          _locale.value = val;
          _context.locale = val;
          updateFallbackLocale(_context, _locale.value, _fallbackLocale.value);
        }
      });
      watch(__root.fallbackLocale, (val) => {
        if (_inheritLocale) {
          _fallbackLocale.value = val;
          _context.fallbackLocale = val;
          updateFallbackLocale(_context, _locale.value, _fallbackLocale.value);
        }
      });
    }
    const composer = {
      id: composerID,
      locale,
      fallbackLocale,
      get inheritLocale() {
        return _inheritLocale;
      },
      set inheritLocale(val) {
        _inheritLocale = val;
        if (val && __root) {
          _locale.value = __root.locale.value;
          _fallbackLocale.value = __root.fallbackLocale.value;
          updateFallbackLocale(_context, _locale.value, _fallbackLocale.value);
        }
      },
      get availableLocales() {
        return Object.keys(_messages.value).sort();
      },
      messages,
      get modifiers() {
        return _modifiers;
      },
      get pluralRules() {
        return _pluralRules || {};
      },
      get isGlobal() {
        return _isGlobal;
      },
      get missingWarn() {
        return _missingWarn;
      },
      set missingWarn(val) {
        _missingWarn = val;
        _context.missingWarn = _missingWarn;
      },
      get fallbackWarn() {
        return _fallbackWarn;
      },
      set fallbackWarn(val) {
        _fallbackWarn = val;
        _context.fallbackWarn = _fallbackWarn;
      },
      get fallbackRoot() {
        return _fallbackRoot;
      },
      set fallbackRoot(val) {
        _fallbackRoot = val;
      },
      get fallbackFormat() {
        return _fallbackFormat;
      },
      set fallbackFormat(val) {
        _fallbackFormat = val;
        _context.fallbackFormat = _fallbackFormat;
      },
      get warnHtmlMessage() {
        return _warnHtmlMessage;
      },
      set warnHtmlMessage(val) {
        _warnHtmlMessage = val;
        _context.warnHtmlMessage = val;
      },
      get escapeParameter() {
        return _escapeParameter;
      },
      set escapeParameter(val) {
        _escapeParameter = val;
        _context.escapeParameter = val;
      },
      t,
      getLocaleMessage,
      setLocaleMessage,
      mergeLocaleMessage,
      getPostTranslationHandler,
      setPostTranslationHandler,
      getMissingHandler,
      setMissingHandler,
      [SetPluralRulesSymbol]: setPluralRules
    };
    {
      composer.datetimeFormats = datetimeFormats;
      composer.numberFormats = numberFormats;
      composer.rt = rt;
      composer.te = te;
      composer.tm = tm;
      composer.d = d;
      composer.n = n;
      composer.getDateTimeFormat = getDateTimeFormat;
      composer.setDateTimeFormat = setDateTimeFormat;
      composer.mergeDateTimeFormat = mergeDateTimeFormat;
      composer.getNumberFormat = getNumberFormat;
      composer.setNumberFormat = setNumberFormat;
      composer.mergeNumberFormat = mergeNumberFormat;
      composer[InejctWithOptionSymbol] = __injectWithOption;
      composer[TranslateVNodeSymbol] = translateVNode;
      composer[DatetimePartsSymbol] = datetimeParts;
      composer[NumberPartsSymbol] = numberParts;
    }
    return composer;
  }
  function convertComposerOptions(options) {
    const locale = isString(options.locale) ? options.locale : DEFAULT_LOCALE;
    const fallbackLocale = isString(options.fallbackLocale) || isArray(options.fallbackLocale) || isPlainObject(options.fallbackLocale) || options.fallbackLocale === false ? options.fallbackLocale : locale;
    const missing = isFunction(options.missing) ? options.missing : void 0;
    const missingWarn = isBoolean(options.silentTranslationWarn) || isRegExp(options.silentTranslationWarn) ? !options.silentTranslationWarn : true;
    const fallbackWarn = isBoolean(options.silentFallbackWarn) || isRegExp(options.silentFallbackWarn) ? !options.silentFallbackWarn : true;
    const fallbackRoot = isBoolean(options.fallbackRoot) ? options.fallbackRoot : true;
    const fallbackFormat = !!options.formatFallbackMessages;
    const modifiers = isPlainObject(options.modifiers) ? options.modifiers : {};
    const pluralizationRules = options.pluralizationRules;
    const postTranslation = isFunction(options.postTranslation) ? options.postTranslation : void 0;
    const warnHtmlMessage = isString(options.warnHtmlInMessage) ? options.warnHtmlInMessage !== "off" : true;
    const escapeParameter = !!options.escapeParameterHtml;
    const inheritLocale = isBoolean(options.sync) ? options.sync : true;
    let messages = options.messages;
    if (isPlainObject(options.sharedMessages)) {
      const sharedMessages = options.sharedMessages;
      const locales = Object.keys(sharedMessages);
      messages = locales.reduce((messages2, locale2) => {
        const message = messages2[locale2] || (messages2[locale2] = {});
        assign(message, sharedMessages[locale2]);
        return messages2;
      }, messages || {});
    }
    const { __i18n, __root, __injectWithOption } = options;
    const datetimeFormats = options.datetimeFormats;
    const numberFormats = options.numberFormats;
    const flatJson = options.flatJson;
    return {
      locale,
      fallbackLocale,
      messages,
      flatJson,
      datetimeFormats,
      numberFormats,
      missing,
      missingWarn,
      fallbackWarn,
      fallbackRoot,
      fallbackFormat,
      modifiers,
      pluralRules: pluralizationRules,
      postTranslation,
      warnHtmlMessage,
      escapeParameter,
      messageResolver: options.messageResolver,
      inheritLocale,
      __i18n,
      __root,
      __injectWithOption
    };
  }
  function createVueI18n(options = {}) {
    const composer = createComposer(convertComposerOptions(options));
    const { __extender } = options;
    const vueI18n = {
      // id
      id: composer.id,
      // locale
      get locale() {
        return composer.locale.value;
      },
      set locale(val) {
        composer.locale.value = val;
      },
      // fallbackLocale
      get fallbackLocale() {
        return composer.fallbackLocale.value;
      },
      set fallbackLocale(val) {
        composer.fallbackLocale.value = val;
      },
      // messages
      get messages() {
        return composer.messages.value;
      },
      // datetimeFormats
      get datetimeFormats() {
        return composer.datetimeFormats.value;
      },
      // numberFormats
      get numberFormats() {
        return composer.numberFormats.value;
      },
      // availableLocales
      get availableLocales() {
        return composer.availableLocales;
      },
      // missing
      get missing() {
        return composer.getMissingHandler();
      },
      set missing(handler) {
        composer.setMissingHandler(handler);
      },
      // silentTranslationWarn
      get silentTranslationWarn() {
        return isBoolean(composer.missingWarn) ? !composer.missingWarn : composer.missingWarn;
      },
      set silentTranslationWarn(val) {
        composer.missingWarn = isBoolean(val) ? !val : val;
      },
      // silentFallbackWarn
      get silentFallbackWarn() {
        return isBoolean(composer.fallbackWarn) ? !composer.fallbackWarn : composer.fallbackWarn;
      },
      set silentFallbackWarn(val) {
        composer.fallbackWarn = isBoolean(val) ? !val : val;
      },
      // modifiers
      get modifiers() {
        return composer.modifiers;
      },
      // formatFallbackMessages
      get formatFallbackMessages() {
        return composer.fallbackFormat;
      },
      set formatFallbackMessages(val) {
        composer.fallbackFormat = val;
      },
      // postTranslation
      get postTranslation() {
        return composer.getPostTranslationHandler();
      },
      set postTranslation(handler) {
        composer.setPostTranslationHandler(handler);
      },
      // sync
      get sync() {
        return composer.inheritLocale;
      },
      set sync(val) {
        composer.inheritLocale = val;
      },
      // warnInHtmlMessage
      get warnHtmlInMessage() {
        return composer.warnHtmlMessage ? "warn" : "off";
      },
      set warnHtmlInMessage(val) {
        composer.warnHtmlMessage = val !== "off";
      },
      // escapeParameterHtml
      get escapeParameterHtml() {
        return composer.escapeParameter;
      },
      set escapeParameterHtml(val) {
        composer.escapeParameter = val;
      },
      // pluralizationRules
      get pluralizationRules() {
        return composer.pluralRules || {};
      },
      // for internal
      __composer: composer,
      // t
      t(...args) {
        return Reflect.apply(composer.t, composer, [...args]);
      },
      // rt
      rt(...args) {
        return Reflect.apply(composer.rt, composer, [...args]);
      },
      // te
      te(key, locale) {
        return composer.te(key, locale);
      },
      // tm
      tm(key) {
        return composer.tm(key);
      },
      // getLocaleMessage
      getLocaleMessage(locale) {
        return composer.getLocaleMessage(locale);
      },
      // setLocaleMessage
      setLocaleMessage(locale, message) {
        composer.setLocaleMessage(locale, message);
      },
      // mergeLocaleMessage
      mergeLocaleMessage(locale, message) {
        composer.mergeLocaleMessage(locale, message);
      },
      // d
      d(...args) {
        return Reflect.apply(composer.d, composer, [...args]);
      },
      // getDateTimeFormat
      getDateTimeFormat(locale) {
        return composer.getDateTimeFormat(locale);
      },
      // setDateTimeFormat
      setDateTimeFormat(locale, format2) {
        composer.setDateTimeFormat(locale, format2);
      },
      // mergeDateTimeFormat
      mergeDateTimeFormat(locale, format2) {
        composer.mergeDateTimeFormat(locale, format2);
      },
      // n
      n(...args) {
        return Reflect.apply(composer.n, composer, [...args]);
      },
      // getNumberFormat
      getNumberFormat(locale) {
        return composer.getNumberFormat(locale);
      },
      // setNumberFormat
      setNumberFormat(locale, format2) {
        composer.setNumberFormat(locale, format2);
      },
      // mergeNumberFormat
      mergeNumberFormat(locale, format2) {
        composer.mergeNumberFormat(locale, format2);
      }
    };
    vueI18n.__extender = __extender;
    return vueI18n;
  }
  function defineMixin(vuei18n, composer, i18n2) {
    return {
      beforeCreate() {
        const instance = getCurrentInstance();
        if (!instance) {
          throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
        }
        const options = this.$options;
        if (options.i18n) {
          const optionsI18n = options.i18n;
          if (options.__i18n) {
            optionsI18n.__i18n = options.__i18n;
          }
          optionsI18n.__root = composer;
          if (this === this.$root) {
            this.$i18n = mergeToGlobal(vuei18n, optionsI18n);
          } else {
            optionsI18n.__injectWithOption = true;
            optionsI18n.__extender = i18n2.__vueI18nExtend;
            this.$i18n = createVueI18n(optionsI18n);
            const _vueI18n = this.$i18n;
            if (_vueI18n.__extender) {
              _vueI18n.__disposer = _vueI18n.__extender(this.$i18n);
            }
          }
        } else if (options.__i18n) {
          if (this === this.$root) {
            this.$i18n = mergeToGlobal(vuei18n, options);
          } else {
            this.$i18n = createVueI18n({
              __i18n: options.__i18n,
              __injectWithOption: true,
              __extender: i18n2.__vueI18nExtend,
              __root: composer
            });
            const _vueI18n = this.$i18n;
            if (_vueI18n.__extender) {
              _vueI18n.__disposer = _vueI18n.__extender(this.$i18n);
            }
          }
        } else {
          this.$i18n = vuei18n;
        }
        if (options.__i18nGlobal) {
          adjustI18nResources(composer, options, options);
        }
        this.$t = (...args) => this.$i18n.t(...args);
        this.$rt = (...args) => this.$i18n.rt(...args);
        this.$te = (key, locale) => this.$i18n.te(key, locale);
        this.$d = (...args) => this.$i18n.d(...args);
        this.$n = (...args) => this.$i18n.n(...args);
        this.$tm = (key) => this.$i18n.tm(key);
        i18n2.__setInstance(instance, this.$i18n);
      },
      mounted() {
      },
      unmounted() {
        const instance = getCurrentInstance();
        if (!instance) {
          throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
        }
        const _vueI18n = this.$i18n;
        delete this.$t;
        delete this.$rt;
        delete this.$te;
        delete this.$d;
        delete this.$n;
        delete this.$tm;
        if (_vueI18n.__disposer) {
          _vueI18n.__disposer();
          delete _vueI18n.__disposer;
          delete _vueI18n.__extender;
        }
        i18n2.__deleteInstance(instance);
        delete this.$i18n;
      }
    };
  }
  function mergeToGlobal(g, options) {
    g.locale = options.locale || g.locale;
    g.fallbackLocale = options.fallbackLocale || g.fallbackLocale;
    g.missing = options.missing || g.missing;
    g.silentTranslationWarn = options.silentTranslationWarn || g.silentFallbackWarn;
    g.silentFallbackWarn = options.silentFallbackWarn || g.silentFallbackWarn;
    g.formatFallbackMessages = options.formatFallbackMessages || g.formatFallbackMessages;
    g.postTranslation = options.postTranslation || g.postTranslation;
    g.warnHtmlInMessage = options.warnHtmlInMessage || g.warnHtmlInMessage;
    g.escapeParameterHtml = options.escapeParameterHtml || g.escapeParameterHtml;
    g.sync = options.sync || g.sync;
    g.__composer[SetPluralRulesSymbol](options.pluralizationRules || g.pluralizationRules);
    const messages = getLocaleMessages(g.locale, {
      messages: options.messages,
      __i18n: options.__i18n
    });
    Object.keys(messages).forEach((locale) => g.mergeLocaleMessage(locale, messages[locale]));
    if (options.datetimeFormats) {
      Object.keys(options.datetimeFormats).forEach((locale) => g.mergeDateTimeFormat(locale, options.datetimeFormats[locale]));
    }
    if (options.numberFormats) {
      Object.keys(options.numberFormats).forEach((locale) => g.mergeNumberFormat(locale, options.numberFormats[locale]));
    }
    return g;
  }
  const baseFormatProps = {
    tag: {
      type: [String, Object]
    },
    locale: {
      type: String
    },
    scope: {
      type: String,
      // NOTE: avoid https://github.com/microsoft/rushstack/issues/1050
      validator: (val) => val === "parent" || val === "global",
      default: "parent"
      /* ComponentI18nScope */
    },
    i18n: {
      type: Object
    }
  };
  function getInterpolateArg({ slots }, keys) {
    if (keys.length === 1 && keys[0] === "default") {
      const ret = slots.default ? slots.default() : [];
      return ret.reduce((slot, current) => {
        return [
          ...slot,
          // prettier-ignore
          ...current.type === Fragment ? current.children : [current]
        ];
      }, []);
    } else {
      return keys.reduce((arg, key) => {
        const slot = slots[key];
        if (slot) {
          arg[key] = slot();
        }
        return arg;
      }, create());
    }
  }
  function getFragmentableTag() {
    return Fragment;
  }
  const TranslationImpl = /* @__PURE__ */ defineComponent({
    /* eslint-disable */
    name: "i18n-t",
    props: assign({
      keypath: {
        type: String,
        required: true
      },
      plural: {
        type: [Number, String],
        validator: (val) => isNumber(val) || !isNaN(val)
      }
    }, baseFormatProps),
    /* eslint-enable */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setup(props, context) {
      const { slots, attrs } = context;
      const i18n2 = props.i18n || useI18n({
        useScope: props.scope,
        __useComponent: true
      });
      return () => {
        const keys = Object.keys(slots).filter((key) => key[0] !== "_");
        const options = create();
        if (props.locale) {
          options.locale = props.locale;
        }
        if (props.plural !== void 0) {
          options.plural = isString(props.plural) ? +props.plural : props.plural;
        }
        const arg = getInterpolateArg(context, keys);
        const children = i18n2[TranslateVNodeSymbol](props.keypath, arg, options);
        const assignedAttrs = assign(create(), attrs);
        const tag = isString(props.tag) || isObject(props.tag) ? props.tag : getFragmentableTag();
        return h(tag, assignedAttrs, children);
      };
    }
  });
  const Translation = TranslationImpl;
  function isVNode(target) {
    return isArray(target) && !isString(target[0]);
  }
  function renderFormatter(props, context, slotKeys, partFormatter) {
    const { slots, attrs } = context;
    return () => {
      const options = { part: true };
      let overrides = create();
      if (props.locale) {
        options.locale = props.locale;
      }
      if (isString(props.format)) {
        options.key = props.format;
      } else if (isObject(props.format)) {
        if (isString(props.format.key)) {
          options.key = props.format.key;
        }
        overrides = Object.keys(props.format).reduce((options2, prop) => {
          return slotKeys.includes(prop) ? assign(create(), options2, { [prop]: props.format[prop] }) : options2;
        }, create());
      }
      const parts = partFormatter(...[props.value, options, overrides]);
      let children = [options.key];
      if (isArray(parts)) {
        children = parts.map((part, index) => {
          const slot = slots[part.type];
          const node = slot ? slot({ [part.type]: part.value, index, parts }) : [part.value];
          if (isVNode(node)) {
            node[0].key = `${part.type}-${index}`;
          }
          return node;
        });
      } else if (isString(parts)) {
        children = [parts];
      }
      const assignedAttrs = assign(create(), attrs);
      const tag = isString(props.tag) || isObject(props.tag) ? props.tag : getFragmentableTag();
      return h(tag, assignedAttrs, children);
    };
  }
  const NumberFormatImpl = /* @__PURE__ */ defineComponent({
    /* eslint-disable */
    name: "i18n-n",
    props: assign({
      value: {
        type: Number,
        required: true
      },
      format: {
        type: [String, Object]
      }
    }, baseFormatProps),
    /* eslint-enable */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setup(props, context) {
      const i18n2 = props.i18n || useI18n({
        useScope: props.scope,
        __useComponent: true
      });
      return renderFormatter(props, context, NUMBER_FORMAT_OPTIONS_KEYS, (...args) => (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        i18n2[NumberPartsSymbol](...args)
      ));
    }
  });
  const NumberFormat = NumberFormatImpl;
  function getComposer$1(i18n2, instance) {
    const i18nInternal = i18n2;
    if (i18n2.mode === "composition") {
      return i18nInternal.__getInstance(instance) || i18n2.global;
    } else {
      const vueI18n = i18nInternal.__getInstance(instance);
      return vueI18n != null ? vueI18n.__composer : i18n2.global.__composer;
    }
  }
  function vTDirective(i18n2) {
    const _process = (binding) => {
      const { instance, value } = binding;
      if (!instance || !instance.$) {
        throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
      }
      const composer = getComposer$1(i18n2, instance.$);
      const parsedValue = parseValue(value);
      return [
        Reflect.apply(composer.t, composer, [...makeParams(parsedValue)]),
        composer
      ];
    };
    const register = (el, binding) => {
      const [textContent, composer] = _process(binding);
      if (inBrowser) {
        el.__i18nWatcher = watch(composer.locale, () => {
          binding.instance && binding.instance.$forceUpdate();
        });
      }
      el.__composer = composer;
      el.textContent = textContent;
    };
    const unregister = (el) => {
      if (inBrowser && el.__i18nWatcher) {
        el.__i18nWatcher();
        el.__i18nWatcher = void 0;
        delete el.__i18nWatcher;
      }
      if (el.__composer) {
        el.__composer = void 0;
        delete el.__composer;
      }
    };
    const update = (el, { value }) => {
      if (el.__composer) {
        const composer = el.__composer;
        const parsedValue = parseValue(value);
        el.textContent = Reflect.apply(composer.t, composer, [
          ...makeParams(parsedValue)
        ]);
      }
    };
    const getSSRProps = (binding) => {
      const [textContent] = _process(binding);
      return { textContent };
    };
    return {
      created: register,
      unmounted: unregister,
      beforeUpdate: update,
      getSSRProps
    };
  }
  function parseValue(value) {
    if (isString(value)) {
      return { path: value };
    } else if (isPlainObject(value)) {
      if (!("path" in value)) {
        throw createI18nError(I18nErrorCodes.REQUIRED_VALUE, "path");
      }
      return value;
    } else {
      throw createI18nError(I18nErrorCodes.INVALID_VALUE);
    }
  }
  function makeParams(value) {
    const { path, locale, args, choice, plural } = value;
    const options = {};
    const named = args || {};
    if (isString(locale)) {
      options.locale = locale;
    }
    if (isNumber(choice)) {
      options.plural = choice;
    }
    if (isNumber(plural)) {
      options.plural = plural;
    }
    return [path, named, options];
  }
  function apply(app, i18n2, ...options) {
    const pluginOptions = isPlainObject(options[0]) ? options[0] : {};
    const globalInstall = isBoolean(pluginOptions.globalInstall) ? pluginOptions.globalInstall : true;
    if (globalInstall) {
      [Translation.name, "I18nT"].forEach((name) => app.component(name, Translation));
      [NumberFormat.name, "I18nN"].forEach((name) => app.component(name, NumberFormat));
      [DatetimeFormat.name, "I18nD"].forEach((name) => app.component(name, DatetimeFormat));
    }
    {
      app.directive("t", vTDirective(i18n2));
    }
  }
  const I18nInjectionKey = /* @__PURE__ */ makeSymbol("global-vue-i18n");
  function createI18n(options = {}) {
    const __legacyMode = __VUE_I18N_LEGACY_API__ && isBoolean(options.legacy) ? options.legacy : __VUE_I18N_LEGACY_API__;
    const __globalInjection = isBoolean(options.globalInjection) ? options.globalInjection : true;
    const __instances = /* @__PURE__ */ new Map();
    const [globalScope, __global] = createGlobal(options, __legacyMode);
    const symbol = /* @__PURE__ */ makeSymbol("");
    function __getInstance(component) {
      return __instances.get(component) || null;
    }
    function __setInstance(component, instance) {
      __instances.set(component, instance);
    }
    function __deleteInstance(component) {
      __instances.delete(component);
    }
    const i18n2 = {
      // mode
      get mode() {
        return __VUE_I18N_LEGACY_API__ && __legacyMode ? "legacy" : "composition";
      },
      // install plugin
      async install(app, ...options2) {
        app.__VUE_I18N_SYMBOL__ = symbol;
        app.provide(app.__VUE_I18N_SYMBOL__, i18n2);
        if (isPlainObject(options2[0])) {
          const opts = options2[0];
          i18n2.__composerExtend = opts.__composerExtend;
          i18n2.__vueI18nExtend = opts.__vueI18nExtend;
        }
        let globalReleaseHandler = null;
        if (!__legacyMode && __globalInjection) {
          globalReleaseHandler = injectGlobalFields(app, i18n2.global);
        }
        if (__VUE_I18N_FULL_INSTALL__) {
          apply(app, i18n2, ...options2);
        }
        if (__VUE_I18N_LEGACY_API__ && __legacyMode) {
          app.mixin(defineMixin(__global, __global.__composer, i18n2));
        }
        const unmountApp = app.unmount;
        app.unmount = () => {
          globalReleaseHandler && globalReleaseHandler();
          i18n2.dispose();
          unmountApp();
        };
      },
      // global accessor
      get global() {
        return __global;
      },
      dispose() {
        globalScope.stop();
      },
      // @internal
      __instances,
      // @internal
      __getInstance,
      // @internal
      __setInstance,
      // @internal
      __deleteInstance
    };
    return i18n2;
  }
  function useI18n(options = {}) {
    const instance = getCurrentInstance();
    if (instance == null) {
      throw createI18nError(I18nErrorCodes.MUST_BE_CALL_SETUP_TOP);
    }
    if (!instance.isCE && instance.appContext.app != null && !instance.appContext.app.__VUE_I18N_SYMBOL__) {
      throw createI18nError(I18nErrorCodes.NOT_INSTALLED);
    }
    const i18n2 = getI18nInstance(instance);
    const gl = getGlobalComposer(i18n2);
    const componentOptions = getComponentOptions(instance);
    const scope = getScope(options, componentOptions);
    if (scope === "global") {
      adjustI18nResources(gl, options, componentOptions);
      return gl;
    }
    if (scope === "parent") {
      let composer2 = getComposer(i18n2, instance, options.__useComponent);
      if (composer2 == null) {
        composer2 = gl;
      }
      return composer2;
    }
    const i18nInternal = i18n2;
    let composer = i18nInternal.__getInstance(instance);
    if (composer == null) {
      const composerOptions = assign({}, options);
      if ("__i18n" in componentOptions) {
        composerOptions.__i18n = componentOptions.__i18n;
      }
      if (gl) {
        composerOptions.__root = gl;
      }
      composer = createComposer(composerOptions);
      if (i18nInternal.__composerExtend) {
        composer[DisposeSymbol] = i18nInternal.__composerExtend(composer);
      }
      setupLifeCycle(i18nInternal, instance, composer);
      i18nInternal.__setInstance(instance, composer);
    }
    return composer;
  }
  function createGlobal(options, legacyMode) {
    const scope = effectScope();
    const obj = __VUE_I18N_LEGACY_API__ && legacyMode ? scope.run(() => createVueI18n(options)) : scope.run(() => createComposer(options));
    if (obj == null) {
      throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
    }
    return [scope, obj];
  }
  function getI18nInstance(instance) {
    const i18n2 = inject(!instance.isCE ? instance.appContext.app.__VUE_I18N_SYMBOL__ : I18nInjectionKey);
    if (!i18n2) {
      throw createI18nError(!instance.isCE ? I18nErrorCodes.UNEXPECTED_ERROR : I18nErrorCodes.NOT_INSTALLED_WITH_PROVIDE);
    }
    return i18n2;
  }
  function getScope(options, componentOptions) {
    return isEmptyObject(options) ? "__i18n" in componentOptions ? "local" : "global" : !options.useScope ? "local" : options.useScope;
  }
  function getGlobalComposer(i18n2) {
    return i18n2.mode === "composition" ? i18n2.global : i18n2.global.__composer;
  }
  function getComposer(i18n2, target, useComponent = false) {
    let composer = null;
    const root = target.root;
    let current = getParentComponentInstance(target, useComponent);
    while (current != null) {
      const i18nInternal = i18n2;
      if (i18n2.mode === "composition") {
        composer = i18nInternal.__getInstance(current);
      } else {
        if (__VUE_I18N_LEGACY_API__) {
          const vueI18n = i18nInternal.__getInstance(current);
          if (vueI18n != null) {
            composer = vueI18n.__composer;
            if (useComponent && composer && !composer[InejctWithOptionSymbol]) {
              composer = null;
            }
          }
        }
      }
      if (composer != null) {
        break;
      }
      if (root === current) {
        break;
      }
      current = current.parent;
    }
    return composer;
  }
  function getParentComponentInstance(target, useComponent = false) {
    if (target == null) {
      return null;
    }
    return !useComponent ? target.parent : target.vnode.ctx || target.parent;
  }
  function setupLifeCycle(i18n2, target, composer) {
    onMounted(() => {
    }, target);
    onUnmounted(() => {
      const _composer = composer;
      i18n2.__deleteInstance(target);
      const dispose = _composer[DisposeSymbol];
      if (dispose) {
        dispose();
        delete _composer[DisposeSymbol];
      }
    }, target);
  }
  const globalExportProps = [
    "locale",
    "fallbackLocale",
    "availableLocales"
  ];
  const globalExportMethods = ["t", "rt", "d", "n", "tm", "te"];
  function injectGlobalFields(app, composer) {
    const i18n2 = /* @__PURE__ */ Object.create(null);
    globalExportProps.forEach((prop) => {
      const desc = Object.getOwnPropertyDescriptor(composer, prop);
      if (!desc) {
        throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
      }
      const wrap = isRef(desc.value) ? {
        get() {
          return desc.value.value;
        },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        set(val) {
          desc.value.value = val;
        }
      } : {
        get() {
          return desc.get && desc.get();
        }
      };
      Object.defineProperty(i18n2, prop, wrap);
    });
    app.config.globalProperties.$i18n = i18n2;
    globalExportMethods.forEach((method) => {
      const desc = Object.getOwnPropertyDescriptor(composer, method);
      if (!desc || !desc.value) {
        throw createI18nError(I18nErrorCodes.UNEXPECTED_ERROR);
      }
      Object.defineProperty(app.config.globalProperties, `$${method}`, desc);
    });
    const dispose = () => {
      delete app.config.globalProperties.$i18n;
      globalExportMethods.forEach((method) => {
        delete app.config.globalProperties[`$${method}`];
      });
    };
    return dispose;
  }
  const DatetimeFormatImpl = /* @__PURE__ */ defineComponent({
    /* eslint-disable */
    name: "i18n-d",
    props: assign({
      value: {
        type: [Number, Date],
        required: true
      },
      format: {
        type: [String, Object]
      }
    }, baseFormatProps),
    /* eslint-enable */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setup(props, context) {
      const i18n2 = props.i18n || useI18n({
        useScope: props.scope,
        __useComponent: true
      });
      return renderFormatter(props, context, DATETIME_FORMAT_OPTIONS_KEYS, (...args) => (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        i18n2[DatetimePartsSymbol](...args)
      ));
    }
  });
  const DatetimeFormat = DatetimeFormatImpl;
  {
    initFeatureFlags();
  }
  registerMessageCompiler(compile);
  registerMessageResolver(resolveValue);
  registerLocaleFallbacker(fallbackWithLocaleChain);
  if (__INTLIFY_PROD_DEVTOOLS__) {
    const target = getGlobalThis();
    target.__INTLIFY__ = true;
    setDevToolsHook(target.__INTLIFY_DEVTOOLS_GLOBAL_HOOK__);
  }
  const useStateStore = /* @__PURE__ */ defineStore(
    "dac-state",
    () => {
      const i18n2 = useI18n();
      const interfaceLanguage = ref("en");
      watch(
        interfaceLanguage,
        async (newValue) => {
          if (i18n2.availableLocales.includes(newValue)) {
            i18n2.locale.value = newValue;
          }
        }
      );
      return {
        interfaceLanguage,
      };
    },
    {
      persist: true
    }
  );
  const useConfigStore = /* @__PURE__ */ defineStore(
    "dac-config",
    () => {
      const stateStore = useStateStore();
      const i18n2 = useI18n();
      const isSettingsOpened = ref(false);
      const initConfig = () => {
        const pageLangRaw = document.documentElement.lang || navigator.language || "en";
        const pageLang = pageLangRaw == null ? void 0 : pageLangRaw.split("-")[0];
        stateStore.interfaceLanguage = i18n2.availableLocales.includes(pageLang) ? pageLang : i18n2.fallbackLocale.value;
      };
      return {
        initConfig,
        isSettingsOpened
      };
    }
  );
  async function sleep$1(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  const CHANNEL = "dac-bridge";
  const TIMEOUT = 3e4;
  const INSTANCE = Math.random().toString(36).slice(2, 10);
  const pending = /* @__PURE__ */ new Map();
  const expired = /* @__PURE__ */ new Set();
  let counter = 0;
  let hasBridgeResponded = false;
  let hasForeignBridge = false;
  const isForeignBridgeSeen = () => hasForeignBridge;
  window.addEventListener("message", (event) => {
    var _a, _b;
    if (event.source !== window || ((_a = event.data) == null ? void 0 : _a.channel) !== CHANNEL || ((_b = event.data) == null ? void 0 : _b.type) !== "response") {
      return;
    }
    const { requestId, result } = event.data;
    const isOwnRequest = typeof requestId === "string" && requestId.startsWith(`dac-${INSTANCE}-`);
    if ((result == null ? void 0 : result.error) === "unknown-action") {
      hasForeignBridge || (hasForeignBridge = isOwnRequest);
      return;
    }
    const resolve = pending.get(requestId);
    if (!resolve) {
      hasForeignBridge || (hasForeignBridge = isOwnRequest && !expired.has(requestId));
      return;
    }
    pending.delete(requestId);
    hasBridgeResponded = true;
    resolve(result);
  });
  const send = (action, payload) => new Promise((resolve) => {
    const requestId = `dac-${INSTANCE}-${++counter}`;
    pending.set(requestId, resolve);
    window.postMessage({ channel: CHANNEL, type: "request", requestId, action, payload }, "*");
    setTimeout(() => {
      if (!pending.has(requestId)) {
        return;
      }
      pending.delete(requestId);
      expired.add(requestId);
      if (hasBridgeResponded) {
        resolve({ ok: false, status: 0, error: "slow" });
        return;
      }
      reportError("bridge.timeout", null, { bridgeAction: action });
      resolve({ ok: false, status: 0, error: "timeout" });
    }, TIMEOUT);
  });
  function deleteConversation(conversationId) {
    return send("delete-conversation", { id: conversationId });
  }
  function archiveConversation(conversationId) {
    return send("archive-conversation", { id: conversationId });
  }
  function getAccountInfo() {
    return send("account-info");
  }
  const STORAGE_KEY = "dacBulkQueue";
  const STOP_KEY = "dacBulkStop";
  const QUEUE_TTL = 24 * 60 * 60 * 1e3;
  function createQueue(action, keys) {
    return {
      action,
      pending: [...keys],
      total: keys.length,
      done: 0,
      failed: 0,
      lastDone: null,
      startedAt: Date.now()
    };
  }
  async function loadQueue() {
    try {
      const stored = await chrome.storage.local.get(STORAGE_KEY);
      const queue2 = stored == null ? void 0 : stored[STORAGE_KEY];
      if (!queue2 || !Array.isArray(queue2.pending) || queue2.pending.length === 0) {
        return null;
      }
      if (Date.now() - (queue2.startedAt ?? 0) > QUEUE_TTL) {
        await clearQueue();
        return null;
      }
      return queue2;
    } catch (e) {
      reportError("queue.load", e);
      return null;
    }
  }
  async function saveQueue(queue2) {
    try {
      await chrome.storage.local.set({ [STORAGE_KEY]: queue2 });
    } catch (e) {
      reportError("queue.save", e);
    }
  }
  async function clearQueue() {
    try {
      await chrome.storage.local.remove([STORAGE_KEY, STOP_KEY]);
    } catch (e) {
      reportError("queue.clear", e);
    }
  }
  async function requestStop(startedAt) {
    try {
      await chrome.storage.local.set({ [STOP_KEY]: startedAt });
    } catch (e) {
      reportError("queue.stop", e);
    }
  }
  function listenQueue({ onQueue, onStop }) {
    chrome.storage.onChanged.addListener((changes, area) => {
      var _a;
      if (area !== "local") {
        return;
      }
      if (STORAGE_KEY in changes) {
        onQueue(changes[STORAGE_KEY].newValue ?? null);
      }
      if ((_a = changes[STOP_KEY]) == null ? void 0 : _a.newValue) {
        onStop(changes[STOP_KEY].newValue);
      }
    });
  }
  const DONE_MARK = "✅ ";
  function markTabDone() {
    if (!document.hidden || document.title.startsWith(DONE_MARK)) {
      return;
    }
    document.title = DONE_MARK + document.title;
    const unmark = () => {
      if (document.hidden) {
        return;
      }
      document.removeEventListener("visibilitychange", unmark);
      if (document.title.startsWith(DONE_MARK)) {
        document.title = document.title.slice(DONE_MARK.length);
      }
    };
    document.addEventListener("visibilitychange", unmark);
  }
  const getOpenConversationId = () => {
    var _a;
    return ((_a = /\/c\/([^/?#]+)/.exec(location.pathname)) == null ? void 0 : _a[1]) ?? null;
  };
  const openNewChat = () => {
    var _a;
    history.pushState({
      usr: null,
      key: Math.random().toString(36).slice(2, 10),
      idx: (((_a = history.state) == null ? void 0 : _a.idx) ?? -1) + 1
    }, "", "/");
    window.dispatchEvent(new PopStateEvent("popstate", { state: history.state }));
  };
  function leaveConversation(conversationId) {
    if (conversationId && getOpenConversationId() === conversationId) {
      openNewChat();
    }
  }
  const ENTRY_MOUNT_ID = "dac-sidebar-entry";
  const CHAT_LINK = 'a[href*="/c/"]';
  const SECTION_HEADER = '[class~="group/sidebar-expando-section-header"]';
  const SECTION = '[class~="group/sidebar-expando-section"]';
  const RAIL = "#stage-sidebar-tiny-bar";
  const SHELL_SECTION = "section[data-app-action-sidebar-section]";
  const SHELL_CHATS_SECTION = `${SHELL_SECTION}[data-app-action-sidebar-section-heading="Recents"]`;
  const SHELL_SECTION_HEADER = '[class~="group/nav-section-title"]';
  const SHELL_SECTION_TOGGLE = "[data-app-action-sidebar-section-toggle]";
  const SHELL_RAIL = "nav[data-app-navigation-rail]";
  const SHELL_SIDEBAR_OPEN = "data-app-shell-sidebar-open";
  const SHELL_SIDEBAR_TOGGLE = 'button[aria-controls="app-shell-sidebar"]';
  const DOCK_TIMEOUT = 1e3;
  const DOCK_POLL = 50;
  const SHELL_PINNED_SECTION = `${SHELL_SECTION}[data-app-action-sidebar-section-heading="Pinned"]`;
  const SHELL_PROJECTS_SECTION = `${SHELL_SECTION}[data-app-action-sidebar-section-heading="Projects"]`;
  const SHELL_CHAT_ROW = "[data-sidebar-chatgpt-conversation-key]";
  const SHELL_PROJECT_ROW = "[data-app-action-sidebar-project-row]";
  const findSectionList = (section) => {
    const links = (section == null ? void 0 : section.querySelectorAll(CHAT_LINK)) ?? [];
    if (links.length === 0) {
      return null;
    }
    const roleList = section.querySelector(`[role="list"]:has(${CHAT_LINK})`);
    if (roleList) {
      return roleList;
    }
    let container = links[0].parentElement;
    while (container !== section && container.querySelectorAll(CHAT_LINK).length < links.length) {
      container = container.parentElement;
    }
    return container;
  };
  const findHistory = () => {
    var _a;
    return document.getElementById("history") ?? ((_a = document.querySelector(SHELL_CHAT_ROW)) == null ? void 0 : _a.closest('[role="list"]')) ?? findSectionList(document.querySelector(SHELL_CHATS_SECTION)) ?? null;
  };
  const describeChatRows = () => {
    var _a;
    const recents = document.querySelector(SHELL_CHATS_SECTION);
    const link = (recents == null ? void 0 : recents.querySelector(CHAT_LINK)) ?? Array.from(document.querySelectorAll(CHAT_LINK)).find((item) => !item.closest("main"));
    const names = /* @__PURE__ */ new Set();
    for (let current = link, depth = 0; current && depth < 10 && !current.matches(SHELL_SECTION); current = current.parentElement, depth++) {
      Object.keys(current.dataset).forEach((name) => names.add(name));
    }
    return {
      chatRowAttrs: link ? Array.from(names).sort().join(",") : null,
      chatRowSection: ((_a = link == null ? void 0 : link.closest(SHELL_SECTION)) == null ? void 0 : _a.dataset.appActionSidebarSectionHeading) ?? null,
      recentsChats: (recents == null ? void 0 : recents.querySelectorAll(CHAT_LINK).length) ?? null,
      recentsKeyRows: (recents == null ? void 0 : recents.querySelectorAll(SHELL_CHAT_ROW).length) ?? null,
      recentsRoleList: recents ? Boolean(recents.querySelector('[role="list"]')) : null
    };
  };
  const countHistoryChatLinks = () => Array.from(document.querySelectorAll(CHAT_LINK)).filter((link) => !link.closest(`main, [role="dialog"], ${SHELL_PINNED_SECTION}, ${SHELL_PROJECTS_SECTION}`)).length;
  const findPinnedList = () => document.querySelector(`${SHELL_PINNED_SECTION} [role="list"]`);
  const findClassicSectionLists = () => Array.from(document.querySelectorAll(SECTION)).filter((section) => !section.querySelector("#history")).map((section) => section.querySelector(":scope > ul")).filter((list) => list == null ? void 0 : list.querySelector(CHAT_LINK));
  const isProjectPage = () => /^\/g\/g-p-[^/]+\/project\/?$/.test(location.pathname);
  const findProjectPageList = () => isProjectPage() ? document.querySelector(`main ol:has(${CHAT_LINK})`) : null;
  const findProjectPageHeader = () => {
    var _a;
    return isProjectPage() ? ((_a = document.querySelector("main h1")) == null ? void 0 : _a.parentElement) ?? null : null;
  };
  const findProjectRow = (projectId) => document.querySelector(`${SHELL_PROJECT_ROW}[data-app-action-sidebar-project-id="${CSS.escape(projectId)}"]`);
  const PROJECT_CONTAINER = "[data-sidebar-project-container-id]";
  const findProjectList = (projectRow) => {
    var _a;
    return ((_a = projectRow.closest(PROJECT_CONTAINER) ?? projectRow.parentElement) == null ? void 0 : _a.querySelector('[role="list"]')) ?? null;
  };
  const findShowMore = (list) => list.querySelector(':scope > [role="listitem"]:not(:has(a)) > button');
  const findChatLists = () => [
    findHistory(),
    findPinnedList(),
    ...findClassicSectionLists(),
    ...Array.from(document.querySelectorAll(SHELL_PROJECT_ROW), findProjectList),
    findProjectPageList()
  ].filter(Boolean);
  const findChatRow = (link) => link.closest(`${SHELL_SECTION} [role="listitem"], main li`) ?? link;
  const findCheckboxSlot = (link) => link.closest("main") ? link.firstElementChild ?? link : link;
  const findShellChatsSection = () => {
    var _a;
    return ((_a = document.querySelector(SHELL_CHAT_ROW)) == null ? void 0 : _a.closest(SHELL_SECTION)) ?? document.querySelector(SHELL_CHATS_SECTION);
  };
  const findShellSectionHeader = (section) => {
    var _a;
    return (section == null ? void 0 : section.querySelector(SHELL_SECTION_HEADER)) ?? ((_a = section == null ? void 0 : section.querySelector(SHELL_SECTION_TOGGLE)) == null ? void 0 : _a.closest(`${SHELL_SECTION} > * > *`)) ?? null;
  };
  const findHeader = () => {
    var _a, _b, _c;
    return ((_b = (_a = document.getElementById("history")) == null ? void 0 : _a.parentElement) == null ? void 0 : _b.querySelector(`:scope > ${SECTION_HEADER}`)) ?? ((_c = document.querySelector(`${SECTION_HEADER} a[data-trailing-button][href="/"]`)) == null ? void 0 : _c.closest(SECTION_HEADER)) ?? findShellSectionHeader(findShellChatsSection()) ?? null;
  };
  const findSectionToggle = (header) => (header == null ? void 0 : header.querySelector(`:scope > button[aria-expanded], ${SHELL_SECTION_TOGGLE}`)) ?? null;
  const isChatsCollapsed = (header) => {
    var _a;
    return ((_a = findSectionToggle(header)) == null ? void 0 : _a.getAttribute("aria-expanded")) === "false";
  };
  const hasChats = () => findChatLists().some((list) => list.querySelector(CHAT_LINK));
  const getPageKind = () => location.pathname.split("/")[1] || "home";
  const expandChats = () => {
    const toggle = findSectionToggle(findHeader());
    if ((toggle == null ? void 0 : toggle.getAttribute("aria-expanded")) === "false") {
      toggle.click();
    }
  };
  const findRail = () => document.querySelector(`${RAIL}, ${SHELL_RAIL}`);
  const findRailGroup = () => {
    var _a, _b;
    return ((_b = (_a = document.querySelector(`${RAIL} [data-testid="create-new-chat-button"]`)) == null ? void 0 : _a.parentElement) == null ? void 0 : _b.parentElement) ?? document.querySelector(`${SHELL_RAIL} > [class~="group/nav-list"]`) ?? null;
  };
  const isSidebarCollapsed = () => {
    var _a;
    return ((_a = document.querySelector(`[${SHELL_SIDEBAR_OPEN}]`)) == null ? void 0 : _a.getAttribute(SHELL_SIDEBAR_OPEN)) === "false";
  };
  const dockSidebar = async () => {
    var _a;
    if (!isSidebarCollapsed()) {
      return true;
    }
    (_a = document.querySelector(SHELL_SIDEBAR_TOGGLE)) == null ? void 0 : _a.click();
    const deadline = Date.now() + DOCK_TIMEOUT;
    while (isSidebarCollapsed() && Date.now() < deadline) {
      await sleep$1(DOCK_POLL);
    }
    return !isSidebarCollapsed();
  };
  const isVisible = (element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && element.checkVisibility({
      checkOpacity: true,
      checkVisibilityCSS: true,
      opacityProperty: true,
      visibilityProperty: true
    });
  };
  const MAX_ATTEMPTS = 5;
  const PARALLEL = 2;
  const ESTIMATE_PER_CHAT = 7e3;
  const QUEUE_LOCK = "dac-bulk-queue";
  const TAB_ID = crypto.randomUUID();
  const BACKGROUND_NOTICE_TTL = 5e3;
  const RESULT_TTL = 4e3;
  const RETRY_DELAYS = [5e3, 15e3, 3e4, 6e4, 12e4];
  const MARKUP_CHECK_DELAY = 1e4;
  const HISTORY_SYNC_DELAY = 200;
  const PROJECT_LOAD_TIMEOUT = 8e3;
  const PROJECT_LOAD_POLL = 100;
  const CHAT_RESULT = Object.freeze({
    SUCCESS: "success",
    FAILED: "failed",
    FATAL: "fatal",
    STOPPED: "stopped",
    REQUEUE: "requeue"
  });
  const FATAL_ERRORS = ["no-auth", "timeout", "unknown-action", "exception"];
  const FATAL_STATUSES = [401, 403];
  const NOT_FOUND_SUSPICIOUS = 3;
  const RETRIABLE_ERRORS = ["network", "slow"];
  const RETRIABLE_STATUSES = [429, 500, 502, 503, 504];
  const isFatalResult = (result) => FATAL_ERRORS.includes(result.error) || FATAL_STATUSES.includes(result.status);
  const isRetriableResult = (result) => RETRIABLE_ERRORS.includes(result.error) || RETRIABLE_STATUSES.includes(result.status);
  const useBulkActionsStore = /* @__PURE__ */ defineStore(
    "dac-bulk-actions",
    () => {
      const notificationStore = useNotificationsStore();
      const i18n2 = useI18n();
      const isBulkActionsModeEnable = ref(false);
      const isAllChatsSelected = ref(false);
      const countChatsSelected = ref(0);
      const bulkStatus = ref(BULK_STATUS.IDLE);
      const bulkAction = ref(null);
      const bulkTotal = ref(0);
      const bulkDone = ref(0);
      const bulkFailed = ref(0);
      const cooldownLeft = ref(0);
      const pendingCount = ref(0);
      const isStopping = ref(false);
      const isRunning2 = computed(() => bulkStatus.value !== BULK_STATUS.IDLE);
      const isBackground = ref(false);
      const isElsewhere = ref(false);
      const runPercent = computed(() => bulkTotal.value ? Math.min(100, Math.round((bulkDone.value + bulkFailed.value) / bulkTotal.value * 100)) : 0);
      const runStartedAt = ref(0);
      const runStartProcessed = ref(0);
      const etaMinutes = computed(() => {
        const processed = bulkDone.value + bulkFailed.value;
        const processedThisRun = processed - runStartProcessed.value;
        const perChat = processedThisRun >= PARALLEL ? (Date.now() - runStartedAt.value) / processedThisRun : ESTIMATE_PER_CHAT;
        return Math.max(1, Math.ceil((bulkTotal.value - processed) * perChat / 6e4));
      });
      const isCooldown = computed(() => bulkStatus.value === BULK_STATUS.COOLDOWN);
      const isDeleting = computed(() => isRunning2.value && bulkAction.value === ACTIONS.DELETING);
      const hasPendingQueue = computed(() => !isRunning2.value && pendingCount.value > 0);
      let queue2 = null;
      let mirrored = null;
      let isClaiming = false;
      let stopRequested = false;
      let isInterrupted = false;
      let isRateLimitReported = false;
      let fatalReason = null;
      let fatalDetail = null;
      let runSucceeded = 0;
      let runNotFound = 0;
      let runFailed = 0;
      let lastFailure = null;
      let cooldownUntil = 0;
      let parallel = PARALLEL;
      const stateStore = useStateStore();
      watch(
        isBulkActionsModeEnable,
        async (newValue) => {
          if (newValue === true) {
            syncHistory();
            observePage();
            checkChatGptMarkup();
          } else {
            if (!isBackground.value) {
              stopBulkAction();
            }
            stopObservingPage();
            removeCheckboxesFromChats();
            removeCheckboxesToTimestamps();
            reset();
          }
          checkAllChatsSelected();
        }
      );
      const checkChatGptMarkup = () => {
        setTimeout(() => {
          if (!isBulkActionsModeEnable.value || findHistory()) {
            return;
          }
          const chatLinks = countHistoryChatLinks();
          if (chatLinks === 0) {
            return;
          }
          reportError("chatgpt.history_missing", null, {
            chatLinks,
            page: getPageKind(),
            width: window.innerWidth,
            ...describeChatRows()
          });
        }, MARKUP_CHECK_DELAY);
      };
      let pageObserver = null;
      let historySyncTimer = null;
      const syncHistory = () => {
        historySyncTimer = null;
        if (!isBulkActionsModeEnable.value) {
          return;
        }
        addCheckboxesToChats();
        addCheckboxesToProjects();
        addProjectPageCheckbox();
        addCheckboxesToTimestamps();
        checkAllChatsSelected();
      };
      const scheduleHistorySync = () => {
        if (!historySyncTimer) {
          historySyncTimer = setTimeout(syncHistory, HISTORY_SYNC_DELAY);
        }
      };
      const observePage = () => {
        pageObserver = new MutationObserver(scheduleHistorySync);
        pageObserver.observe(document.body, {
          childList: true,
          subtree: true
        });
      };
      const stopObservingPage = () => {
        pageObserver == null ? void 0 : pageObserver.disconnect();
        pageObserver = null;
        clearTimeout(historySyncTimer);
        historySyncTimer = null;
      };
      const reset = () => {
        isAllChatsSelected.value = false;
        countChatsSelected.value = 0;
      };
      const getChatKey = (chatItem) => (chatItem == null ? void 0 : chatItem.getAttribute("href")) ?? null;
      const getConversationId = (key) => {
        const match = /\/c\/([^/?#]+)/.exec(key ?? "");
        return match ? match[1] : null;
      };
      const getLinkId = (link) => getConversationId(getChatKey(link));
      const getCheckboxId = (checkbox) => getLinkId(checkbox.closest("a"));
      const findChatCheckboxes = () => findChatLists().flatMap((list) => Array.from(list.querySelectorAll(".dac-dialog-checkbox")));
      const findCheckedIds = () => new Set(findChatCheckboxes().filter((checkbox) => checkbox.checked).map(getCheckboxId).filter(Boolean));
      const findChatLinks = (key) => findChatLists().flatMap((list) => Array.from(list.querySelectorAll(CHAT_LINK))).filter((link) => getLinkId(link) === getConversationId(key));
      let isProjectPageAllSelected = false;
      const checkAllChatsSelected = () => {
        var _a;
        const historyCheckboxes = Array.from(((_a = findHistory()) == null ? void 0 : _a.querySelectorAll(".dac-dialog-checkbox")) ?? []);
        isAllChatsSelected.value = historyCheckboxes.length > 0 && historyCheckboxes.every((checkbox) => checkbox.checked);
        countChatsSelected.value = findCheckedIds().size;
        syncProjectCheckboxes();
        syncProjectPageCheckbox();
      };
      const setChatsChecked = (ids, checked) => {
        findChatCheckboxes().filter((checkbox) => ids.has(getCheckboxId(checkbox))).forEach((checkbox) => {
          checkbox.checked = checked;
        });
        checkAllChatsSelected();
      };
      const setAllChatsChecked = (checked) => {
        var _a;
        const ids = checked ? new Set(Array.from(((_a = findHistory()) == null ? void 0 : _a.querySelectorAll(CHAT_LINK)) ?? [], getLinkId)) : findCheckedIds();
        setChatsChecked(ids, checked);
      };
      const addCheckboxesToTimestamps = () => {
        const history2 = findHistory();
        if (!history2) {
          return;
        }
        const timestamps = history2.querySelectorAll("h2");
        timestamps.forEach((timestamp, index) => {
          if (timestamp.querySelector(".dac-timestamp-checkbox")) {
            return;
          }
          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.classList.add("dac-timestamp-checkbox");
          checkbox.dataset.timestampId = index;
          checkbox.addEventListener("change", () => {
            selectChatsByTimestamp(checkbox);
          });
          timestamp.prepend(checkbox);
        });
      };
      const removeCheckboxesToTimestamps = () => {
        const historyBlock = findHistory();
        if (!historyBlock) {
          return;
        }
        const timestampCheckboxes = historyBlock.querySelectorAll(".dac-timestamp-checkbox");
        timestampCheckboxes.forEach((checkbox) => {
          checkbox.remove();
        });
      };
      const selectChatsByTimestamp = (timestampCheckbox) => {
        const history2 = findHistory();
        const heading = timestampCheckbox.closest("h2");
        if (!history2 || !heading) {
          return;
        }
        const headings = Array.from(history2.querySelectorAll("h2"));
        const nextHeading = headings[headings.indexOf(heading) + 1] ?? null;
        const checkboxes = Array.from(history2.querySelectorAll(".dac-dialog-checkbox")).filter(
          (checkbox) => heading.compareDocumentPosition(checkbox) & Node.DOCUMENT_POSITION_FOLLOWING && (!nextHeading || nextHeading.compareDocumentPosition(checkbox) & Node.DOCUMENT_POSITION_PRECEDING)
        );
        if (checkboxes.length === 0) {
          reportError("chatgpt.date_group_empty", null, { groups: headings.length });
        }
        checkboxes.forEach((dialog) => {
          dialog.checked = timestampCheckbox.checked;
        });
        checkAllChatsSelected();
      };
      const addCheckboxesToChats = () => {
        const history2 = findHistory();
        const projectPageList = findProjectPageList();
        const checkedIds = findCheckedIds();
        findChatLists().forEach((list) => {
          list.querySelectorAll(CHAT_LINK).forEach((dialog) => {
            if (dialog.dataset.dacRemoved === "true" || dialog.querySelector(".dac-dialog-checkbox")) {
              return;
            }
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.classList.add("dac-dialog-checkbox");
            checkbox.checked = isAllChatsSelected.value && list === history2 || isProjectPageAllSelected && list === projectPageList || checkedIds.has(getLinkId(dialog));
            checkbox.addEventListener("change", () => {
              setChatsChecked(/* @__PURE__ */ new Set([getCheckboxId(checkbox)]), checkbox.checked);
            });
            checkbox.addEventListener("click", (e) => {
              e.stopPropagation();
            });
            findCheckboxSlot(dialog).prepend(checkbox);
            if (!dialog.dataset.hasCheckboxListener) {
              dialog.addEventListener("click", handleCheckboxClick);
              dialog.dataset.hasCheckboxListener = "true";
            }
          });
        });
      };
      const removeCheckboxesFromChats = () => {
        document.querySelectorAll(".dac-dialog-checkbox").forEach((checkbox) => {
          checkbox.remove();
        });
        document.querySelectorAll("[data-has-checkbox-listener]").forEach((dialog) => {
          dialog.style.pointerEvents = "";
          dialog.style.cursor = "";
          dialog.removeEventListener("click", handleCheckboxClick);
          delete dialog.dataset.hasCheckboxListener;
        });
        removeCheckboxesFromProjects();
      };
      const loadingProjects = /* @__PURE__ */ new Set();
      const waitFor = async (check) => {
        const deadline = Date.now() + PROJECT_LOAD_TIMEOUT;
        while (Date.now() < deadline) {
          if (check()) {
            return true;
          }
          await sleep$1(PROJECT_LOAD_POLL);
        }
        return false;
      };
      const findProjectChatLinks = (projectId) => {
        const row = findProjectRow(projectId);
        const list = row ? findProjectList(row) : null;
        return Array.from((list == null ? void 0 : list.querySelectorAll(CHAT_LINK)) ?? []).filter((link) => link.dataset.dacRemoved !== "true");
      };
      const findProjectShowMore = (projectId) => {
        const row = findProjectRow(projectId);
        const list = row ? findProjectList(row) : null;
        return list ? findShowMore(list) : null;
      };
      const loadProjectChats = async (projectId) => {
        const row = findProjectRow(projectId);
        if ((row == null ? void 0 : row.getAttribute("aria-expanded")) === "false") {
          row.click();
        }
        if (!await waitFor(() => findProjectChatLinks(projectId).length > 0)) {
          return;
        }
        while (isBulkActionsModeEnable.value) {
          const showMore = findProjectShowMore(projectId);
          if (!showMore) {
            return;
          }
          const loaded = findProjectChatLinks(projectId).length;
          showMore.click();
          if (!await waitFor(() => findProjectChatLinks(projectId).length > loaded)) {
            return;
          }
        }
      };
      const selectProjectChats = async (projectId, checked) => {
        if (checked) {
          loadingProjects.add(projectId);
          syncProjectCheckboxes();
          try {
            await loadProjectChats(projectId);
          } finally {
            loadingProjects.delete(projectId);
          }
          if (!isBulkActionsModeEnable.value) {
            return;
          }
          addCheckboxesToChats();
        }
        setChatsChecked(new Set(findProjectChatLinks(projectId).map(getLinkId)), checked);
      };
      const addCheckboxesToProjects = () => {
        document.querySelectorAll(SHELL_PROJECT_ROW).forEach((row) => {
          var _a;
          if (row.querySelector(".dac-project-checkbox")) {
            return;
          }
          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.classList.add("dac-project-checkbox");
          checkbox.addEventListener("click", (e) => {
            e.stopPropagation();
          });
          checkbox.addEventListener("keydown", (e) => {
            e.stopPropagation();
          });
          checkbox.addEventListener("change", () => {
            var _a2;
            const projectId = (_a2 = checkbox.closest(SHELL_PROJECT_ROW)) == null ? void 0 : _a2.dataset.appActionSidebarProjectId;
            if (projectId) {
              selectProjectChats(projectId, checkbox.checked).catch((e) => reportError("project.select", e));
            }
          });
          (_a = row.firstElementChild) == null ? void 0 : _a.prepend(checkbox);
        });
      };
      const removeCheckboxesFromProjects = () => {
        document.querySelectorAll(".dac-project-checkbox").forEach((checkbox) => {
          checkbox.remove();
        });
        loadingProjects.clear();
      };
      const syncProjectCheckboxes = () => {
        document.querySelectorAll(`${SHELL_PROJECT_ROW} .dac-project-checkbox`).forEach((checkbox) => {
          var _a;
          const projectId = ((_a = checkbox.closest(SHELL_PROJECT_ROW)) == null ? void 0 : _a.dataset.appActionSidebarProjectId) ?? "";
          const isLoading = loadingProjects.has(projectId);
          const chats = findProjectChatLinks(projectId).map((link) => link.querySelector(".dac-dialog-checkbox")).filter(Boolean);
          const checkedCount = chats.filter((chat) => chat.checked).length;
          checkbox.classList.toggle("dac-checkbox--busy", isLoading);
          checkbox.disabled = isLoading;
          checkbox.checked = checkedCount > 0 && checkedCount === chats.length && !findProjectShowMore(projectId);
          checkbox.indeterminate = checkedCount > 0 && !checkbox.checked;
        });
      };
      const findProjectPageCheckboxes = () => {
        var _a;
        return Array.from(((_a = findProjectPageList()) == null ? void 0 : _a.querySelectorAll(".dac-dialog-checkbox")) ?? []);
      };
      const addProjectPageCheckbox = () => {
        const header = findProjectPageHeader();
        if (!header || !findProjectPageList() || header.querySelector(":scope > .dac-project-checkbox")) {
          return;
        }
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("dac-project-checkbox");
        checkbox.addEventListener("change", () => {
          setChatsChecked(new Set(findProjectPageCheckboxes().map(getCheckboxId)), checkbox.checked);
        });
        header.prepend(checkbox);
      };
      const syncProjectPageCheckbox = () => {
        var _a;
        const chats = findProjectPageCheckboxes();
        const checkedCount = chats.filter((chat) => chat.checked).length;
        isProjectPageAllSelected = checkedCount > 0 && checkedCount === chats.length;
        const checkbox = (_a = findProjectPageHeader()) == null ? void 0 : _a.querySelector(":scope > .dac-project-checkbox");
        if (checkbox) {
          checkbox.checked = isProjectPageAllSelected;
          checkbox.indeterminate = checkedCount > 0 && !isProjectPageAllSelected;
        }
      };
      function handleCheckboxClick(e) {
        e.preventDefault();
        const checkbox = this.querySelector(".dac-dialog-checkbox");
        if (checkbox) {
          checkbox.checked = !checkbox.checked;
          checkbox.dispatchEvent(new Event("change"));
        }
      }
      const collectSelectedKeys = () => {
        const checked = findChatCheckboxes().filter((checkbox) => checkbox.checked);
        const keys = /* @__PURE__ */ new Map();
        checked.forEach((checkbox) => {
          const id2 = getCheckboxId(checkbox);
          if (id2 && !keys.has(id2)) {
            keys.set(id2, getChatKey(checkbox.closest("a")));
          }
        });
        if (checked.length > 0 && keys.size === 0) {
          reportError("chatgpt.conversation_id_missing", null, { selected: checked.length });
        }
        return Array.from(keys.values());
      };
      const hideLink = (chatItem) => {
        var _a;
        chatItem.dataset.dacRemoved = "true";
        findChatRow(chatItem).style.display = "none";
        (_a = chatItem.querySelector(".dac-dialog-checkbox")) == null ? void 0 : _a.remove();
      };
      const hideChatItem = (key) => {
        findChatLinks(key).forEach(hideLink);
      };
      const hiddenKeys = /* @__PURE__ */ new Set();
      let hiddenObserver = null;
      let hiddenSyncTimer = null;
      const rehideChats = () => {
        hiddenSyncTimer = null;
        const ids = new Set(Array.from(hiddenKeys, getConversationId));
        findChatLists().flatMap((list) => Array.from(list.querySelectorAll(CHAT_LINK))).filter((link) => link.dataset.dacRemoved !== "true" && ids.has(getLinkId(link))).forEach(hideLink);
      };
      const watchHiddenChats = () => {
        if (hiddenObserver) {
          return;
        }
        hiddenObserver = new MutationObserver(() => {
          hiddenSyncTimer ?? (hiddenSyncTimer = setTimeout(rehideChats, HISTORY_SYNC_DELAY));
        });
        hiddenObserver.observe(document.body, { childList: true, subtree: true });
      };
      const stopWatchingHiddenChats = () => {
        hiddenObserver == null ? void 0 : hiddenObserver.disconnect();
        hiddenObserver = null;
        clearTimeout(hiddenSyncTimer);
        hiddenSyncTimer = null;
      };
      const showChat = (key) => {
        if (!hiddenKeys.delete(key)) {
          return;
        }
        findChatLinks(key).forEach((chatItem) => {
          delete chatItem.dataset.dacRemoved;
          findChatRow(chatItem).style.display = "";
        });
        if (hiddenKeys.size === 0) {
          stopWatchingHiddenChats();
        }
        scheduleHistorySync();
      };
      const hidePending = (keys) => {
        keys.forEach((key) => {
          hiddenKeys.add(key);
          hideChatItem(key);
        });
        watchHiddenChats();
      };
      const sendToBackground = () => {
        if (!isRunning2.value) {
          return;
        }
        hidePending((isElsewhere.value ? mirrored : queue2).pending);
        isBackground.value = true;
        isBulkActionsModeEnable.value = false;
      };
      const setChatBusy = (key, isBusy) => {
        findChatLinks(key).forEach((chatItem) => {
          var _a;
          (_a = chatItem.querySelector(".dac-dialog-checkbox")) == null ? void 0 : _a.classList.toggle("dac-checkbox--busy", isBusy);
        });
      };
      const waitForCooldown = async () => {
        while (!stopRequested && Date.now() < cooldownUntil) {
          const left = cooldownUntil - Date.now();
          bulkStatus.value = BULK_STATUS.COOLDOWN;
          cooldownLeft.value = Math.ceil(left / 1e3);
          await sleep$1(Math.min(250, left));
        }
        cooldownLeft.value = 0;
        if (bulkStatus.value === BULK_STATUS.COOLDOWN) {
          bulkStatus.value = BULK_STATUS.RUNNING;
        }
      };
      const coolDown = async (ms) => {
        cooldownUntil = Math.max(cooldownUntil, Date.now() + ms);
        await waitForCooldown();
      };
      const reportRateLimit = () => {
        if (isRateLimitReported) {
          return;
        }
        isRateLimitReported = true;
        notificationStore.addNotification(
          i18n2.t("notification.bulk_rate_limited"),
          NOTIFICATION_TYPE.NOTE,
          8e3
        );
      };
      const runConversationAction = (conversationId) => bulkAction.value === ACTIONS.DELETING ? deleteConversation(conversationId) : archiveConversation(conversationId);
      const processChat = async (key, workerIndex) => {
        const conversationId = getConversationId(key);
        if (!conversationId) {
          return CHAT_RESULT.FAILED;
        }
        for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
          await waitForCooldown();
          if (stopRequested || isInterrupted) {
            return CHAT_RESULT.STOPPED;
          }
          const result = await runConversationAction(conversationId);
          if (result.ok || result.status === 404) {
            hideChatItem(key);
            hiddenKeys.add(key);
            if (result.ok) {
              runSucceeded++;
            } else {
              runNotFound++;
            }
            return CHAT_RESULT.SUCCESS;
          }
          lastFailure = result;
          const isChatForbidden = result.status === 403 && runSucceeded > 0;
          if (isFatalResult(result) && !isChatForbidden) {
            fatalReason = result.error ?? `status-${result.status}`;
            fatalDetail = result.detail ?? null;
            return CHAT_RESULT.FATAL;
          }
          if (isChatForbidden || !isRetriableResult(result)) {
            return CHAT_RESULT.FAILED;
          }
          if (attempt === MAX_ATTEMPTS) {
            break;
          }
          if (stopRequested) {
            return CHAT_RESULT.STOPPED;
          }
          if (result.status === 429) {
            parallel = 1;
            reportRateLimit();
          }
          const delay = RETRY_DELAYS[Math.min(attempt - 1, RETRY_DELAYS.length - 1)];
          if (workerIndex >= parallel) {
            cooldownUntil = Math.max(cooldownUntil, Date.now() + delay);
            return CHAT_RESULT.REQUEUE;
          }
          await coolDown(delay);
        }
        return CHAT_RESULT.FAILED;
      };
      const persistQueue = async () => {
        pendingCount.value = queue2.pending.length;
        bulkDone.value = queue2.done;
        bulkFailed.value = queue2.failed;
        await saveQueue(queue2);
      };
      const runChat = async (key, workerIndex) => {
        let result;
        setChatBusy(key, true);
        try {
          result = await processChat(key, workerIndex);
        } finally {
          setChatBusy(key, false);
        }
        if (result === CHAT_RESULT.STOPPED || result === CHAT_RESULT.REQUEUE) {
          return result;
        }
        if (result === CHAT_RESULT.FATAL) {
          isInterrupted = true;
          return;
        }
        queue2.pending = queue2.pending.filter((item) => item !== key);
        queue2.lastDone = result === CHAT_RESULT.SUCCESS ? key : null;
        if (result === CHAT_RESULT.SUCCESS) {
          queue2.done++;
          leaveConversation(getConversationId(key));
        } else {
          queue2.failed++;
          runFailed++;
          showChat(key);
        }
        await persistQueue();
      };
      const runQueue = async () => {
        const keys = [...queue2.pending];
        let next = 0;
        const runWorker = async (index) => {
          while (index < parallel && next < keys.length && !stopRequested && !isInterrupted) {
            const key = keys[next++];
            if (await runChat(key, index) === CHAT_RESULT.REQUEUE) {
              keys.push(key);
            }
          }
        };
        await Promise.all(Array.from({ length: PARALLEL }, (_2, index) => runWorker(index)));
        await runWorker(0);
      };
      const notifyResult = ({ action, isStopped, isFatal, done, total }) => {
        if (isFatal) {
          notificationStore.addNotification(
            i18n2.t("notification.bulk_interrupted", { done, total }),
            NOTIFICATION_TYPE.ERROR,
            0
          );
          return;
        }
        const type = done === total ? NOTIFICATION_TYPE.SUCCESS : NOTIFICATION_TYPE.NOTE;
        if (isStopped) {
          notificationStore.addNotification(i18n2.t("notification.bulk_stopped", { done, total }), type, 5e3);
          return;
        }
        notificationStore.addNotification(
          i18n2.t(
            action === ACTIONS.DELETING ? "notification.bulk_deleted" : "notification.bulk_archived",
            { done, total }
          ),
          type,
          RESULT_TTL
        );
      };
      const finishBulkAction = async () => {
        const { action, done, total } = queue2;
        const isStopped = stopRequested;
        const isFatal = isInterrupted;
        queue2.pending.forEach(showChat);
        isBackground.value = false;
        if (runFailed > 0) {
          reportError("bulk.failed", null, {
            bulkAction: action,
            failed: runFailed,
            total,
            reason: lastFailure ? lastFailure.error ?? `status-${lastFailure.status}` : "no-conversation-id",
            detail: (lastFailure == null ? void 0 : lastFailure.detail) ?? null
          });
        }
        if (runNotFound >= NOT_FOUND_SUSPICIOUS && runSucceeded === 0) {
          const { planType = null, structure = null, accountSource = null, accountMatch = null } = await getAccountInfo();
          reportError("bulk.not_found", null, {
            bulkAction: action,
            notFound: runNotFound,
            total,
            planType,
            structure,
            accountSource,
            accountMatch,
            foreignBridge: isForeignBridgeSeen()
          });
        }
        if (isFatal) {
          reportError("bulk.fatal", null, {
            bulkAction: action,
            reason: fatalReason ?? "unknown",
            detail: fatalDetail,
            done,
            total
          });
          queue2.interruptedAt = Date.now();
          await saveQueue(queue2);
          pendingCount.value = queue2.pending.length;
        } else {
          await clearQueue();
          queue2 = null;
          pendingCount.value = 0;
        }
        stopRequested = false;
        isInterrupted = false;
        isRateLimitReported = false;
        isStopping.value = false;
        bulkStatus.value = BULK_STATUS.IDLE;
        bulkAction.value = null;
        cooldownLeft.value = 0;
        checkAllChatsSelected();
        if (!isStopped && !isFatal) {
          markTabDone();
        }
        notifyResult({ action, isStopped, isFatal, done, total });
      };
      const startBulkAction = async () => {
        stopRequested = false;
        isInterrupted = false;
        isRateLimitReported = false;
        fatalReason = null;
        fatalDetail = null;
        runSucceeded = 0;
        runNotFound = 0;
        runFailed = 0;
        lastFailure = null;
        runStartedAt.value = Date.now();
        runStartProcessed.value = queue2.done + queue2.failed;
        cooldownUntil = 0;
        parallel = PARALLEL;
        bulkAction.value = queue2.action;
        bulkTotal.value = queue2.total;
        bulkDone.value = queue2.done;
        bulkFailed.value = queue2.failed;
        pendingCount.value = queue2.pending.length;
        bulkStatus.value = BULK_STATUS.RUNNING;
        sendToBackground();
        notificationStore.addNotification(
          i18n2.t(
            queue2.action === ACTIONS.DELETING ? "notification.bulk_background_delete" : "notification.bulk_background_archive",
            { minutes: etaMinutes.value }
          ),
          NOTIFICATION_TYPE.NOTE,
          BACKGROUND_NOTICE_TTL
        );
        queue2.runner = TAB_ID;
        delete queue2.interruptedAt;
        await saveQueue(queue2);
        try {
          await runQueue();
        } catch (e) {
          reportError("bulk.crash", e, { bulkAction: queue2 == null ? void 0 : queue2.action });
          notificationStore.addNotification(
            i18n2.t("notification.error_generic"),
            NOTIFICATION_TYPE.ERROR
          );
        } finally {
          await finishBulkAction();
        }
      };
      const isExtensionAlive = () => {
        var _a;
        if ((_a = chrome.runtime) == null ? void 0 : _a.id) {
          return true;
        }
        notificationStore.addNotification(
          i18n2.t("notification.error_reload_page"),
          NOTIFICATION_TYPE.ERROR,
          8e3
        );
        return false;
      };
      const startBulkActionForSelection = async (action) => {
        if (isRunning2.value || !isExtensionAlive()) {
          return;
        }
        const keys = collectSelectedKeys();
        if (keys.length === 0) {
          return;
        }
        await navigator.locks.request(QUEUE_LOCK, { ifAvailable: true }, async (lock) => {
          if (!lock) {
            return;
          }
          queue2 = createQueue(action, keys);
          await startBulkAction();
        });
      };
      const deleteSelectedChats = async () => startBulkActionForSelection(ACTIONS.DELETING);
      const archiveSelectedChats = async () => startBulkActionForSelection(ACTIONS.ARCHIVING);
      const stopBulkAction = () => {
        if (!isRunning2.value) {
          return;
        }
        isStopping.value = true;
        if (isElsewhere.value) {
          requestStop(mirrored.startedAt);
          return;
        }
        stopRequested = true;
      };
      const onStopRequest = (startedAt) => {
        if (!isElsewhere.value && isRunning2.value && (queue2 == null ? void 0 : queue2.startedAt) === startedAt) {
          stopBulkAction();
        }
      };
      const adoptQueue = (saved) => {
        queue2 = saved;
        bulkAction.value = saved.action;
        bulkTotal.value = saved.total;
        bulkDone.value = saved.done;
        bulkFailed.value = saved.failed;
        pendingCount.value = saved.pending.length;
      };
      const dropQueue = () => {
        queue2 = null;
        pendingCount.value = 0;
      };
      const resumeBulkAction = () => {
        if (isRunning2.value || !queue2 || !isExtensionAlive()) {
          return;
        }
        claimQueue();
      };
      const discardQueue = async () => {
        dropQueue();
        await clearQueue();
      };
      const mirrorQueue = (saved) => {
        if (!isElsewhere.value) {
          isElsewhere.value = true;
          isBackground.value = true;
          bulkStatus.value = BULK_STATUS.RUNNING;
          runStartedAt.value = Date.now();
          runStartProcessed.value = saved.done + saved.failed;
        }
        mirrored = saved;
        bulkAction.value = saved.action;
        bulkTotal.value = saved.total;
        bulkDone.value = saved.done;
        bulkFailed.value = saved.failed;
        pendingCount.value = saved.pending.length;
        hidePending(saved.pending);
        leaveConversation(getConversationId(saved.lastDone));
      };
      const resetMirror = () => {
        isElsewhere.value = false;
        isBackground.value = false;
        isStopping.value = false;
        bulkStatus.value = BULK_STATUS.IDLE;
        bulkAction.value = null;
        pendingCount.value = 0;
        mirrored = null;
      };
      const finishMirror = () => {
        const { action, done, total, pending: pending2 } = mirrored;
        const isStoppedHere = isStopping.value;
        pending2.forEach(showChat);
        resetMirror();
        if (pending2.length === 0) {
          markTabDone();
          notifyResult({ action, isStopped: false, isFatal: false, done, total });
        } else if (isStoppedHere) {
          notifyResult({ action, isStopped: true, isFatal: false, done, total });
        }
      };
      const interruptMirror = (saved) => {
        saved.pending.forEach(showChat);
        resetMirror();
        adoptQueue(saved);
        notifyResult({ action: saved.action, isStopped: false, isFatal: true, done: saved.done, total: saved.total });
      };
      const onStoredQueue = (saved) => {
        if ((saved == null ? void 0 : saved.runner) === TAB_ID) {
          return;
        }
        if (!saved) {
          if (isElsewhere.value) {
            finishMirror();
          } else if (!isRunning2.value) {
            dropQueue();
          }
          return;
        }
        if (saved.interruptedAt) {
          if (isElsewhere.value) {
            interruptMirror(saved);
          } else if (!isRunning2.value) {
            adoptQueue(saved);
          }
          return;
        }
        if (!isElsewhere.value && (isRunning2.value || saved.pending.length === 0)) {
          return;
        }
        mirrorQueue(saved);
        claimQueue();
      };
      const claimQueue = () => {
        if (isClaiming) {
          return;
        }
        isClaiming = true;
        const claimedAt = Date.now();
        navigator.locks.request(QUEUE_LOCK, async () => {
          const saved = await loadQueue();
          if (!saved || saved.interruptedAt > claimedAt || !isExtensionAlive()) {
            return;
          }
          if (isElsewhere.value && isStopping.value) {
            mirrored = saved;
            finishMirror();
            await clearQueue();
            return;
          }
          isElsewhere.value = false;
          mirrored = null;
          queue2 = saved;
          await startBulkAction();
        }).catch((e) => reportError("queue.claim", e)).finally(() => {
          isClaiming = false;
        });
      };
      const connectQueue = async () => {
        listenQueue({ onQueue: onStoredQueue, onStop: onStopRequest });
        const saved = await loadQueue();
        if (!saved || isRunning2.value) {
          return;
        }
        if (!saved.interruptedAt) {
          mirrorQueue(saved);
        }
        claimQueue();
      };
      return {
        isBulkActionsModeEnable,
        isAllChatsSelected,
        countChatsSelected,
        isDeleting,
        isRunning: isRunning2,
        isCooldown,
        bulkTotal,
        bulkDone,
        bulkFailed,
        cooldownLeft,
        etaMinutes,
        isBackground,
        runPercent,
        sendToBackground,
        pendingCount,
        isStopping,
        hasPendingQueue,
        setAllChatsChecked,
        deleteSelectedChats,
        archiveSelectedChats,
        stopBulkAction,
        resumeBulkAction,
        discardQueue,
        connectQueue
      };
    }
  );
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _hoisted_1$9 = ["stroke-dashoffset"];
  const _hoisted_2$9 = { class: "dac-entry__busy" };
  const SYNC_DELAY = 200;
  const VISIBILITY_CHECK_INTERVAL = 1e3;
  const HIDDEN_CONFIRM_DELAY = 300;
  const TRASH_PATH = "M6.26389 0.0142253C5.82591 0.0444507 5.63376 0.095834 5.33424 0.265096C4.92451 0.49481 4.55999 0.957259 4.41305 1.4318C4.37915 1.53759 4.33959 1.77939 4.32263 1.96679L4.29155 2.31136H2.35311C0.52205 2.31136 0.409022 2.31438 0.298819 2.36879C-0.0996063 2.56223 -0.0996063 3.20905 0.298819 3.4025C0.397719 3.45086 0.488142 3.45993 0.91765 3.45993H1.4178V6.73032C1.4178 10.9649 1.43475 11.3216 1.66081 12.0167C1.86709 12.6575 2.18357 13.1925 2.64698 13.6912C3.23473 14.323 3.95246 14.734 4.75497 14.9003C5.40488 15.0332 8.53294 15.0332 9.23089 14.9003C10.0193 14.7522 10.7624 14.326 11.3643 13.6791C11.8164 13.1925 12.1244 12.6666 12.3392 12.0137C12.5624 11.3246 12.5794 10.9649 12.5794 6.73032V3.45993H13.0795C13.5288 3.45993 13.591 3.45388 13.7012 3.39645C14.0968 3.19092 14.0996 2.58641 13.7096 2.37181C13.6023 2.31438 13.5401 2.31136 11.6525 2.31136H9.70561L9.67453 1.96981C9.65757 1.78544 9.61801 1.54363 9.58693 1.43482C9.38631 0.751726 8.74769 0.159307 8.08648 0.0474733C7.83499 0.00515763 6.71318 -0.0160002 6.26389 0.0142253ZM7.94519 1.19604C8.13452 1.23836 8.33514 1.38646 8.44534 1.56479C8.55272 1.73405 8.58663 1.85798 8.60076 2.12094L8.61206 2.31136H6.99858H5.3851L5.3964 2.12094C5.41053 1.85798 5.44444 1.73405 5.55182 1.56781C5.66202 1.38948 5.83156 1.25951 6.01523 1.20511C6.19043 1.15675 7.73326 1.14768 7.94519 1.19604ZM5.49813 5.09512C5.55747 5.13744 5.63094 5.23114 5.6705 5.31577L5.74114 5.4669V8.25066C5.74114 10.2486 5.73266 11.0677 5.71006 11.1402C5.63941 11.3639 5.42183 11.5301 5.20425 11.5301C4.98102 11.5301 4.75214 11.3548 4.69563 11.1402C4.67302 11.0677 4.66737 10.1216 4.67302 8.2023L4.6815 5.37622L4.75779 5.25229C4.9132 5.00142 5.26642 4.92586 5.49813 5.09512ZM9.10091 5.10419C9.1659 5.15255 9.23937 5.24625 9.27328 5.31577C9.32979 5.44271 9.32979 5.48805 9.32979 8.25973C9.32979 11.3185 9.33544 11.1886 9.17438 11.3639C8.90593 11.648 8.47077 11.5573 8.30971 11.1825C8.25885 11.0677 8.25602 10.9226 8.25602 8.26577C8.25602 5.61198 8.25885 5.46387 8.30971 5.34902C8.41143 5.11628 8.59228 4.99538 8.82681 5.01049C8.94549 5.01654 9.01614 5.04072 9.10091 5.10419Z";
  const RING_RADIUS$1 = 5.5;
  const _sfc_main$b = {
    __name: "DacSidebarEntry",
    setup(__props) {
      const bulkActionsStore = useBulkActionsStore();
      const RING_LENGTH = 2 * Math.PI * RING_RADIUS$1;
      const ringOffset = computed(() => RING_LENGTH * (1 - bulkActionsStore.runPercent / 100));
      const isBackgroundShown = computed(() => bulkActionsStore.isBackground && !bulkActionsStore.isBulkActionsModeEnable);
      const target = ref(null);
      const syncMount = (container, id2) => {
        if (!container || !isVisible(container)) {
          return null;
        }
        let mount = container.querySelector(`#${id2}`);
        if (!mount) {
          mount = document.createElement("div");
          mount.id = id2;
          container.append(mount);
        }
        return mount;
      };
      const canSelect = (header) => bulkActionsStore.isBulkActionsModeEnable || bulkActionsStore.isBackground || hasChats() || isChatsCollapsed(header);
      let hiddenTimer = null;
      let wasCollapsed = isSidebarCollapsed();
      const cancelLeave = () => {
        clearTimeout(hiddenTimer);
        hiddenTimer = null;
      };
      const leaveSelection = () => {
        cancelLeave();
        if (!bulkActionsStore.isBulkActionsModeEnable) {
          return;
        }
        if (bulkActionsStore.isRunning) {
          bulkActionsStore.sendToBackground();
        } else {
          bulkActionsStore.isBulkActionsModeEnable = false;
        }
      };
      const sync = () => {
        const header = findHeader();
        target.value = canSelect(header) ? syncMount(header, ENTRY_MOUNT_ID) : null;
        const isCollapsed = isSidebarCollapsed();
        const isJustCollapsed = isCollapsed && !wasCollapsed;
        wasCollapsed = isCollapsed;
        if (!bulkActionsStore.isBulkActionsModeEnable || target.value && !isJustCollapsed) {
          cancelLeave();
          return;
        }
        if (isJustCollapsed) {
          leaveSelection();
          return;
        }
        hiddenTimer ?? (hiddenTimer = setTimeout(() => {
          hiddenTimer = null;
          if (!syncMount(findHeader(), ENTRY_MOUNT_ID)) {
            leaveSelection();
          }
        }, HIDDEN_CONFIRM_DELAY));
      };
      let isMarkupReported = false;
      const checkMarkup = () => {
        const history2 = findHistory();
        if (isMarkupReported || target.value || !history2 || !isVisible(history2)) {
          return;
        }
        const chatLinks = history2.querySelectorAll(CHAT_LINK).length;
        if (chatLinks === 0) {
          return;
        }
        isMarkupReported = true;
        reportError("chatgpt.header_missing", null, { chatLinks, page: getPageKind(), width: window.innerWidth });
      };
      let syncTimer = null;
      const scheduleSync = () => {
        if (syncTimer) {
          return;
        }
        syncTimer = setTimeout(() => {
          syncTimer = null;
          sync();
        }, SYNC_DELAY);
      };
      let observer = null;
      let visibilityTimer = null;
      onMounted(() => {
        sync();
        observer = new MutationObserver(scheduleSync);
        observer.observe(document.body, { childList: true, subtree: true });
        visibilityTimer = setInterval(() => {
          sync();
          checkMarkup();
        }, VISIBILITY_CHECK_INTERVAL);
        window.addEventListener("resize", scheduleSync);
      });
      onBeforeUnmount(() => {
        var _a;
        observer == null ? void 0 : observer.disconnect();
        clearTimeout(syncTimer);
        clearInterval(visibilityTimer);
        clearTimeout(hiddenTimer);
        window.removeEventListener("resize", scheduleSync);
        (_a = document.getElementById(ENTRY_MOUNT_ID)) == null ? void 0 : _a.remove();
      });
      let isDockReported = false;
      const toggle = async () => {
        const isEnabling = !bulkActionsStore.isBulkActionsModeEnable;
        if (isEnabling) {
          if (!await dockSidebar() && !isDockReported) {
            isDockReported = true;
            reportError("chatgpt.sidebar_dock", null, { page: getPageKind(), width: window.innerWidth });
          }
          expandChats();
        }
        bulkActionsStore.isBulkActionsModeEnable = isEnabling;
      };
      return (_ctx, _cache) => {
        return target.value ? (openBlock(), createBlock(Teleport, {
          key: 0,
          to: target.value
        }, [
          isBackgroundShown.value ? (openBlock(), createElementBlock("button", {
            key: 0,
            type: "button",
            class: "dac-entry dac-entry--progress",
            onClick: withModifiers(toggle, ["stop", "prevent"])
          }, [
            (openBlock(), createElementBlock("svg", {
              class: normalizeClass(["dac-entry__ring", { "dac-entry__ring--archive": !unref(bulkActionsStore).isDeleting }]),
              viewBox: "0 0 14 14"
            }, [
              createBaseVNode("circle", {
                class: "dac-entry__ring-track",
                cx: "7",
                cy: "7",
                r: RING_RADIUS$1
              }),
              createBaseVNode("circle", {
                class: "dac-entry__ring-value",
                cx: "7",
                cy: "7",
                r: RING_RADIUS$1,
                "stroke-dasharray": RING_LENGTH,
                "stroke-dashoffset": ringOffset.value
              }, null, 8, _hoisted_1$9)
            ], 2)),
            createBaseVNode("span", _hoisted_2$9, toDisplayString$1(unref(bulkActionsStore).isDeleting ? _ctx.$t("button_bulk_deleting") : _ctx.$t("button_bulk_archiving")), 1),
            createTextVNode(" " + toDisplayString$1(unref(bulkActionsStore).runPercent) + "% ", 1)
          ])) : (openBlock(), createElementBlock("button", {
            key: 1,
            type: "button",
            class: normalizeClass(["dac-entry", { "dac-entry--on": unref(bulkActionsStore).isBulkActionsModeEnable }]),
            onClick: withModifiers(toggle, ["stop", "prevent"])
          }, [
            createBaseVNode("svg", { viewBox: "0 0 14 15" }, [
              createBaseVNode("path", { d: TRASH_PATH })
            ]),
            createTextVNode(" " + toDisplayString$1(unref(bulkActionsStore).isBulkActionsModeEnable ? _ctx.$t("button_done") : _ctx.$t("button_select_chats")), 1)
          ], 2))
        ], 8, ["to"])) : createCommentVNode("", true);
      };
    }
  };
  const DacSidebarEntry = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["__scopeId", "data-v-71ee1792"]]);
  const findChatAreaRect = () => {
    for (const area of document.querySelectorAll("#main, main")) {
      const rect = area.getBoundingClientRect();
      if (rect.width > 0) {
        return rect;
      }
    }
    return null;
  };
  function getChatAreaCenter() {
    const rect = findChatAreaRect();
    return rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  }
  const HEADER_HEIGHT = 52;
  function getChatAreaCorner() {
    const rect = findChatAreaRect();
    return rect ? { left: rect.left, top: rect.top } : { left: 0, top: HEADER_HEIGHT };
  }
  function getChatAreaTopRight() {
    const rect = findChatAreaRect();
    return rect ? { right: rect.right, top: rect.top + HEADER_HEIGHT } : { right: window.innerWidth, top: HEADER_HEIGHT };
  }
  const _hoisted_1$7 = {
    key: 0,
    class: "dac-card__reason"
  };
  const _hoisted_2$7 = { class: "dac-card__progress" };
  const _hoisted_3$7 = { viewBox: "0 0 76 76" };
  const _hoisted_4$6 = ["stroke-dashoffset"];
  const _hoisted_5$5 = { class: "dac-ring__label" };
  const _hoisted_6$5 = { class: "dac-card__title dac-card__title--busy" };
  const _hoisted_7$3 = {
    key: 0,
    class: "dac-card__note dac-card__note--warning"
  };
  const _hoisted_8$2 = { class: "dac-card__note" };
  const _hoisted_9$2 = { class: "dac-card__note" };
  const _hoisted_10$2 = { class: "dac-card__note dac-card__hint" };
  const _hoisted_11$2 = { class: "dac-card__actions" };
  const _hoisted_12$1 = ["disabled"];
  const _hoisted_13$1 = ["disabled"];
  const _hoisted_14 = { class: "dac-card__progress" };
  const _hoisted_15 = { class: "dac-ring" };
  const _hoisted_16 = { viewBox: "0 0 76 76" };
  const _hoisted_17 = ["stroke-dashoffset"];
  const _hoisted_18 = { class: "dac-ring__label" };
  const _hoisted_19 = { class: "dac-card__title" };
  const _hoisted_20 = { class: "dac-card__actions" };
  const _hoisted_21 = {
    key: 0,
    viewBox: "0 0 20 20"
  };
  const _hoisted_22 = {
    key: 1,
    viewBox: "0 0 20 20"
  };
  const _hoisted_23 = { class: "dac-card__question" };
  const _hoisted_24 = { class: "dac-card__count" };
  const _hoisted_25 = { class: "dac-card__note" };
  const _hoisted_26 = { class: "dac-card__actions" };
  const _hoisted_27 = ["aria-label"];
  const _hoisted_28 = { class: "dac-card__number" };
  const _hoisted_29 = { class: "dac-card__caption" };
  const _hoisted_30 = { class: "dac-card__links" };
  const _hoisted_31 = { class: "dac-card__actions" };
  const _hoisted_32 = ["disabled"];
  const _hoisted_33 = ["disabled"];
  const CARD_OFFSET_LEFT = 16;
  const CARD_OFFSET_RIGHT = 16;
  const CARD_OFFSET_TOP = 12;
  const CARD_GAP = 16;
  const POSITION_REFRESH = 500;
  const RING_RADIUS = 31.5;
  const _sfc_main$9 = {
    __name: "DacSelectionBar",
    setup(__props) {
      const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
      const bulkActionsStore = useBulkActionsStore();
      const configStore = useConfigStore();
      const confirmAction = ref(null);
      const state = computed(() => {
        if (bulkActionsStore.isRunning) {
          return "running";
        }
        if (bulkActionsStore.hasPendingQueue) {
          return "resume";
        }
        return confirmAction.value ? "confirm" : "select";
      });
      const isConfirmDelete = computed(() => confirmAction.value === ACTIONS.DELETING);
      watch(() => bulkActionsStore.countChatsSelected, (count) => {
        if (count === 0) {
          confirmAction.value = null;
        }
      });
      const runProcessed = computed(() => bulkActionsStore.bulkDone + bulkActionsStore.bulkFailed);
      const resumeTotal = computed(() => Math.max(bulkActionsStore.bulkTotal, bulkActionsStore.pendingCount));
      const resumeProcessed = computed(() => resumeTotal.value - bulkActionsStore.pendingCount);
      const toPercent = (processed, total) => total ? Math.min(100, Math.round(processed / total * 100)) : 0;
      const runPercent = computed(() => toPercent(runProcessed.value, bulkActionsStore.bulkTotal));
      const resumePercent = computed(() => toPercent(resumeProcessed.value, resumeTotal.value));
      const ringOffset = (percent) => RING_LENGTH * (1 - percent / 100);
      const askDelete = () => {
        confirmAction.value = ACTIONS.DELETING;
      };
      const askArchive = () => {
        confirmAction.value = ACTIONS.ARCHIVING;
      };
      const confirm = () => {
        const action = confirmAction.value;
        confirmAction.value = null;
        if (action === ACTIONS.DELETING) {
          bulkActionsStore.deleteSelectedChats();
        } else {
          bulkActionsStore.archiveSelectedChats();
        }
      };
      const close = () => {
        bulkActionsStore.isBulkActionsModeEnable = false;
      };
      const position = ref({ left: `${CARD_OFFSET_LEFT}px`, top: `${CARD_OFFSET_TOP}px` });
      const card = ref(null);
      const updatePosition = () => {
        var _a;
        const corner = getChatAreaCorner();
        const left = corner.left + CARD_OFFSET_LEFT;
        const width = ((_a = card.value) == null ? void 0 : _a.offsetWidth) ?? 0;
        const projectHeader = findProjectPageHeader();
        if (projectHeader && projectHeader.getBoundingClientRect().left < left + width + CARD_GAP) {
          const topRight = getChatAreaTopRight();
          position.value = {
            left: `${Math.round(topRight.right - width - CARD_OFFSET_RIGHT)}px`,
            top: `${Math.round(topRight.top + CARD_OFFSET_TOP)}px`
          };
          return;
        }
        position.value = {
          left: `${Math.round(left)}px`,
          top: `${Math.round(corner.top + CARD_OFFSET_TOP)}px`
        };
      };
      let positionTimer = null;
      onMounted(() => {
        updatePosition();
        positionTimer = setInterval(updatePosition, POSITION_REFRESH);
        window.addEventListener("resize", updatePosition);
      });
      onBeforeUnmount(() => {
        clearInterval(positionTimer);
        window.removeEventListener("resize", updatePosition);
      });
      return (_ctx, _cache) => {
        return openBlock(), createElementBlock("div", {
          ref_key: "card",
          ref: card,
          class: normalizeClass(["dac-card", `dac-card--${state.value}`]),
          style: normalizeStyle(position.value),
          role: "toolbar"
        }, [
          state.value === "running" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            unref(bulkActionsStore).isDeleting ? (openBlock(), createElementBlock("div", _hoisted_1$7, [
              _cache[8] || (_cache[8] = createBaseVNode("svg", {
                viewBox: "0 0 20 20",
                "aria-hidden": "true"
              }, [
                createBaseVNode("circle", {
                  cx: "10",
                  cy: "10",
                  r: "7.5"
                }),
                createBaseVNode("path", { d: "M10 9v4.5M10 6.5v.01" })
              ], -1)),
              createTextVNode(" " + toDisplayString$1(_ctx.$t("bulk.slow_reason")), 1)
            ])) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_2$7, [
              createBaseVNode("div", {
                class: normalizeClass(["dac-ring", unref(bulkActionsStore).isDeleting ? "dac-ring--delete" : "dac-ring--archive"])
              }, [
                (openBlock(), createElementBlock("svg", _hoisted_3$7, [
                  createBaseVNode("circle", {
                    class: "dac-ring__track",
                    cx: "38",
                    cy: "38",
                    r: RING_RADIUS
                  }),
                  createBaseVNode("circle", {
                    class: "dac-ring__value",
                    cx: "38",
                    cy: "38",
                    r: RING_RADIUS,
                    "stroke-dasharray": RING_LENGTH,
                    "stroke-dashoffset": ringOffset(runPercent.value)
                  }, null, 8, _hoisted_4$6)
                ])),
                createBaseVNode("span", _hoisted_5$5, toDisplayString$1(runPercent.value) + "%", 1)
              ], 2),
              createBaseVNode("div", null, [
                createBaseVNode("div", _hoisted_6$5, [
                  _cache[9] || (_cache[9] = createBaseVNode("span", {
                    class: "dac-spinner",
                    "aria-hidden": "true"
                  }, null, -1)),
                  createTextVNode(" " + toDisplayString$1(unref(bulkActionsStore).isDeleting ? _ctx.$t("button_bulk_deleting") : _ctx.$t("button_bulk_archiving")), 1)
                ]),
                unref(bulkActionsStore).isCooldown ? (openBlock(), createElementBlock("div", _hoisted_7$3, toDisplayString$1(_ctx.$t("bulk.cooldown", { seconds: unref(bulkActionsStore).cooldownLeft })), 1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createBaseVNode("div", _hoisted_8$2, toDisplayString$1(_ctx.$t("bulk.progress", { done: runProcessed.value, total: unref(bulkActionsStore).bulkTotal })), 1),
                  createBaseVNode("div", _hoisted_9$2, toDisplayString$1(_ctx.$t("bulk.eta", { minutes: unref(bulkActionsStore).etaMinutes })), 1)
                ], 64))
              ])
            ]),
            createBaseVNode("div", _hoisted_10$2, toDisplayString$1(_ctx.$t("bulk.background_hint")), 1),
            createBaseVNode("div", _hoisted_11$2, [
              createBaseVNode("button", {
                class: "dac-button",
                disabled: unref(bulkActionsStore).isStopping,
                onClick: _cache[0] || (_cache[0] = (...args) => unref(bulkActionsStore).stopBulkAction && unref(bulkActionsStore).stopBulkAction(...args))
              }, [
                _cache[10] || (_cache[10] = createBaseVNode("svg", { viewBox: "0 0 20 20" }, [
                  createBaseVNode("rect", {
                    x: "6",
                    y: "6",
                    width: "8",
                    height: "8",
                    rx: "1.5"
                  })
                ], -1)),
                createTextVNode(" " + toDisplayString$1(_ctx.$t("bulk.button_stop")), 1)
              ], 8, _hoisted_12$1),
              createBaseVNode("button", {
                class: "dac-button dac-button--primary",
                disabled: unref(bulkActionsStore).isStopping,
                onClick: _cache[1] || (_cache[1] = (...args) => unref(bulkActionsStore).sendToBackground && unref(bulkActionsStore).sendToBackground(...args))
              }, toDisplayString$1(_ctx.$t("bulk.button_background")), 9, _hoisted_13$1)
            ])
          ], 64)) : state.value === "resume" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            createBaseVNode("div", _hoisted_14, [
              createBaseVNode("div", _hoisted_15, [
                (openBlock(), createElementBlock("svg", _hoisted_16, [
                  createBaseVNode("circle", {
                    class: "dac-ring__track",
                    cx: "38",
                    cy: "38",
                    r: RING_RADIUS
                  }),
                  createBaseVNode("circle", {
                    class: "dac-ring__value",
                    cx: "38",
                    cy: "38",
                    r: RING_RADIUS,
                    "stroke-dasharray": RING_LENGTH,
                    "stroke-dashoffset": ringOffset(resumePercent.value)
                  }, null, 8, _hoisted_17)
                ])),
                createBaseVNode("span", _hoisted_18, [
                  createTextVNode(toDisplayString$1(resumePercent.value) + "% ", 1),
                  createBaseVNode("small", null, toDisplayString$1(resumeProcessed.value) + "/" + toDisplayString$1(resumeTotal.value), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_19, toDisplayString$1(_ctx.$t("bulk.resume_question", { count: unref(bulkActionsStore).pendingCount })), 1)
            ]),
            createBaseVNode("div", _hoisted_20, [
              createBaseVNode("button", {
                class: "dac-button",
                onClick: _cache[2] || (_cache[2] = (...args) => unref(bulkActionsStore).discardQueue && unref(bulkActionsStore).discardQueue(...args))
              }, toDisplayString$1(_ctx.$t("bulk.button_discard")), 1),
              createBaseVNode("button", {
                class: "dac-button dac-button--primary",
                onClick: _cache[3] || (_cache[3] = (...args) => unref(bulkActionsStore).resumeBulkAction && unref(bulkActionsStore).resumeBulkAction(...args))
              }, toDisplayString$1(_ctx.$t("bulk.button_resume")), 1)
            ])
          ], 64)) : state.value === "confirm" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            createBaseVNode("span", {
              class: normalizeClass(["dac-card__badge", isConfirmDelete.value ? "dac-card__badge--delete" : "dac-card__badge--archive"])
            }, [
              isConfirmDelete.value ? (openBlock(), createElementBlock("svg", _hoisted_21, _cache[11] || (_cache[11] = [
                createBaseVNode("path", { d: "M4 6h12M8 6V4.5A.5.5 0 0 1 8.5 4h3a.5.5 0 0 1 .5.5V6M5.5 6l.7 9.1a1 1 0 0 0 1 .9h5.6a1 1 0 0 0 1-.9L14.5 6M8.5 9v4.5M11.5 9v4.5" }, null, -1)
              ]))) : (openBlock(), createElementBlock("svg", _hoisted_22, _cache[12] || (_cache[12] = [
                createBaseVNode("rect", {
                  x: "3",
                  y: "4",
                  width: "14",
                  height: "4",
                  rx: "1"
                }, null, -1),
                createBaseVNode("path", { d: "M4.5 8v7a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V8M8 11h4" }, null, -1)
              ])))
            ], 2),
            createBaseVNode("div", _hoisted_23, [
              createTextVNode(toDisplayString$1(isConfirmDelete.value ? _ctx.$t("window_confirmation_delete_question") : _ctx.$t("window_confirmation_archive_question")) + " ", 1),
              createBaseVNode("span", _hoisted_24, toDisplayString$1(unref(bulkActionsStore).countChatsSelected), 1)
            ]),
            createBaseVNode("div", _hoisted_25, toDisplayString$1(isConfirmDelete.value ? _ctx.$t("bulk.delete_hint") : _ctx.$t("bulk.archive_hint")), 1),
            createBaseVNode("div", _hoisted_26, [
              createBaseVNode("button", {
                class: "dac-button",
                onClick: _cache[4] || (_cache[4] = ($event) => confirmAction.value = null)
              }, toDisplayString$1(_ctx.$t("window_confirmation_button_cancel")), 1),
              isConfirmDelete.value ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "dac-button dac-button--danger-solid",
                onClick: confirm
              }, toDisplayString$1(_ctx.$t("button_bulk_delete")), 1)) : (openBlock(), createElementBlock("button", {
                key: 1,
                class: "dac-button dac-button--archive",
                onClick: confirm
              }, toDisplayString$1(_ctx.$t("button_bulk_archive")), 1))
            ])
          ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
            createBaseVNode("button", {
              class: "dac-icon-button dac-card__close",
              type: "button",
              "aria-label": _ctx.$t("button_done"),
              onClick: close
            }, _cache[13] || (_cache[13] = [
              createBaseVNode("svg", { viewBox: "0 0 20 20" }, [
                createBaseVNode("path", { d: "M5 5l10 10M15 5L5 15" })
              ], -1)
            ]), 8, _hoisted_27),
            createBaseVNode("div", _hoisted_28, toDisplayString$1(unref(bulkActionsStore).countChatsSelected), 1),
            createBaseVNode("div", _hoisted_29, toDisplayString$1(_ctx.$t("count_selected_chats")), 1),
            createBaseVNode("div", _hoisted_30, [
              unref(bulkActionsStore).isAllChatsSelected ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "dac-link",
                onClick: _cache[5] || (_cache[5] = ($event) => unref(bulkActionsStore).setAllChatsChecked(false))
              }, toDisplayString$1(_ctx.$t("button_deselect_all_chats")), 1)) : (openBlock(), createElementBlock("button", {
                key: 1,
                class: "dac-link",
                onClick: _cache[6] || (_cache[6] = ($event) => unref(bulkActionsStore).setAllChatsChecked(true))
              }, toDisplayString$1(_ctx.$t("button_select_all_chats")), 1)),
              _cache[14] || (_cache[14] = createBaseVNode("span", null, "·", -1)),
              createBaseVNode("button", {
                class: "dac-link",
                onClick: _cache[7] || (_cache[7] = ($event) => unref(configStore).isSettingsOpened = true)
              }, toDisplayString$1(_ctx.$t("settings.title")), 1)
            ]),
            createBaseVNode("div", _hoisted_31, [
              createBaseVNode("button", {
                class: "dac-button dac-button--archive",
                disabled: unref(bulkActionsStore).countChatsSelected === 0,
                onClick: askArchive
              }, [
                _cache[15] || (_cache[15] = createBaseVNode("svg", { viewBox: "0 0 20 20" }, [
                  createBaseVNode("rect", {
                    x: "3",
                    y: "4",
                    width: "14",
                    height: "4",
                    rx: "1"
                  }),
                  createBaseVNode("path", { d: "M4.5 8v7a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V8M8 11h4" })
                ], -1)),
                createTextVNode(" " + toDisplayString$1(_ctx.$t("button_bulk_archive")), 1)
              ], 8, _hoisted_32),
              createBaseVNode("button", {
                class: "dac-button dac-button--danger-solid",
                disabled: unref(bulkActionsStore).countChatsSelected === 0,
                onClick: askDelete
              }, [
                _cache[16] || (_cache[16] = createBaseVNode("svg", { viewBox: "0 0 20 20" }, [
                  createBaseVNode("path", { d: "M4 6h12M8 6V4.5A.5.5 0 0 1 8.5 4h3a.5.5 0 0 1 .5.5V6M5.5 6l.7 9.1a1 1 0 0 0 1 .9h5.6a1 1 0 0 0 1-.9L14.5 6M8.5 9v4.5M11.5 9v4.5" })
                ], -1)),
                createTextVNode(" " + toDisplayString$1(_ctx.$t("button_bulk_delete")), 1)
              ], 8, _hoisted_33)
            ]),
          ], 64))
        ], 6);
      };
    }
  };
  const DacSelectionBar = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-a869dcbc"]]);
  const _hoisted_1$6 = ["aria-label"];
  const _hoisted_2$6 = { class: "dac-dialog__header" };
  const _hoisted_3$6 = { class: "dac-dialog__title" };
  const _sfc_main$8 = {
    __name: "DacModal",
    props: {
      title: {
        type: String,
        default: ""
      },
      closable: {
        type: Boolean,
        default: true
      }
    },
    emits: ["close"],
    setup(__props, { emit: __emit }) {
      const props = __props;
      const emit2 = __emit;
      const close = () => {
        if (props.closable) {
          emit2("close");
        }
      };
      const onKeydown = (event) => {
        if (event.key !== "Escape") {
          return;
        }
        event.stopPropagation();
        close();
      };
      onMounted(() => {
        document.addEventListener("keydown", onKeydown, true);
      });
      onBeforeUnmount(() => {
        document.removeEventListener("keydown", onKeydown, true);
      });
      return (_ctx, _cache) => {
        return openBlock(), createElementBlock("div", {
          class: "dac-overlay",
          onClick: withModifiers(close, ["self"]),
          onKeydown: _cache[0] || (_cache[0] = withModifiers(() => {
          }, ["stop"]))
        }, [
          createBaseVNode("div", {
            class: "dac-dialog",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": __props.title
          }, [
            createBaseVNode("div", _hoisted_2$6, [
              createBaseVNode("div", _hoisted_3$6, toDisplayString$1(__props.title), 1),
              __props.closable ? (openBlock(), createElementBlock("button", {
                key: 0,
                class: "dac-icon-button",
                type: "button",
                "aria-label": "Close",
                onClick: close
              }, _cache[1] || (_cache[1] = [
                createBaseVNode("svg", { viewBox: "0 0 20 20" }, [
                  createBaseVNode("path", { d: "M5 5l10 10M15 5L5 15" })
                ], -1)
              ]))) : createCommentVNode("", true)
            ]),
            renderSlot(_ctx.$slots, "default", {}, void 0, true)
          ], 8, _hoisted_1$6)
        ], 32);
      };
    }
  };
  const DacModal = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-6131379d"]]);
  const _hoisted_4$3 = { class: "dac-row" };
  const _hoisted_5$2 = { class: "dac-row__label" };
  const SUPPORT_EMAIL = "costa.biaggi@gmail.com";
  const _sfc_main$5 = {
    __name: "DacModalSettings",
    setup(__props) {
      const { t } = useI18n();
      const configStore = useConfigStore();
      const notificationsStore = useNotificationsStore();
      const copyEmail = async () => {
        try {
          await navigator.clipboard.writeText(SUPPORT_EMAIL);
        } catch (e) {
          if ((e == null ? void 0 : e.name) !== "NotAllowedError") {
            reportError("settings.copyEmail", e);
          }
          notificationsStore.addNotification(
            t("notification.error_copy_failed", { email: SUPPORT_EMAIL }),
            NOTIFICATION_TYPE.NOTE,
            8e3
          );
          return;
        }
        await notificationsStore.addNotification(
          t("notification.success_email_copied"),
          NOTIFICATION_TYPE.SUCCESS
        );
      };
      return (_ctx, _cache) => {
        return openBlock(), createBlock(DacModal, {
          title: _ctx.$t("settings.title"),
          onClose: _cache[0] || (_cache[0] = ($event) => unref(configStore).isSettingsOpened = false)
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_4$3, [
              createBaseVNode("div", _hoisted_5$2, toDisplayString$1(_ctx.$t("settings.contacts_title")), 1),
              createBaseVNode("button", {
                class: "dac-contact",
                type: "button",
                onClick: copyEmail
              }, [
                _cache[1] || (_cache[1] = createBaseVNode("svg", { viewBox: "0 0 20 20" }, [
                  createBaseVNode("rect", {
                    x: "3",
                    y: "5",
                    width: "14",
                    height: "10",
                    rx: "2"
                  }),
                  createBaseVNode("path", { d: "M3.5 6l6.5 5 6.5-5" })
                ], -1)),
                createTextVNode(" " + toDisplayString$1(SUPPORT_EMAIL))
              ]),
            ])
          ]),
          _: 1
        }, 8, ["title"]);
      };
    }
  };
  const DacModalSettings = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-704963fb"]]);
  const _sfc_main$2 = {
    __name: "DacToastTimer",
    props: {
      ttl: { type: Number, required: true },
      isTicking: { type: Boolean, required: true }
    },
    setup(__props) {
      const props = __props;
      const bar = ref(null);
      let animation = null;
      onMounted(() => {
        animation = bar.value.animate(
          [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }],
          { duration: props.ttl, easing: "linear", fill: "forwards" }
        );
        if (!props.isTicking) {
          animation.pause();
        }
      });
      watch(() => props.isTicking, (isTicking) => {
        if (isTicking) {
          animation == null ? void 0 : animation.play();
        } else {
          animation == null ? void 0 : animation.pause();
        }
      });
      onBeforeUnmount(() => {
        animation == null ? void 0 : animation.cancel();
      });
      return (_ctx, _cache) => {
        return openBlock(), createElementBlock("span", {
          ref_key: "bar",
          ref: bar,
          class: "dac-toast-timer",
          "aria-hidden": "true"
        }, null, 512);
      };
    }
  };
  const DacToastTimer = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-65dffb14"]]);
  const _hoisted_1 = ["onMouseenter", "onMouseleave"];
  const _hoisted_2 = {
    key: 0,
    class: "dac-toast__icon",
    viewBox: "0 0 20 20"
  };
  const _hoisted_3 = {
    key: 1,
    class: "dac-toast__icon",
    viewBox: "0 0 20 20"
  };
  const _hoisted_4 = {
    key: 2,
    class: "dac-toast__icon",
    viewBox: "0 0 20 20"
  };
  const _hoisted_5 = { class: "dac-toast__body" };
  const _hoisted_6 = { class: "dac-toast__text" };
  const _hoisted_7 = ["onClick"];
  const _sfc_main$1 = {
    __name: "DacNotifications",
    setup(__props) {
      const notificationStore = useNotificationsStore();
      const left = ref("50%");
      watch(() => notificationStore.notifications.length, () => {
        left.value = `${Math.round(getChatAreaCenter())}px`;
      }, { immediate: true });
      return (_ctx, _cache) => {
        return openBlock(), createElementBlock("div", {
          class: "dac-toasts",
          style: normalizeStyle({ left: left.value })
        }, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(notificationStore).notifications, (notification2) => {
            return openBlock(), createElementBlock("div", {
              class: normalizeClass(["dac-toast", `dac-toast--${notification2.type}`]),
              key: notification2.id,
              role: "status",
              onMouseenter: ($event) => unref(notificationStore).setHovered(notification2, true),
              onMouseleave: ($event) => unref(notificationStore).setHovered(notification2, false)
            }, [
              notification2.type === "success" ? (openBlock(), createElementBlock("svg", _hoisted_2, _cache[0] || (_cache[0] = [
                createBaseVNode("circle", {
                  cx: "10",
                  cy: "10",
                  r: "7.5"
                }, null, -1),
                createBaseVNode("path", { d: "M6.8 10.2l2.2 2.2 4.2-4.4" }, null, -1)
              ]))) : notification2.type === "error" ? (openBlock(), createElementBlock("svg", _hoisted_3, _cache[1] || (_cache[1] = [
                createBaseVNode("circle", {
                  cx: "10",
                  cy: "10",
                  r: "7.5"
                }, null, -1),
                createBaseVNode("path", { d: "M10 6.5v4.5M10 13.5v.01" }, null, -1)
              ]))) : (openBlock(), createElementBlock("svg", _hoisted_4, _cache[2] || (_cache[2] = [
                createBaseVNode("circle", {
                  cx: "10",
                  cy: "10",
                  r: "7.5"
                }, null, -1),
                createBaseVNode("path", { d: "M10 9v4.5M10 6.5v.01" }, null, -1)
              ]))),
              createBaseVNode("span", _hoisted_5, [
                createBaseVNode("span", _hoisted_6, toDisplayString$1(notification2.text), 1)
              ]),
              notification2.isClosable ? (openBlock(), createElementBlock("button", {
                key: 3,
                class: "dac-toast__close",
                type: "button",
                "aria-label": "Close",
                onClick: ($event) => unref(notificationStore).removeNotification(notification2.id)
              }, _cache[3] || (_cache[3] = [
                createBaseVNode("svg", { viewBox: "0 0 20 20" }, [
                  createBaseVNode("path", { d: "M5 5l10 10M15 5L5 15" })
                ], -1)
              ]), 8, _hoisted_7)) : createCommentVNode("", true),
              notification2.ttl > 0 ? (openBlock(), createBlock(DacToastTimer, {
                key: 4,
                ttl: notification2.ttl,
                "is-ticking": notification2.isTicking
              }, null, 8, ["ttl", "is-ticking"])) : createCommentVNode("", true)
            ], 42, _hoisted_1);
          }), 128))
        ], 4);
      };
    }
  };
  const DacNotifications = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-fb369c09"]]);
  const _sfc_main = {
    __name: "App",
    setup(__props) {
      const configStore = useConfigStore();
      const bulkActionsStore = useBulkActionsStore();
      onMounted(async () => {
        bulkActionsStore.connectQueue().catch((e) => reportError("queue.restore", e));
        try {
          await configStore.initConfig();
        } catch (e) {
          reportError("app.init", e);
        }
      });
      onUnmounted(() => {
        bulkActionsStore.isBulkActionsModeEnable = false;
      });
      return (_ctx, _cache) => {
        return openBlock(), createElementBlock(Fragment, null, [
          createVNode(DacSidebarEntry),
          unref(bulkActionsStore).isBulkActionsModeEnable ? (openBlock(), createBlock(DacSelectionBar, { key: 0 })) : createCommentVNode("", true),
          unref(configStore).isSettingsOpened ? (openBlock(), createBlock(DacModalSettings, { key: 4 })) : createCommentVNode("", true),
          createVNode(DacNotifications)
        ], 64);
      };
    }
  };
  const bulk_delete$i = "Bulk delete";
  const bulk_delete_description$i = "Select multiple chats and perform a bulk action";
  const count_selected_chats$i = "Selected";
  const button_select_all_chats$i = "Select all";
  const button_deselect_all_chats$i = "Deselect all";
  const button_select_chats$i = "Select";
  const button_done$i = "Done";
  const button_bulk_archive$i = "Archive";
  const button_bulk_archiving$i = "Archiving";
  const button_bulk_delete$i = "Delete";
  const button_bulk_deleting$i = "Deleting";
  const window_confirmation_button_confirm$i = "Confirm";
  const window_confirmation_button_cancel$i = "Cancel";
  const window_confirmation_archive_question$i = "Are you sure you want to archive chats?";
  const window_confirmation_delete_question$i = "Are you sure you want to delete chats?";
  const bulk$i = { "progress": "Processed {done} of {total}", "eta": "~{minutes} min left", "slow_reason": "ChatGPT deletes chats one at a time, about 7 s each", "background_hint": "Keep using ChatGPT as usual. Close the tab and we’ll continue when you open ChatGPT again.", "cooldown": "ChatGPT is limiting requests. Resuming in {seconds} s", "button_stop": "Stop", "button_background": "In background", "resume_question": "Unfinished action: {count} chats left", "button_resume": "Resume", "button_discard": "Discard", "delete_hint": "This can’t be undone.", "archive_hint": "You’ll find them in Archived chats." };
  const notification$i = {"bulk_interrupted": "Stopped: the ChatGPT session is unavailable. Reload the page and resume. Processed {done} of {total}.", "bulk_rate_limited": "ChatGPT limited the request rate. The extension slowed down and will continue automatically.", "bulk_stopped": "Stopped. Processed {done} of {total}", "bulk_deleted": "Chats deleted: {done} of {total}", "bulk_archived": "Chats archived: {done} of {total}", "bulk_background_delete": "Deleting in the background, about {minutes} min. Keep using ChatGPT as usual — close the tab and we’ll continue when you open it again.", "bulk_background_archive": "Archiving in the background, about {minutes} min. Keep using ChatGPT as usual — close the tab and we’ll continue when you open it again.", "success_email_copied": "Email copied", "error_generic": "Something went wrong. Please try again.", "error_reload_page": "The extension was updated. Reload the page to continue.", "error_copy_failed": "Couldn't copy the address. Our email: {email}"};
  const settings$i = {"title": "Settings", "account_title": "Account", "account_label_user_id": "User ID", "contacts_title": "Contacts", "privacy_policy": "Privacy policy"};
  const en = {
    bulk_delete: bulk_delete$i,
    bulk_delete_description: bulk_delete_description$i,
    count_selected_chats: count_selected_chats$i,
    button_select_all_chats: button_select_all_chats$i,
    button_deselect_all_chats: button_deselect_all_chats$i,
    button_select_chats: button_select_chats$i,
    button_done: button_done$i,
    button_bulk_archive: button_bulk_archive$i,
    button_bulk_archiving: button_bulk_archiving$i,
    button_bulk_delete: button_bulk_delete$i,
    button_bulk_deleting: button_bulk_deleting$i,
    window_confirmation_button_confirm: window_confirmation_button_confirm$i,
    window_confirmation_button_cancel: window_confirmation_button_cancel$i,
    window_confirmation_archive_question: window_confirmation_archive_question$i,
    window_confirmation_delete_question: window_confirmation_delete_question$i,
    bulk: bulk$i,
    notification: notification$i,
    settings: settings$i,
  };
  const bulk_delete$h = "حذف جماعي";
  const bulk_delete_description$h = "حدد عدة محادثات ونفّذ إجراءً جماعيًا";
  const count_selected_chats$h = "المحدد";
  const button_select_all_chats$h = "تحديد الكل";
  const button_deselect_all_chats$h = "إلغاء تحديد الكل";
  const button_select_chats$h = "تحديد";
  const button_done$h = "تم";
  const button_bulk_archive$h = "أرشفة";
  const button_bulk_archiving$h = "جارٍ الأرشفة";
  const button_bulk_delete$h = "حذف";
  const button_bulk_deleting$h = "جارٍ الحذف";
  const window_confirmation_button_confirm$h = "تأكيد";
  const window_confirmation_button_cancel$h = "إلغاء";
  const window_confirmation_archive_question$h = "هل أنت متأكد أنك تريد أرشفة المحادثات؟";
  const window_confirmation_delete_question$h = "هل أنت متأكد أنك تريد حذف المحادثات؟";
  const bulk$h = { "progress": "تمت معالجة {done} من {total}", "eta": "تبقّى نحو {minutes} د", "slow_reason": "يحذف ChatGPT المحادثات واحدة تلو الأخرى، نحو 7 ثوانٍ لكل محادثة", "background_hint": "استخدم ChatGPT كالمعتاد. إذا أغلقت علامة التبويب، فسنتابع عندما تفتح ChatGPT مجددًا.", "cooldown": "يقوم ChatGPT بتقييد الطلبات. سنتابع خلال {seconds} ثانية", "button_stop": "إيقاف", "button_background": "في الخلفية", "resume_question": "إجراء غير مكتمل: بقي {count}", "button_resume": "متابعة", "button_discard": "تجاهل", "delete_hint": "لا يمكن التراجع عن هذا الإجراء.", "archive_hint": "ستجدها في «الدردشات المؤرشفة»." };
  const notification$h = {"bulk_interrupted": "توقفت العملية: جلسة ChatGPT غير متاحة. أعد تحميل الصفحة ثم تابع. تمت معالجة {done} من {total}.", "bulk_rate_limited": "قام ChatGPT بتقييد معدل الطلبات. أبطأت الإضافة سرعتها وستتابع تلقائيًا.", "bulk_stopped": "تم الإيقاف. تمت معالجة {done} من {total}", "bulk_deleted": "تم حذف المحادثات: {done} من {total}", "bulk_archived": "تمت أرشفة المحادثات: {done} من {total}", "bulk_background_delete": "جارٍ الحذف في الخلفية، نحو {minutes} د. استخدم ChatGPT كالمعتاد، وإذا أغلقت علامة التبويب فسنتابع عندما تفتحه مجددًا.", "bulk_background_archive": "جارٍ الأرشفة في الخلفية، نحو {minutes} د. استخدم ChatGPT كالمعتاد، وإذا أغلقت علامة التبويب فسنتابع عندما تفتحه مجددًا.", "success_email_copied": "تم نسخ البريد الإلكتروني", "error_generic": "حدث خطأ ما. يُرجى المحاولة مرة أخرى.", "error_reload_page": "تم تحديث الإضافة. أعد تحميل الصفحة للمتابعة.", "error_copy_failed": "تعذّر نسخ العنوان. بريدنا الإلكتروني: {email}"};
  const settings$h = {"title": "الإعدادات", "account_title": "الحساب", "account_label_user_id": "معرّف المستخدم", "contacts_title": "جهات الاتصال", "privacy_policy": "سياسة الخصوصية"};
  const ar = {
    bulk_delete: bulk_delete$h,
    bulk_delete_description: bulk_delete_description$h,
    count_selected_chats: count_selected_chats$h,
    button_select_all_chats: button_select_all_chats$h,
    button_deselect_all_chats: button_deselect_all_chats$h,
    button_select_chats: button_select_chats$h,
    button_done: button_done$h,
    button_bulk_archive: button_bulk_archive$h,
    button_bulk_archiving: button_bulk_archiving$h,
    button_bulk_delete: button_bulk_delete$h,
    button_bulk_deleting: button_bulk_deleting$h,
    window_confirmation_button_confirm: window_confirmation_button_confirm$h,
    window_confirmation_button_cancel: window_confirmation_button_cancel$h,
    window_confirmation_archive_question: window_confirmation_archive_question$h,
    window_confirmation_delete_question: window_confirmation_delete_question$h,
    bulk: bulk$h,
    notification: notification$h,
    settings: settings$h,
  };
  const bulk_delete$g = "Massenlöschung";
  const bulk_delete_description$g = "Wähle mehrere Chats aus und führe eine Massenaktion aus";
  const count_selected_chats$g = "Ausgewählt";
  const button_select_all_chats$g = "Alle auswählen";
  const button_deselect_all_chats$g = "Auswahl aufheben";
  const button_select_chats$g = "Auswählen";
  const button_done$g = "Fertig";
  const button_bulk_archive$g = "Archivieren";
  const button_bulk_archiving$g = "Wird archiviert";
  const button_bulk_delete$g = "Löschen";
  const button_bulk_deleting$g = "Wird gelöscht";
  const window_confirmation_button_confirm$g = "Bestätigen";
  const window_confirmation_button_cancel$g = "Abbrechen";
  const window_confirmation_archive_question$g = "Möchtest du die Chats wirklich archivieren?";
  const window_confirmation_delete_question$g = "Möchtest du die Chats wirklich löschen?";
  const bulk$g = { "progress": "Verarbeitet: {done} von {total}", "eta": "noch ~{minutes} Min.", "slow_reason": "ChatGPT löscht Chats einzeln, etwa 7 s pro Chat", "background_hint": "Nutzen Sie ChatGPT ganz normal weiter. Schließen Sie den Tab, machen wir weiter, sobald Sie ChatGPT wieder öffnen.", "cooldown": "ChatGPT begrenzt die Anfragen. Fortsetzung in {seconds} s", "button_stop": "Stoppen", "button_background": "Im Hintergrund", "resume_question": "Unerledigte Aktion: {count} verbleibend", "button_resume": "Fortsetzen", "button_discard": "Verwerfen", "delete_hint": "Das lässt sich nicht rückgängig machen.", "archive_hint": "Du findest sie unter „Archivierte Chats“." };
  const notification$g = {"bulk_interrupted": "Abgebrochen: Die ChatGPT-Sitzung ist nicht verfügbar. Seite neu laden und fortsetzen. Verarbeitet: {done} von {total}.", "bulk_rate_limited": "ChatGPT hat die Anfragerate begrenzt. Die Erweiterung wurde verlangsamt und macht automatisch weiter.", "bulk_stopped": "Gestoppt. Verarbeitet: {done} von {total}", "bulk_deleted": "Chats gelöscht: {done} von {total}", "bulk_archived": "Chats archiviert: {done} von {total}", "bulk_background_delete": "Wird im Hintergrund gelöscht, etwa {minutes} Min. Nutzen Sie ChatGPT ganz normal weiter – schließen Sie den Tab, machen wir weiter, sobald Sie es wieder öffnen.", "bulk_background_archive": "Wird im Hintergrund archiviert, etwa {minutes} Min. Nutzen Sie ChatGPT ganz normal weiter – schließen Sie den Tab, machen wir weiter, sobald Sie es wieder öffnen.", "success_email_copied": "E-Mail kopiert", "error_generic": "Etwas ist schiefgelaufen. Bitte versuche es erneut.", "error_reload_page": "Die Erweiterung wurde aktualisiert. Lade die Seite neu, um fortzufahren.", "error_copy_failed": "Die Adresse konnte nicht kopiert werden. Unsere E-Mail: {email}"};
  const settings$g = {"title": "Einstellungen", "account_title": "Konto", "account_label_user_id": "Benutzer-ID", "contacts_title": "Kontakte", "privacy_policy": "Datenschutzerklärung"};
  const de = {
    bulk_delete: bulk_delete$g,
    bulk_delete_description: bulk_delete_description$g,
    count_selected_chats: count_selected_chats$g,
    button_select_all_chats: button_select_all_chats$g,
    button_deselect_all_chats: button_deselect_all_chats$g,
    button_select_chats: button_select_chats$g,
    button_done: button_done$g,
    button_bulk_archive: button_bulk_archive$g,
    button_bulk_archiving: button_bulk_archiving$g,
    button_bulk_delete: button_bulk_delete$g,
    button_bulk_deleting: button_bulk_deleting$g,
    window_confirmation_button_confirm: window_confirmation_button_confirm$g,
    window_confirmation_button_cancel: window_confirmation_button_cancel$g,
    window_confirmation_archive_question: window_confirmation_archive_question$g,
    window_confirmation_delete_question: window_confirmation_delete_question$g,
    bulk: bulk$g,
    notification: notification$g,
    settings: settings$g,
  };
  const bulk_delete$f = "Eliminación masiva";
  const bulk_delete_description$f = "Selecciona varios chats y realiza una acción masiva";
  const count_selected_chats$f = "Seleccionados";
  const button_select_all_chats$f = "Seleccionar todo";
  const button_deselect_all_chats$f = "Deseleccionar todo";
  const button_select_chats$f = "Seleccionar";
  const button_done$f = "Listo";
  const button_bulk_archive$f = "Archivar";
  const button_bulk_archiving$f = "Archivando";
  const button_bulk_delete$f = "Eliminar";
  const button_bulk_deleting$f = "Eliminando";
  const window_confirmation_button_confirm$f = "Confirmar";
  const window_confirmation_button_cancel$f = "Cancelar";
  const window_confirmation_archive_question$f = "¿Seguro que quieres archivar los chats?";
  const window_confirmation_delete_question$f = "¿Seguro que quieres eliminar los chats?";
  const bulk$f = { "progress": "Procesados {done} de {total}", "eta": "quedan ~{minutes} min", "slow_reason": "ChatGPT borra los chats de uno en uno, unos 7 s cada uno", "background_hint": "Sigue usando ChatGPT con normalidad. Si cierras la pestaña, continuaremos cuando vuelvas a abrir ChatGPT.", "cooldown": "ChatGPT está limitando las solicitudes. Se reanudará en {seconds} s", "button_stop": "Detener", "button_background": "En segundo plano", "resume_question": "Acción sin terminar: quedan {count}", "button_resume": "Reanudar", "button_discard": "Descartar", "delete_hint": "Esta acción no se puede deshacer.", "archive_hint": "Los encontrarás en «Chats archivados»." };
  const notification$f = {"bulk_interrupted": "Interrumpido: la sesión de ChatGPT no está disponible. Recarga la página y reanuda. Procesados {done} de {total}.", "bulk_rate_limited": "ChatGPT limitó la frecuencia de solicitudes. La extensión redujo la velocidad y continuará automáticamente.", "bulk_stopped": "Detenido. Procesados {done} de {total}", "bulk_deleted": "Chats eliminados: {done} de {total}", "bulk_archived": "Chats archivados: {done} de {total}", "bulk_background_delete": "Eliminando en segundo plano, unos {minutes} min. Sigue usando ChatGPT con normalidad: si cierras la pestaña, continuaremos cuando vuelvas a abrirlo.", "bulk_background_archive": "Archivando en segundo plano, unos {minutes} min. Sigue usando ChatGPT con normalidad: si cierras la pestaña, continuaremos cuando vuelvas a abrirlo.", "success_email_copied": "Correo copiado", "error_generic": "Algo salió mal. Inténtalo de nuevo.", "error_reload_page": "La extensión se actualizó. Recarga la página para continuar.", "error_copy_failed": "No se pudo copiar la dirección. Nuestro correo: {email}"};
  const settings$f = {"title": "Ajustes", "account_title": "Cuenta", "account_label_user_id": "ID de usuario", "contacts_title": "Contactos", "privacy_policy": "Política de privacidad"};
  const es = {
    bulk_delete: bulk_delete$f,
    bulk_delete_description: bulk_delete_description$f,
    count_selected_chats: count_selected_chats$f,
    button_select_all_chats: button_select_all_chats$f,
    button_deselect_all_chats: button_deselect_all_chats$f,
    button_select_chats: button_select_chats$f,
    button_done: button_done$f,
    button_bulk_archive: button_bulk_archive$f,
    button_bulk_archiving: button_bulk_archiving$f,
    button_bulk_delete: button_bulk_delete$f,
    button_bulk_deleting: button_bulk_deleting$f,
    window_confirmation_button_confirm: window_confirmation_button_confirm$f,
    window_confirmation_button_cancel: window_confirmation_button_cancel$f,
    window_confirmation_archive_question: window_confirmation_archive_question$f,
    window_confirmation_delete_question: window_confirmation_delete_question$f,
    bulk: bulk$f,
    notification: notification$f,
    settings: settings$f,
  };
  const bulk_delete$e = "Maramihang pagtanggal";
  const bulk_delete_description$e = "Pumili ng maraming chat at magsagawa ng maramihang aksyon";
  const count_selected_chats$e = "Napili";
  const button_select_all_chats$e = "Piliin lahat";
  const button_deselect_all_chats$e = "Alisin lahat";
  const button_select_chats$e = "Pumili";
  const button_done$e = "Tapos";
  const button_bulk_archive$e = "I-archive";
  const button_bulk_archiving$e = "Ina-archive";
  const button_bulk_delete$e = "Tanggalin";
  const button_bulk_deleting$e = "Tinatanggal";
  const window_confirmation_button_confirm$e = "Kumpirmahin";
  const window_confirmation_button_cancel$e = "Kanselahin";
  const window_confirmation_archive_question$e = "Sigurado ka bang gusto mong i-archive ang mga chat?";
  const window_confirmation_delete_question$e = "Sigurado ka bang gusto mong tanggalin ang mga chat?";
  const bulk$e = { "progress": "Naproseso {done} sa {total}", "eta": "~{minutes} min na lang", "slow_reason": "Isa-isang binubura ng ChatGPT ang mga chat, mga 7 seg bawat isa", "background_hint": "Gamitin ang ChatGPT gaya ng dati. Kung isasara mo ang tab, itutuloy namin kapag binuksan mo ulit ang ChatGPT.", "cooldown": "Nililimitahan ng ChatGPT ang mga kahilingan. Magpapatuloy sa {seconds} s", "button_stop": "Ihinto", "button_background": "Sa background", "resume_question": "Hindi natapos na aksyon: {count} ang natitira", "button_resume": "Ipagpatuloy", "button_discard": "Itapon", "delete_hint": "Hindi na ito maibabalik.", "archive_hint": "Makikita mo ang mga ito sa “Mga naka-archive na chat”." };
  const notification$e = {"bulk_interrupted": "Natigil: hindi available ang ChatGPT session. I-reload ang page at magpatuloy. Naproseso {done} sa {total}.", "bulk_rate_limited": "Nilimitahan ng ChatGPT ang bilis ng mga kahilingan. Bumagal ang extension at awtomatikong magpapatuloy.", "bulk_stopped": "Itinigil. Naproseso {done} sa {total}", "bulk_deleted": "Natanggal ang mga chat: {done} sa {total}", "bulk_archived": "Na-archive ang mga chat: {done} sa {total}", "bulk_background_delete": "Tinatanggal sa background, mga {minutes} min. Gamitin ang ChatGPT gaya ng dati — kung isasara mo ang tab, itutuloy namin kapag binuksan mo ito ulit.", "bulk_background_archive": "Ina-archive sa background, mga {minutes} min. Gamitin ang ChatGPT gaya ng dati — kung isasara mo ang tab, itutuloy namin kapag binuksan mo ito ulit.", "success_email_copied": "Nakopya ang email", "error_generic": "May nangyaring mali. Pakisubukang muli.", "error_reload_page": "Na-update ang extension. I-reload ang pahina para magpatuloy.", "error_copy_failed": "Hindi nakopya ang address. Ang aming email: {email}"};
  const settings$e = {"title": "Mga setting", "account_title": "Account", "account_label_user_id": "User ID", "contacts_title": "Mga contact", "privacy_policy": "Patakaran sa privacy"};
  const fil = {
    bulk_delete: bulk_delete$e,
    bulk_delete_description: bulk_delete_description$e,
    count_selected_chats: count_selected_chats$e,
    button_select_all_chats: button_select_all_chats$e,
    button_deselect_all_chats: button_deselect_all_chats$e,
    button_select_chats: button_select_chats$e,
    button_done: button_done$e,
    button_bulk_archive: button_bulk_archive$e,
    button_bulk_archiving: button_bulk_archiving$e,
    button_bulk_delete: button_bulk_delete$e,
    button_bulk_deleting: button_bulk_deleting$e,
    window_confirmation_button_confirm: window_confirmation_button_confirm$e,
    window_confirmation_button_cancel: window_confirmation_button_cancel$e,
    window_confirmation_archive_question: window_confirmation_archive_question$e,
    window_confirmation_delete_question: window_confirmation_delete_question$e,
    bulk: bulk$e,
    notification: notification$e,
    settings: settings$e,
  };
  const bulk_delete$d = "Suppression en masse";
  const bulk_delete_description$d = "Sélectionnez plusieurs discussions et effectuez une action groupée";
  const count_selected_chats$d = "Sélectionnés";
  const button_select_all_chats$d = "Tout sélectionner";
  const button_deselect_all_chats$d = "Tout désélectionner";
  const button_select_chats$d = "Sélectionner";
  const button_done$d = "Terminé";
  const button_bulk_archive$d = "Archiver";
  const button_bulk_archiving$d = "Archivage";
  const button_bulk_delete$d = "Supprimer";
  const button_bulk_deleting$d = "Suppression";
  const window_confirmation_button_confirm$d = "Confirmer";
  const window_confirmation_button_cancel$d = "Annuler";
  const window_confirmation_archive_question$d = "Voulez-vous vraiment archiver les discussions ?";
  const window_confirmation_delete_question$d = "Voulez-vous vraiment supprimer les discussions ?";
  const bulk$d = { "progress": "Traités {done} sur {total}", "eta": "encore ~{minutes} min", "slow_reason": "ChatGPT supprime les chats un par un, environ 7 s chacun", "background_hint": "Continuez à utiliser ChatGPT normalement. Si vous fermez l’onglet, nous reprendrons à la prochaine ouverture de ChatGPT.", "cooldown": "ChatGPT limite les requêtes. Reprise dans {seconds} s", "button_stop": "Arrêter", "button_background": "En arrière-plan", "resume_question": "Action inachevée : {count} restants", "button_resume": "Reprendre", "button_discard": "Abandonner", "delete_hint": "Cette action est irréversible.", "archive_hint": "Vous les retrouverez dans « Chats archivés »." };
  const notification$d = {"bulk_interrupted": "Interrompu : la session ChatGPT est indisponible. Rechargez la page et reprenez. Traités {done} sur {total}.", "bulk_rate_limited": "ChatGPT a limité la fréquence des requêtes. L'extension a ralenti et continuera automatiquement.", "bulk_stopped": "Arrêté. Traités {done} sur {total}", "bulk_deleted": "Chats supprimés : {done} sur {total}", "bulk_archived": "Chats archivés : {done} sur {total}", "bulk_background_delete": "Suppression en arrière-plan, environ {minutes} min. Continuez à utiliser ChatGPT normalement : si vous fermez l’onglet, nous reprendrons à sa prochaine ouverture.", "bulk_background_archive": "Archivage en arrière-plan, environ {minutes} min. Continuez à utiliser ChatGPT normalement : si vous fermez l’onglet, nous reprendrons à sa prochaine ouverture.", "success_email_copied": "E-mail copié", "error_generic": "Une erreur s'est produite. Veuillez réessayer.", "error_reload_page": "L'extension a été mise à jour. Rechargez la page pour continuer.", "error_copy_failed": "Impossible de copier l'adresse. Notre e-mail : {email}"};
  const settings$d = {"title": "Paramètres", "account_title": "Compte", "account_label_user_id": "ID utilisateur", "contacts_title": "Contacts", "privacy_policy": "Politique de confidentialité"};
  const fr = {
    bulk_delete: bulk_delete$d,
    bulk_delete_description: bulk_delete_description$d,
    count_selected_chats: count_selected_chats$d,
    button_select_all_chats: button_select_all_chats$d,
    button_deselect_all_chats: button_deselect_all_chats$d,
    button_select_chats: button_select_chats$d,
    button_done: button_done$d,
    button_bulk_archive: button_bulk_archive$d,
    button_bulk_archiving: button_bulk_archiving$d,
    button_bulk_delete: button_bulk_delete$d,
    button_bulk_deleting: button_bulk_deleting$d,
    window_confirmation_button_confirm: window_confirmation_button_confirm$d,
    window_confirmation_button_cancel: window_confirmation_button_cancel$d,
    window_confirmation_archive_question: window_confirmation_archive_question$d,
    window_confirmation_delete_question: window_confirmation_delete_question$d,
    bulk: bulk$d,
    notification: notification$d,
    settings: settings$d,
  };
  const bulk_delete$c = "Hapus massal";
  const bulk_delete_description$c = "Pilih beberapa chat dan lakukan aksi massal";
  const count_selected_chats$c = "Dipilih";
  const button_select_all_chats$c = "Pilih semua";
  const button_deselect_all_chats$c = "Batal pilih semua";
  const button_select_chats$c = "Pilih";
  const button_done$c = "Selesai";
  const button_bulk_archive$c = "Arsipkan";
  const button_bulk_archiving$c = "Mengarsipkan";
  const button_bulk_delete$c = "Hapus";
  const button_bulk_deleting$c = "Menghapus";
  const window_confirmation_button_confirm$c = "Konfirmasi";
  const window_confirmation_button_cancel$c = "Batal";
  const window_confirmation_archive_question$c = "Yakin ingin mengarsipkan chat?";
  const window_confirmation_delete_question$c = "Yakin ingin menghapus chat?";
  const bulk$c = { "progress": "Diproses {done} dari {total}", "eta": "sisa ~{minutes} mnt", "slow_reason": "ChatGPT menghapus chat satu per satu, sekitar 7 dtk per chat", "background_hint": "Tetap gunakan ChatGPT seperti biasa. Jika tab ditutup, kami lanjutkan saat Anda membuka ChatGPT lagi.", "cooldown": "ChatGPT sedang membatasi permintaan. Dilanjutkan dalam {seconds} detik", "button_stop": "Hentikan", "button_background": "Di latar belakang", "resume_question": "Tindakan belum selesai: tersisa {count}", "button_resume": "Lanjutkan", "button_discard": "Buang", "delete_hint": "Tindakan ini tidak dapat dibatalkan.", "archive_hint": "Anda dapat menemukannya di “Obrolan yang diarsipkan”." };
  const notification$c = {"bulk_interrupted": "Terhenti: sesi ChatGPT tidak tersedia. Muat ulang halaman lalu lanjutkan. Diproses {done} dari {total}.", "bulk_rate_limited": "ChatGPT membatasi frekuensi permintaan. Ekstensi memperlambat dan akan melanjutkan secara otomatis.", "bulk_stopped": "Dihentikan. Diproses {done} dari {total}", "bulk_deleted": "Chat dihapus: {done} dari {total}", "bulk_archived": "Chat diarsipkan: {done} dari {total}", "bulk_background_delete": "Menghapus di latar belakang, sekitar {minutes} mnt. Tetap gunakan ChatGPT seperti biasa — jika tab ditutup, kami lanjutkan saat Anda membukanya lagi.", "bulk_background_archive": "Mengarsipkan di latar belakang, sekitar {minutes} mnt. Tetap gunakan ChatGPT seperti biasa — jika tab ditutup, kami lanjutkan saat Anda membukanya lagi.", "success_email_copied": "Email disalin", "error_generic": "Terjadi kesalahan. Silakan coba lagi.", "error_reload_page": "Ekstensi telah diperbarui. Muat ulang halaman untuk melanjutkan.", "error_copy_failed": "Alamat gagal disalin. Email kami: {email}"};
  const settings$c = {"title": "Pengaturan", "account_title": "Akun", "account_label_user_id": "ID Pengguna", "contacts_title": "Kontak", "privacy_policy": "Kebijakan privasi"};
  const id = {
    bulk_delete: bulk_delete$c,
    bulk_delete_description: bulk_delete_description$c,
    count_selected_chats: count_selected_chats$c,
    button_select_all_chats: button_select_all_chats$c,
    button_deselect_all_chats: button_deselect_all_chats$c,
    button_select_chats: button_select_chats$c,
    button_done: button_done$c,
    button_bulk_archive: button_bulk_archive$c,
    button_bulk_archiving: button_bulk_archiving$c,
    button_bulk_delete: button_bulk_delete$c,
    button_bulk_deleting: button_bulk_deleting$c,
    window_confirmation_button_confirm: window_confirmation_button_confirm$c,
    window_confirmation_button_cancel: window_confirmation_button_cancel$c,
    window_confirmation_archive_question: window_confirmation_archive_question$c,
    window_confirmation_delete_question: window_confirmation_delete_question$c,
    bulk: bulk$c,
    notification: notification$c,
    settings: settings$c,
  };
  const bulk_delete$b = "Eliminazione di massa";
  const bulk_delete_description$b = "Seleziona più chat ed esegui un'azione di massa";
  const count_selected_chats$b = "Selezionati";
  const button_select_all_chats$b = "Seleziona tutto";
  const button_deselect_all_chats$b = "Deseleziona tutto";
  const button_select_chats$b = "Seleziona";
  const button_done$b = "Fine";
  const button_bulk_archive$b = "Archivia";
  const button_bulk_archiving$b = "Archiviazione";
  const button_bulk_delete$b = "Elimina";
  const button_bulk_deleting$b = "Eliminazione";
  const window_confirmation_button_confirm$b = "Conferma";
  const window_confirmation_button_cancel$b = "Annulla";
  const window_confirmation_archive_question$b = "Sei sicuro di voler archiviare le chat?";
  const window_confirmation_delete_question$b = "Sei sicuro di voler eliminare le chat?";
  const bulk$b = { "progress": "Elaborati {done} di {total}", "eta": "ancora ~{minutes} min", "slow_reason": "ChatGPT elimina le chat una alla volta, circa 7 s ciascuna", "background_hint": "Continua a usare ChatGPT come sempre. Se chiudi la scheda, riprenderemo quando riaprirai ChatGPT.", "cooldown": "ChatGPT sta limitando le richieste. Ripresa tra {seconds} s", "button_stop": "Ferma", "button_background": "In background", "resume_question": "Azione incompiuta: {count} rimasti", "button_resume": "Riprendi", "button_discard": "Annulla", "delete_hint": "Questa azione non può essere annullata.", "archive_hint": "Li troverai in «Chat archiviate»." };
  const notification$b = {"bulk_interrupted": "Interrotto: la sessione ChatGPT non è disponibile. Ricarica la pagina e riprendi. Elaborati {done} di {total}.", "bulk_rate_limited": "ChatGPT ha limitato la frequenza delle richieste. L'estensione ha rallentato e continuerà automaticamente.", "bulk_stopped": "Interrotto. Elaborati {done} di {total}", "bulk_deleted": "Chat eliminate: {done} di {total}", "bulk_archived": "Chat archiviate: {done} di {total}", "bulk_background_delete": "Eliminazione in background, circa {minutes} min. Continua a usare ChatGPT come sempre: se chiudi la scheda, riprenderemo quando lo riaprirai.", "bulk_background_archive": "Archiviazione in background, circa {minutes} min. Continua a usare ChatGPT come sempre: se chiudi la scheda, riprenderemo quando lo riaprirai.", "success_email_copied": "Email copiata", "error_generic": "Si è verificato un errore. Riprova.", "error_reload_page": "L'estensione è stata aggiornata. Ricarica la pagina per continuare.", "error_copy_failed": "Impossibile copiare l'indirizzo. La nostra email: {email}"};
  const settings$b = {"title": "Impostazioni", "account_title": "Account", "account_label_user_id": "ID utente", "contacts_title": "Contatti", "privacy_policy": "Informativa sulla privacy"};
  const it = {
    bulk_delete: bulk_delete$b,
    bulk_delete_description: bulk_delete_description$b,
    count_selected_chats: count_selected_chats$b,
    button_select_all_chats: button_select_all_chats$b,
    button_deselect_all_chats: button_deselect_all_chats$b,
    button_select_chats: button_select_chats$b,
    button_done: button_done$b,
    button_bulk_archive: button_bulk_archive$b,
    button_bulk_archiving: button_bulk_archiving$b,
    button_bulk_delete: button_bulk_delete$b,
    button_bulk_deleting: button_bulk_deleting$b,
    window_confirmation_button_confirm: window_confirmation_button_confirm$b,
    window_confirmation_button_cancel: window_confirmation_button_cancel$b,
    window_confirmation_archive_question: window_confirmation_archive_question$b,
    window_confirmation_delete_question: window_confirmation_delete_question$b,
    bulk: bulk$b,
    notification: notification$b,
    settings: settings$b,
  };
  const bulk_delete$a = "一括削除";
  const bulk_delete_description$a = "複数のチャットを選択して一括操作を実行";
  const count_selected_chats$a = "選択済み";
  const button_select_all_chats$a = "すべて選択";
  const button_deselect_all_chats$a = "すべて解除";
  const button_select_chats$a = "選択";
  const button_done$a = "完了";
  const button_bulk_archive$a = "アーカイブ";
  const button_bulk_archiving$a = "アーカイブ中";
  const button_bulk_delete$a = "削除";
  const button_bulk_deleting$a = "削除中";
  const window_confirmation_button_confirm$a = "確認";
  const window_confirmation_button_cancel$a = "キャンセル";
  const window_confirmation_archive_question$a = "チャットをアーカイブしますか？";
  const window_confirmation_delete_question$a = "チャットを削除しますか？";
  const bulk$a = { "progress": "{total} 件中 {done} 件を処理しました", "eta": "残り約{minutes}分", "slow_reason": "ChatGPTはチャットを1件ずつ削除します（1件あたり約7秒）", "background_hint": "ChatGPTはいつも通り使えます。タブを閉じても、次にChatGPTを開いたときに続きから再開します。", "cooldown": "ChatGPT がリクエストを制限しています。{seconds} 秒後に再開します", "button_stop": "停止", "button_background": "バックグラウンドで", "resume_question": "未完了の操作: 残り {count} 件", "button_resume": "再開", "button_discard": "破棄", "delete_hint": "この操作は元に戻せません。", "archive_hint": "「アーカイブ済みのチャット」で確認できます。" };
  const notification$a = {"bulk_interrupted": "中断しました: ChatGPT のセッションを利用できません。ページを再読み込みして再開してください。{total} 件中 {done} 件を処理しました。", "bulk_rate_limited": "ChatGPT がリクエスト頻度を制限しました。拡張機能は速度を落として自動的に続行します。", "bulk_stopped": "停止しました。{total} 件中 {done} 件を処理しました", "bulk_deleted": "チャットを削除しました: {total} 件中 {done} 件", "bulk_archived": "チャットをアーカイブしました: {total} 件中 {done} 件", "bulk_background_delete": "バックグラウンドで削除中です（約{minutes}分）。ChatGPTはいつも通り使えます。タブを閉じても、次に開いたときに続きから再開します。", "bulk_background_archive": "バックグラウンドでアーカイブ中です（約{minutes}分）。ChatGPTはいつも通り使えます。タブを閉じても、次に開いたときに続きから再開します。", "success_email_copied": "メールアドレスをコピーしました", "error_generic": "問題が発生しました。もう一度お試しください。", "error_reload_page": "拡張機能が更新されました。続行するにはページを再読み込みしてください。", "error_copy_failed": "アドレスをコピーできませんでした。メールアドレス: {email}"};
  const settings$a = {"title": "設定", "account_title": "アカウント", "account_label_user_id": "ユーザーID", "contacts_title": "連絡先", "privacy_policy": "プライバシーポリシー"};
  const ja = {
    bulk_delete: bulk_delete$a,
    bulk_delete_description: bulk_delete_description$a,
    count_selected_chats: count_selected_chats$a,
    button_select_all_chats: button_select_all_chats$a,
    button_deselect_all_chats: button_deselect_all_chats$a,
    button_select_chats: button_select_chats$a,
    button_done: button_done$a,
    button_bulk_archive: button_bulk_archive$a,
    button_bulk_archiving: button_bulk_archiving$a,
    button_bulk_delete: button_bulk_delete$a,
    button_bulk_deleting: button_bulk_deleting$a,
    window_confirmation_button_confirm: window_confirmation_button_confirm$a,
    window_confirmation_button_cancel: window_confirmation_button_cancel$a,
    window_confirmation_archive_question: window_confirmation_archive_question$a,
    window_confirmation_delete_question: window_confirmation_delete_question$a,
    bulk: bulk$a,
    notification: notification$a,
    settings: settings$a,
  };
  const bulk_delete$9 = "일괄 삭제";
  const bulk_delete_description$9 = "여러 채팅을 선택하고 일괄 작업을 수행하세요";
  const count_selected_chats$9 = "선택됨";
  const button_select_all_chats$9 = "모두 선택";
  const button_deselect_all_chats$9 = "모두 해제";
  const button_select_chats$9 = "선택";
  const button_done$9 = "완료";
  const button_bulk_archive$9 = "보관";
  const button_bulk_archiving$9 = "보관 중";
  const button_bulk_delete$9 = "삭제";
  const button_bulk_deleting$9 = "삭제 중";
  const window_confirmation_button_confirm$9 = "확인";
  const window_confirmation_button_cancel$9 = "취소";
  const window_confirmation_archive_question$9 = "채팅을 보관하시겠습니까?";
  const window_confirmation_delete_question$9 = "채팅을 삭제하시겠습니까?";
  const bulk$9 = { "progress": "{total}개 중 {done}개 처리됨", "eta": "약 {minutes}분 남음", "slow_reason": "ChatGPT는 채팅을 하나씩 삭제해요. 채팅당 약 7초", "background_hint": "ChatGPT를 평소처럼 사용하세요. 탭을 닫아도 ChatGPT를 다시 열면 이어서 진행해요.", "cooldown": "ChatGPT가 요청을 제한하고 있습니다. {seconds}초 후에 계속합니다", "button_stop": "중지", "button_background": "백그라운드로", "resume_question": "완료되지 않은 작업: {count}개 남음", "button_resume": "계속", "button_discard": "취소", "delete_hint": "이 작업은 되돌릴 수 없습니다.", "archive_hint": "‘보관된 채팅’에서 확인할 수 있습니다." };
  const notification$9 = {"bulk_interrupted": "중단됨: ChatGPT 세션을 사용할 수 없습니다. 페이지를 새로 고친 후 계속하세요. {total}개 중 {done}개 처리됨.", "bulk_rate_limited": "ChatGPT가 요청 빈도를 제한했습니다. 확장 프로그램이 속도를 낮추고 자동으로 계속합니다.", "bulk_stopped": "중지됨. {total}개 중 {done}개 처리됨", "bulk_deleted": "채팅 삭제 완료: {total}개 중 {done}개", "bulk_archived": "채팅 보관 완료: {total}개 중 {done}개", "bulk_background_delete": "백그라운드에서 삭제 중이에요. 약 {minutes}분 걸려요. ChatGPT를 평소처럼 사용하세요. 탭을 닫아도 다시 열면 이어서 진행해요.", "bulk_background_archive": "백그라운드에서 보관 중이에요. 약 {minutes}분 걸려요. ChatGPT를 평소처럼 사용하세요. 탭을 닫아도 다시 열면 이어서 진행해요.", "success_email_copied": "이메일이 복사되었습니다", "error_generic": "문제가 발생했습니다. 다시 시도해 주세요.", "error_reload_page": "확장 프로그램이 업데이트되었습니다. 계속하려면 페이지를 새로 고치세요.", "error_copy_failed": "주소를 복사하지 못했습니다. 이메일: {email}"};
  const settings$9 = {"title": "설정", "account_title": "계정", "account_label_user_id": "사용자 ID", "contacts_title": "연락처", "privacy_policy": "개인정보 처리방침"};
  const ko = {
    bulk_delete: bulk_delete$9,
    bulk_delete_description: bulk_delete_description$9,
    count_selected_chats: count_selected_chats$9,
    button_select_all_chats: button_select_all_chats$9,
    button_deselect_all_chats: button_deselect_all_chats$9,
    button_select_chats: button_select_chats$9,
    button_done: button_done$9,
    button_bulk_archive: button_bulk_archive$9,
    button_bulk_archiving: button_bulk_archiving$9,
    button_bulk_delete: button_bulk_delete$9,
    button_bulk_deleting: button_bulk_deleting$9,
    window_confirmation_button_confirm: window_confirmation_button_confirm$9,
    window_confirmation_button_cancel: window_confirmation_button_cancel$9,
    window_confirmation_archive_question: window_confirmation_archive_question$9,
    window_confirmation_delete_question: window_confirmation_delete_question$9,
    bulk: bulk$9,
    notification: notification$9,
    settings: settings$9,
  };
  const bulk_delete$8 = "Massaal verwijderen";
  const bulk_delete_description$8 = "Selecteer meerdere chats en voer een bulkactie uit";
  const count_selected_chats$8 = "Geselecteerd";
  const button_select_all_chats$8 = "Alles selecteren";
  const button_deselect_all_chats$8 = "Alles deselecteren";
  const button_select_chats$8 = "Selecteren";
  const button_done$8 = "Klaar";
  const button_bulk_archive$8 = "Archiveren";
  const button_bulk_archiving$8 = "Archiveren";
  const button_bulk_delete$8 = "Verwijderen";
  const button_bulk_deleting$8 = "Verwijderen";
  const window_confirmation_button_confirm$8 = "Bevestigen";
  const window_confirmation_button_cancel$8 = "Annuleren";
  const window_confirmation_archive_question$8 = "Weet je zeker dat je de chats wilt archiveren?";
  const window_confirmation_delete_question$8 = "Weet je zeker dat je de chats wilt verwijderen?";
  const bulk$8 = { "progress": "Verwerkt {done} van {total}", "eta": "nog ~{minutes} min", "slow_reason": "ChatGPT verwijdert chats één voor één, ongeveer 7 s per chat", "background_hint": "Gebruik ChatGPT gewoon verder. Sluit je het tabblad, dan gaan we verder zodra je ChatGPT weer opent.", "cooldown": "ChatGPT beperkt de verzoeken. Hervatten over {seconds} s", "button_stop": "Stoppen", "button_background": "Op de achtergrond", "resume_question": "Onafgeronde actie: nog {count}", "button_resume": "Hervatten", "button_discard": "Verwerpen", "delete_hint": "Dit kan niet ongedaan worden gemaakt.", "archive_hint": "Je vindt ze bij ‘Gearchiveerde chats’." };
  const notification$8 = {"bulk_interrupted": "Onderbroken: de ChatGPT-sessie is niet beschikbaar. Herlaad de pagina en hervat. Verwerkt {done} van {total}.", "bulk_rate_limited": "ChatGPT heeft de aanvraagsnelheid beperkt. De extensie is vertraagd en gaat automatisch verder.", "bulk_stopped": "Gestopt. Verwerkt {done} van {total}", "bulk_deleted": "Chats verwijderd: {done} van {total}", "bulk_archived": "Chats gearchiveerd: {done} van {total}", "bulk_background_delete": "Wordt op de achtergrond verwijderd, ongeveer {minutes} min. Gebruik ChatGPT gewoon verder – sluit je het tabblad, dan gaan we verder zodra je het weer opent.", "bulk_background_archive": "Wordt op de achtergrond gearchiveerd, ongeveer {minutes} min. Gebruik ChatGPT gewoon verder – sluit je het tabblad, dan gaan we verder zodra je het weer opent.", "success_email_copied": "E-mail gekopieerd", "error_generic": "Er ging iets mis. Probeer het opnieuw.", "error_reload_page": "De extensie is bijgewerkt. Herlaad de pagina om verder te gaan.", "error_copy_failed": "Het adres kon niet worden gekopieerd. Ons e-mailadres: {email}"};
  const settings$8 = {"title": "Instellingen", "account_title": "Account", "account_label_user_id": "Gebruikers-ID", "contacts_title": "Contacten", "privacy_policy": "Privacybeleid"};
  const nl = {
    bulk_delete: bulk_delete$8,
    bulk_delete_description: bulk_delete_description$8,
    count_selected_chats: count_selected_chats$8,
    button_select_all_chats: button_select_all_chats$8,
    button_deselect_all_chats: button_deselect_all_chats$8,
    button_select_chats: button_select_chats$8,
    button_done: button_done$8,
    button_bulk_archive: button_bulk_archive$8,
    button_bulk_archiving: button_bulk_archiving$8,
    button_bulk_delete: button_bulk_delete$8,
    button_bulk_deleting: button_bulk_deleting$8,
    window_confirmation_button_confirm: window_confirmation_button_confirm$8,
    window_confirmation_button_cancel: window_confirmation_button_cancel$8,
    window_confirmation_archive_question: window_confirmation_archive_question$8,
    window_confirmation_delete_question: window_confirmation_delete_question$8,
    bulk: bulk$8,
    notification: notification$8,
    settings: settings$8,
  };
  const bulk_delete$7 = "Usuwanie zbiorcze";
  const bulk_delete_description$7 = "Wybierz wiele czatów i wykonaj operację zbiorczą";
  const count_selected_chats$7 = "Wybrane";
  const button_select_all_chats$7 = "Zaznacz wszystko";
  const button_deselect_all_chats$7 = "Odznacz wszystko";
  const button_select_chats$7 = "Zaznacz";
  const button_done$7 = "Gotowe";
  const button_bulk_archive$7 = "Archiwizuj";
  const button_bulk_archiving$7 = "Archiwizowanie";
  const button_bulk_delete$7 = "Usuń";
  const button_bulk_deleting$7 = "Usuwanie";
  const window_confirmation_button_confirm$7 = "Potwierdź";
  const window_confirmation_button_cancel$7 = "Anuluj";
  const window_confirmation_archive_question$7 = "Czy na pewno chcesz archiwizować czaty?";
  const window_confirmation_delete_question$7 = "Czy na pewno chcesz usunąć czaty?";
  const bulk$7 = { "progress": "Przetworzono {done} z {total}", "eta": "zostało ~{minutes} min", "slow_reason": "ChatGPT usuwa czaty pojedynczo, około 7 s na czat", "background_hint": "Korzystaj z ChatGPT jak zwykle. Jeśli zamkniesz kartę, wznowimy, gdy znów otworzysz ChatGPT.", "cooldown": "ChatGPT ogranicza liczbę żądań. Wznowienie za {seconds} s", "button_stop": "Zatrzymaj", "button_background": "W tle", "resume_question": "Niedokończone działanie: pozostało {count}", "button_resume": "Wznów", "button_discard": "Odrzuć", "delete_hint": "Tej operacji nie można cofnąć.", "archive_hint": "Znajdziesz je w sekcji „Zarchiwizowane czaty”." };
  const notification$7 = {"bulk_interrupted": "Przerwano: sesja ChatGPT jest niedostępna. Odśwież stronę i wznów. Przetworzono {done} z {total}.", "bulk_rate_limited": "ChatGPT ograniczył częstotliwość żądań. Rozszerzenie zwolniło i będzie kontynuować automatycznie.", "bulk_stopped": "Zatrzymano. Przetworzono {done} z {total}", "bulk_deleted": "Usunięte czaty: {done} z {total}", "bulk_archived": "Zarchiwizowane czaty: {done} z {total}", "bulk_background_delete": "Usuwamy w tle, około {minutes} min. Korzystaj z ChatGPT jak zwykle, a jeśli zamkniesz kartę, wznowimy, gdy znów go otworzysz.", "bulk_background_archive": "Archiwizujemy w tle, około {minutes} min. Korzystaj z ChatGPT jak zwykle, a jeśli zamkniesz kartę, wznowimy, gdy znów go otworzysz.", "success_email_copied": "E-mail skopiowany", "error_generic": "Coś poszło nie tak. Spróbuj ponownie.", "error_reload_page": "Rozszerzenie zostało zaktualizowane. Odśwież stronę, aby kontynuować.", "error_copy_failed": "Nie udało się skopiować adresu. Nasz e-mail: {email}"};
  const settings$7 = {"title": "Ustawienia", "account_title": "Konto", "account_label_user_id": "ID użytkownika", "contacts_title": "Kontakty", "privacy_policy": "Polityka prywatności"};
  const pl = {
    bulk_delete: bulk_delete$7,
    bulk_delete_description: bulk_delete_description$7,
    count_selected_chats: count_selected_chats$7,
    button_select_all_chats: button_select_all_chats$7,
    button_deselect_all_chats: button_deselect_all_chats$7,
    button_select_chats: button_select_chats$7,
    button_done: button_done$7,
    button_bulk_archive: button_bulk_archive$7,
    button_bulk_archiving: button_bulk_archiving$7,
    button_bulk_delete: button_bulk_delete$7,
    button_bulk_deleting: button_bulk_deleting$7,
    window_confirmation_button_confirm: window_confirmation_button_confirm$7,
    window_confirmation_button_cancel: window_confirmation_button_cancel$7,
    window_confirmation_archive_question: window_confirmation_archive_question$7,
    window_confirmation_delete_question: window_confirmation_delete_question$7,
    bulk: bulk$7,
    notification: notification$7,
    settings: settings$7,
  };
  const bulk_delete$6 = "Exclusão em massa";
  const bulk_delete_description$6 = "Selecione várias conversas e execute uma ação em massa";
  const count_selected_chats$6 = "Selecionadas";
  const button_select_all_chats$6 = "Selecionar tudo";
  const button_deselect_all_chats$6 = "Desmarcar tudo";
  const button_select_chats$6 = "Selecionar";
  const button_done$6 = "Concluído";
  const button_bulk_archive$6 = "Arquivar";
  const button_bulk_archiving$6 = "Arquivando";
  const button_bulk_delete$6 = "Excluir";
  const button_bulk_deleting$6 = "Excluindo";
  const window_confirmation_button_confirm$6 = "Confirmar";
  const window_confirmation_button_cancel$6 = "Cancelar";
  const window_confirmation_archive_question$6 = "Tem certeza de que deseja arquivar as conversas?";
  const window_confirmation_delete_question$6 = "Tem certeza de que deseja excluir as conversas?";
  const bulk$6 = { "progress": "Processados {done} de {total}", "eta": "faltam ~{minutes} min", "slow_reason": "O ChatGPT apaga as conversas uma a uma, cerca de 7 s cada", "background_hint": "Continue usando o ChatGPT normalmente. Se fechar a aba, continuaremos quando você abrir o ChatGPT de novo.", "cooldown": "O ChatGPT está limitando as solicitações. Retomando em {seconds} s", "button_stop": "Parar", "button_background": "Em segundo plano", "resume_question": "Ação inacabada: {count} restantes", "button_resume": "Retomar", "button_discard": "Descartar", "delete_hint": "Esta ação não pode ser desfeita.", "archive_hint": "Você vai encontrá-los em “Chats arquivados”." };
  const notification$6 = {"bulk_interrupted": "Interrompido: a sessão do ChatGPT está indisponível. Recarregue a página e retome. Processados {done} de {total}.", "bulk_rate_limited": "O ChatGPT limitou a frequência das solicitações. A extensão reduziu a velocidade e continuará automaticamente.", "bulk_stopped": "Interrompido. Processados {done} de {total}", "bulk_deleted": "Chats excluídos: {done} de {total}", "bulk_archived": "Chats arquivados: {done} de {total}", "bulk_background_delete": "Excluindo em segundo plano, cerca de {minutes} min. Continue usando o ChatGPT normalmente: se fechar a aba, continuaremos quando você o abrir de novo.", "bulk_background_archive": "Arquivando em segundo plano, cerca de {minutes} min. Continue usando o ChatGPT normalmente: se fechar a aba, continuaremos quando você o abrir de novo.", "success_email_copied": "E-mail copiado", "error_generic": "Algo deu errado. Tente novamente.", "error_reload_page": "A extensão foi atualizada. Recarregue a página para continuar.", "error_copy_failed": "Não foi possível copiar o endereço. Nosso e-mail: {email}"};
  const settings$6 = {"title": "Configurações", "account_title": "Conta", "account_label_user_id": "ID do usuário", "contacts_title": "Contatos", "privacy_policy": "Política de privacidade"};
  const pt = {
    bulk_delete: bulk_delete$6,
    bulk_delete_description: bulk_delete_description$6,
    count_selected_chats: count_selected_chats$6,
    button_select_all_chats: button_select_all_chats$6,
    button_deselect_all_chats: button_deselect_all_chats$6,
    button_select_chats: button_select_chats$6,
    button_done: button_done$6,
    button_bulk_archive: button_bulk_archive$6,
    button_bulk_archiving: button_bulk_archiving$6,
    button_bulk_delete: button_bulk_delete$6,
    button_bulk_deleting: button_bulk_deleting$6,
    window_confirmation_button_confirm: window_confirmation_button_confirm$6,
    window_confirmation_button_cancel: window_confirmation_button_cancel$6,
    window_confirmation_archive_question: window_confirmation_archive_question$6,
    window_confirmation_delete_question: window_confirmation_delete_question$6,
    bulk: bulk$6,
    notification: notification$6,
    settings: settings$6,
  };
  const bulk_delete$5 = "Массовое удаление";
  const bulk_delete_description$5 = "Выберите несколько чатов и выполните массовое действие";
  const count_selected_chats$5 = "Выбрано";
  const button_select_all_chats$5 = "Выбрать все";
  const button_deselect_all_chats$5 = "Снять выделение";
  const button_select_chats$5 = "Выбрать";
  const button_done$5 = "Готово";
  const button_bulk_archive$5 = "Архивировать";
  const button_bulk_archiving$5 = "Архивирование";
  const button_bulk_delete$5 = "Удалить";
  const button_bulk_deleting$5 = "Удаление";
  const window_confirmation_button_confirm$5 = "Подтвердить";
  const window_confirmation_button_cancel$5 = "Отмена";
  const window_confirmation_archive_question$5 = "Вы уверены, что хотите архивировать чаты?";
  const window_confirmation_delete_question$5 = "Вы уверены, что хотите удалить чаты?";
  const bulk$5 = { "progress": "Обработано {done} из {total}", "eta": "осталось ~{minutes} мин", "slow_reason": "ChatGPT удаляет чаты по одному, около 7 с на чат", "background_hint": "Пользуйтесь ChatGPT как обычно. Закроете вкладку — продолжим, когда откроете ChatGPT снова.", "cooldown": "ChatGPT ограничил частоту запросов. Продолжим через {seconds} с", "button_stop": "Остановить", "button_background": "В фоне", "resume_question": "Незавершённое действие: осталось {count}", "button_resume": "Продолжить", "button_discard": "Отменить", "delete_hint": "Это действие нельзя отменить.", "archive_hint": "Они появятся в разделе «Архивированные чаты»." };
  const notification$5 = {"bulk_interrupted": "Прервано: сессия ChatGPT недоступна. Обновите страницу и продолжите. Обработано {done} из {total}.", "bulk_rate_limited": "ChatGPT ограничил частоту запросов. Расширение сбавило темп и продолжит автоматически.", "bulk_stopped": "Остановлено. Обработано {done} из {total}", "bulk_deleted": "Чаты удалены: {done} из {total}", "bulk_archived": "Чаты в архиве: {done} из {total}", "bulk_background_delete": "Удаляем в фоне, около {minutes} мин. Пользуйтесь ChatGPT как обычно, а закроете вкладку — продолжим, когда откроете его снова.", "bulk_background_archive": "Архивируем в фоне, около {minutes} мин. Пользуйтесь ChatGPT как обычно, а закроете вкладку — продолжим, когда откроете его снова.", "success_email_copied": "Email скопирован", "error_generic": "Что-то пошло не так. Попробуйте ещё раз.", "error_reload_page": "Расширение обновилось. Обновите страницу, чтобы продолжить.", "error_copy_failed": "Не удалось скопировать адрес. Наша почта: {email}"};
  const settings$5 = {"title": "Настройки", "account_title": "Аккаунт", "account_label_user_id": "ID пользователя", "contacts_title": "Контакты", "privacy_policy": "Политика конфиденциальности"};
  const ru = {
    bulk_delete: bulk_delete$5,
    bulk_delete_description: bulk_delete_description$5,
    count_selected_chats: count_selected_chats$5,
    button_select_all_chats: button_select_all_chats$5,
    button_deselect_all_chats: button_deselect_all_chats$5,
    button_select_chats: button_select_chats$5,
    button_done: button_done$5,
    button_bulk_archive: button_bulk_archive$5,
    button_bulk_archiving: button_bulk_archiving$5,
    button_bulk_delete: button_bulk_delete$5,
    button_bulk_deleting: button_bulk_deleting$5,
    window_confirmation_button_confirm: window_confirmation_button_confirm$5,
    window_confirmation_button_cancel: window_confirmation_button_cancel$5,
    window_confirmation_archive_question: window_confirmation_archive_question$5,
    window_confirmation_delete_question: window_confirmation_delete_question$5,
    bulk: bulk$5,
    notification: notification$5,
    settings: settings$5,
  };
  const bulk_delete$4 = "ลบแบบกลุ่ม";
  const bulk_delete_description$4 = "เลือกหลายแชตและดำเนินการแบบกลุ่ม";
  const count_selected_chats$4 = "เลือกแล้ว";
  const button_select_all_chats$4 = "เลือกทั้งหมด";
  const button_deselect_all_chats$4 = "ยกเลิกการเลือกทั้งหมด";
  const button_select_chats$4 = "เลือก";
  const button_done$4 = "เสร็จ";
  const button_bulk_archive$4 = "เก็บถาวร";
  const button_bulk_archiving$4 = "กำลังเก็บถาวร";
  const button_bulk_delete$4 = "ลบ";
  const button_bulk_deleting$4 = "กำลังลบ";
  const window_confirmation_button_confirm$4 = "ยืนยัน";
  const window_confirmation_button_cancel$4 = "ยกเลิก";
  const window_confirmation_archive_question$4 = "คุณแน่ใจหรือไม่ว่าต้องการเก็บถาวรแชต?";
  const window_confirmation_delete_question$4 = "คุณแน่ใจหรือไม่ว่าต้องการลบแชต?";
  const bulk$4 = { "progress": "ดำเนินการแล้ว {done} จาก {total}", "eta": "เหลืออีกราว {minutes} นาที", "slow_reason": "ChatGPT ลบแชตทีละรายการ ประมาณ 7 วินาทีต่อแชต", "background_hint": "ใช้ ChatGPT ต่อได้ตามปกติ ถ้าปิดแท็บ เราจะทำต่อเมื่อคุณเปิด ChatGPT อีกครั้ง", "cooldown": "ChatGPT กำลังจำกัดคำขอ จะดำเนินการต่อใน {seconds} วินาที", "button_stop": "หยุด", "button_background": "ทำงานเบื้องหลัง", "resume_question": "การดำเนินการที่ยังไม่เสร็จ: เหลือ {count}", "button_resume": "ดำเนินการต่อ", "button_discard": "ยกเลิก", "delete_hint": "การดำเนินการนี้ย้อนกลับไม่ได้", "archive_hint": "ดูได้ใน “แชทที่เก็บถาวร”" };
  const notification$4 = {"bulk_interrupted": "หยุดชั่วคราว: ไม่สามารถใช้เซสชัน ChatGPT ได้ กรุณารีเฟรชหน้าแล้วดำเนินการต่อ ดำเนินการแล้ว {done} จาก {total}", "bulk_rate_limited": "ChatGPT จำกัดความถี่ของคำขอ ส่วนขยายได้ชะลอความเร็วและจะดำเนินการต่ออัตโนมัติ", "bulk_stopped": "หยุดแล้ว ดำเนินการแล้ว {done} จาก {total}", "bulk_deleted": "ลบแชตแล้ว: {done} จาก {total}", "bulk_archived": "เก็บถาวรแชตแล้ว: {done} จาก {total}", "bulk_background_delete": "กำลังลบในเบื้องหลัง ประมาณ {minutes} นาที ใช้ ChatGPT ต่อได้ตามปกติ ถ้าปิดแท็บ เราจะทำต่อเมื่อคุณเปิดอีกครั้ง", "bulk_background_archive": "กำลังเก็บถาวรในเบื้องหลัง ประมาณ {minutes} นาที ใช้ ChatGPT ต่อได้ตามปกติ ถ้าปิดแท็บ เราจะทำต่อเมื่อคุณเปิดอีกครั้ง", "success_email_copied": "คัดลอกอีเมลแล้ว", "error_generic": "เกิดข้อผิดพลาด โปรดลองอีกครั้ง", "error_reload_page": "ส่วนขยายได้รับการอัปเดตแล้ว กรุณารีเฟรชหน้าเพื่อดำเนินการต่อ", "error_copy_failed": "ไม่สามารถคัดลอกที่อยู่ได้ อีเมลของเรา: {email}"};
  const settings$4 = {"title": "การตั้งค่า", "account_title": "บัญชี", "account_label_user_id": "รหัสผู้ใช้", "contacts_title": "ผู้ติดต่อ", "privacy_policy": "นโยบายความเป็นส่วนตัว"};
  const th = {
    bulk_delete: bulk_delete$4,
    bulk_delete_description: bulk_delete_description$4,
    count_selected_chats: count_selected_chats$4,
    button_select_all_chats: button_select_all_chats$4,
    button_deselect_all_chats: button_deselect_all_chats$4,
    button_select_chats: button_select_chats$4,
    button_done: button_done$4,
    button_bulk_archive: button_bulk_archive$4,
    button_bulk_archiving: button_bulk_archiving$4,
    button_bulk_delete: button_bulk_delete$4,
    button_bulk_deleting: button_bulk_deleting$4,
    window_confirmation_button_confirm: window_confirmation_button_confirm$4,
    window_confirmation_button_cancel: window_confirmation_button_cancel$4,
    window_confirmation_archive_question: window_confirmation_archive_question$4,
    window_confirmation_delete_question: window_confirmation_delete_question$4,
    bulk: bulk$4,
    notification: notification$4,
    settings: settings$4,
  };
  const bulk_delete$3 = "Toplu silme";
  const bulk_delete_description$3 = "Birden fazla sohbet seç ve toplu işlem gerçekleştir";
  const count_selected_chats$3 = "Seçildi";
  const button_select_all_chats$3 = "Tümünü seç";
  const button_deselect_all_chats$3 = "Tümünü kaldır";
  const button_select_chats$3 = "Seç";
  const button_done$3 = "Bitti";
  const button_bulk_archive$3 = "Arşivle";
  const button_bulk_archiving$3 = "Arşivleniyor";
  const button_bulk_delete$3 = "Sil";
  const button_bulk_deleting$3 = "Siliniyor";
  const window_confirmation_button_confirm$3 = "Onayla";
  const window_confirmation_button_cancel$3 = "İptal";
  const window_confirmation_archive_question$3 = "Sohbetleri arşivlemek istediğine emin misin?";
  const window_confirmation_delete_question$3 = "Sohbetleri silmek istediğine emin misin?";
  const bulk$3 = { "progress": "{total} sohbetten {done} tanesi işlendi", "eta": "~{minutes} dk kaldı", "slow_reason": "ChatGPT sohbetleri tek tek siler, her biri yaklaşık 7 sn", "background_hint": "ChatGPT'yi her zamanki gibi kullanın. Sekmeyi kapatırsanız ChatGPT'yi yeniden açtığınızda devam ederiz.", "cooldown": "ChatGPT istekleri sınırlıyor. {seconds} sn içinde devam edilecek", "button_stop": "Durdur", "button_background": "Arka planda", "resume_question": "Tamamlanmamış işlem: {count} kaldı", "button_resume": "Devam et", "button_discard": "Vazgeç", "delete_hint": "Bu işlem geri alınamaz.", "archive_hint": "Onları “Arşivlenmiş sohbetler” bölümünde bulabilirsin." };
  const notification$3 = {"bulk_interrupted": "Durduruldu: ChatGPT oturumu kullanılamıyor. Sayfayı yenileyip devam edin. {total} sohbetten {done} tanesi işlendi.", "bulk_rate_limited": "ChatGPT istek hızını sınırladı. Uzantı yavaşladı ve otomatik olarak devam edecek.", "bulk_stopped": "Durduruldu. {total} sohbetten {done} tanesi işlendi", "bulk_deleted": "Sohbetler silindi: {total} sohbetten {done} tanesi", "bulk_archived": "Sohbetler arşivlendi: {total} sohbetten {done} tanesi", "bulk_background_delete": "Arka planda siliniyor, yaklaşık {minutes} dk. ChatGPT'yi her zamanki gibi kullanın; sekmeyi kapatırsanız yeniden açtığınızda devam ederiz.", "bulk_background_archive": "Arka planda arşivleniyor, yaklaşık {minutes} dk. ChatGPT'yi her zamanki gibi kullanın; sekmeyi kapatırsanız yeniden açtığınızda devam ederiz.", "success_email_copied": "E-posta kopyalandı", "error_generic": "Bir şeyler ters gitti. Lütfen tekrar dene.", "error_reload_page": "Uzantı güncellendi. Devam etmek için sayfayı yenile.", "error_copy_failed": "Adres kopyalanamadı. E-posta adresimiz: {email}"};
  const settings$3 = {"title": "Ayarlar", "account_title": "Hesap", "account_label_user_id": "Kullanıcı ID", "contacts_title": "Kişiler", "privacy_policy": "Gizlilik politikası"};
  const tr = {
    bulk_delete: bulk_delete$3,
    bulk_delete_description: bulk_delete_description$3,
    count_selected_chats: count_selected_chats$3,
    button_select_all_chats: button_select_all_chats$3,
    button_deselect_all_chats: button_deselect_all_chats$3,
    button_select_chats: button_select_chats$3,
    button_done: button_done$3,
    button_bulk_archive: button_bulk_archive$3,
    button_bulk_archiving: button_bulk_archiving$3,
    button_bulk_delete: button_bulk_delete$3,
    button_bulk_deleting: button_bulk_deleting$3,
    window_confirmation_button_confirm: window_confirmation_button_confirm$3,
    window_confirmation_button_cancel: window_confirmation_button_cancel$3,
    window_confirmation_archive_question: window_confirmation_archive_question$3,
    window_confirmation_delete_question: window_confirmation_delete_question$3,
    bulk: bulk$3,
    notification: notification$3,
    settings: settings$3,
  };
  const bulk_delete$2 = "Масове видалення";
  const bulk_delete_description$2 = "Виберіть кілька чатів і виконайте масову дію";
  const count_selected_chats$2 = "Вибрано";
  const button_select_all_chats$2 = "Вибрати все";
  const button_deselect_all_chats$2 = "Зняти вибір";
  const button_select_chats$2 = "Вибрати";
  const button_done$2 = "Готово";
  const button_bulk_archive$2 = "Архівувати";
  const button_bulk_archiving$2 = "Архівування";
  const button_bulk_delete$2 = "Видалити";
  const button_bulk_deleting$2 = "Видалення";
  const window_confirmation_button_confirm$2 = "Підтвердити";
  const window_confirmation_button_cancel$2 = "Скасувати";
  const window_confirmation_archive_question$2 = "Ви впевнені, що хочете архівувати чати?";
  const window_confirmation_delete_question$2 = "Ви впевнені, що хочете видалити чати?";
  const bulk$2 = { "progress": "Оброблено {done} з {total}", "eta": "залишилось ~{minutes} хв", "slow_reason": "ChatGPT видаляє чати по одному, близько 7 с на чат", "background_hint": "Користуйтеся ChatGPT як зазвичай. Закриєте вкладку — продовжимо, коли знову відкриєте ChatGPT.", "cooldown": "ChatGPT обмежив частоту запитів. Продовжимо через {seconds} с", "button_stop": "Зупинити", "button_background": "У фоні", "resume_question": "Незавершена дія: залишилось {count}", "button_resume": "Продовжити", "button_discard": "Скасувати", "delete_hint": "Цю дію не можна скасувати.", "archive_hint": "Вони з’являться в розділі «Архівовані чати»." };
  const notification$2 = {"bulk_interrupted": "Перервано: сесія ChatGPT недоступна. Оновіть сторінку та продовжте. Оброблено {done} з {total}.", "bulk_rate_limited": "ChatGPT обмежив частоту запитів. Розширення сповільнилось і продовжить автоматично.", "bulk_stopped": "Зупинено. Оброблено {done} з {total}", "bulk_deleted": "Чати видалено: {done} з {total}", "bulk_archived": "Чати в архіві: {done} з {total}", "bulk_background_delete": "Видаляємо у фоні, близько {minutes} хв. Користуйтеся ChatGPT як зазвичай, а закриєте вкладку — продовжимо, коли відкриєте його знову.", "bulk_background_archive": "Архівуємо у фоні, близько {minutes} хв. Користуйтеся ChatGPT як зазвичай, а закриєте вкладку — продовжимо, коли відкриєте його знову.", "success_email_copied": "Email скопійовано", "error_generic": "Щось пішло не так. Спробуйте ще раз.", "error_reload_page": "Розширення оновилося. Оновіть сторінку, щоб продовжити.", "error_copy_failed": "Не вдалося скопіювати адресу. Наша пошта: {email}"};
  const settings$2 = {"title": "Налаштування", "account_title": "Акаунт", "account_label_user_id": "ID користувача", "contacts_title": "Контакти", "privacy_policy": "Політика конфіденційності"};
  const uk = {
    bulk_delete: bulk_delete$2,
    bulk_delete_description: bulk_delete_description$2,
    count_selected_chats: count_selected_chats$2,
    button_select_all_chats: button_select_all_chats$2,
    button_deselect_all_chats: button_deselect_all_chats$2,
    button_select_chats: button_select_chats$2,
    button_done: button_done$2,
    button_bulk_archive: button_bulk_archive$2,
    button_bulk_archiving: button_bulk_archiving$2,
    button_bulk_delete: button_bulk_delete$2,
    button_bulk_deleting: button_bulk_deleting$2,
    window_confirmation_button_confirm: window_confirmation_button_confirm$2,
    window_confirmation_button_cancel: window_confirmation_button_cancel$2,
    window_confirmation_archive_question: window_confirmation_archive_question$2,
    window_confirmation_delete_question: window_confirmation_delete_question$2,
    bulk: bulk$2,
    notification: notification$2,
    settings: settings$2,
  };
  const bulk_delete$1 = "Xóa hàng loạt";
  const bulk_delete_description$1 = "Chọn nhiều cuộc trò chuyện và thực hiện hành động hàng loạt";
  const count_selected_chats$1 = "Đã chọn";
  const button_select_all_chats$1 = "Chọn tất cả";
  const button_deselect_all_chats$1 = "Bỏ chọn tất cả";
  const button_select_chats$1 = "Chọn";
  const button_done$1 = "Xong";
  const button_bulk_archive$1 = "Lưu trữ";
  const button_bulk_archiving$1 = "Đang lưu trữ";
  const button_bulk_delete$1 = "Xóa";
  const button_bulk_deleting$1 = "Đang xóa";
  const window_confirmation_button_confirm$1 = "Xác nhận";
  const window_confirmation_button_cancel$1 = "Hủy";
  const window_confirmation_archive_question$1 = "Bạn có chắc muốn lưu trữ các cuộc trò chuyện không?";
  const window_confirmation_delete_question$1 = "Bạn có chắc muốn xóa các cuộc trò chuyện không?";
  const bulk$1 = { "progress": "Đã xử lý {done} trên {total}", "eta": "còn khoảng {minutes} phút", "slow_reason": "ChatGPT xóa từng cuộc trò chuyện một, mỗi cuộc khoảng 7 giây", "background_hint": "Cứ dùng ChatGPT như bình thường. Nếu đóng tab, chúng tôi sẽ tiếp tục khi bạn mở lại ChatGPT.", "cooldown": "ChatGPT đang giới hạn yêu cầu. Tiếp tục sau {seconds} giây", "button_stop": "Dừng", "button_background": "Chạy nền", "resume_question": "Thao tác chưa hoàn tất: còn {count}", "button_resume": "Tiếp tục", "button_discard": "Bỏ qua", "delete_hint": "Không thể hoàn tác thao tác này.", "archive_hint": "Bạn có thể tìm thấy chúng trong “Đoạn chat đã lưu trữ”." };
  const notification$1 = {"bulk_interrupted": "Đã dừng: phiên ChatGPT không khả dụng. Hãy tải lại trang và tiếp tục. Đã xử lý {done} trên {total}.", "bulk_rate_limited": "ChatGPT đã giới hạn tần suất yêu cầu. Tiện ích đã giảm tốc độ và sẽ tiếp tục tự động.", "bulk_stopped": "Đã dừng. Đã xử lý {done} trên {total}", "bulk_deleted": "Đã xóa đoạn chat: {done} trên {total}", "bulk_archived": "Đã lưu trữ đoạn chat: {done} trên {total}", "bulk_background_delete": "Đang xóa trong nền, khoảng {minutes} phút. Cứ dùng ChatGPT như bình thường — nếu đóng tab, chúng tôi sẽ tiếp tục khi bạn mở lại.", "bulk_background_archive": "Đang lưu trữ trong nền, khoảng {minutes} phút. Cứ dùng ChatGPT như bình thường — nếu đóng tab, chúng tôi sẽ tiếp tục khi bạn mở lại.", "success_email_copied": "Đã sao chép email", "error_generic": "Đã xảy ra lỗi. Vui lòng thử lại.", "error_reload_page": "Tiện ích đã được cập nhật. Hãy tải lại trang để tiếp tục.", "error_copy_failed": "Không thể sao chép địa chỉ. Email của chúng tôi: {email}"};
  const settings$1 = {"title": "Cài đặt", "account_title": "Tài khoản", "account_label_user_id": "ID người dùng", "contacts_title": "Danh bạ", "privacy_policy": "Chính sách bảo mật"};
  const vi = {
    bulk_delete: bulk_delete$1,
    bulk_delete_description: bulk_delete_description$1,
    count_selected_chats: count_selected_chats$1,
    button_select_all_chats: button_select_all_chats$1,
    button_deselect_all_chats: button_deselect_all_chats$1,
    button_select_chats: button_select_chats$1,
    button_done: button_done$1,
    button_bulk_archive: button_bulk_archive$1,
    button_bulk_archiving: button_bulk_archiving$1,
    button_bulk_delete: button_bulk_delete$1,
    button_bulk_deleting: button_bulk_deleting$1,
    window_confirmation_button_confirm: window_confirmation_button_confirm$1,
    window_confirmation_button_cancel: window_confirmation_button_cancel$1,
    window_confirmation_archive_question: window_confirmation_archive_question$1,
    window_confirmation_delete_question: window_confirmation_delete_question$1,
    bulk: bulk$1,
    notification: notification$1,
    settings: settings$1,
  };
  const bulk_delete = "批量删除";
  const bulk_delete_description = "选择多个聊天并执行批量操作";
  const count_selected_chats = "已选择";
  const button_select_all_chats = "全选";
  const button_deselect_all_chats = "取消全选";
  const button_select_chats = "选择";
  const button_done = "完成";
  const button_bulk_archive = "归档";
  const button_bulk_archiving = "归档中";
  const button_bulk_delete = "删除";
  const button_bulk_deleting = "删除中";
  const window_confirmation_button_confirm = "确认";
  const window_confirmation_button_cancel = "取消";
  const window_confirmation_archive_question = "确定要归档这些聊天吗？";
  const window_confirmation_delete_question = "确定要删除这些聊天吗？";
  const bulk = { "progress": "已处理 {done} / {total}", "eta": "剩余约 {minutes} 分钟", "slow_reason": "ChatGPT 逐个删除聊天，每个约 7 秒", "background_hint": "可以照常使用 ChatGPT。关闭标签页后，下次打开 ChatGPT 时会继续。", "cooldown": "ChatGPT 正在限制请求。将在 {seconds} 秒后继续", "button_stop": "停止", "button_background": "后台进行", "resume_question": "未完成的操作：还剩 {count} 个", "button_resume": "继续", "button_discard": "放弃", "delete_hint": "此操作无法撤销。", "archive_hint": "可在“已归档的聊天”中找到它们。" };
  const notification = {"bulk_interrupted": "已中断：ChatGPT 会话不可用。请刷新页面后继续。已处理 {done} / {total}。", "bulk_rate_limited": "ChatGPT 限制了请求频率。扩展已放慢速度，将自动继续。", "bulk_stopped": "已停止。已处理 {done} / {total}", "bulk_deleted": "已删除聊天：{done} / {total}", "bulk_archived": "已归档聊天：{done} / {total}", "bulk_background_delete": "正在后台删除，约 {minutes} 分钟。可以照常使用 ChatGPT，关闭标签页后，下次打开时会继续。", "bulk_background_archive": "正在后台归档，约 {minutes} 分钟。可以照常使用 ChatGPT，关闭标签页后，下次打开时会继续。", "success_email_copied": "邮箱已复制", "error_generic": "出现问题，请重试。", "error_reload_page": "扩展已更新，请刷新页面后继续。", "error_copy_failed": "无法复制地址。我们的邮箱：{email}"};
  const settings = {"title": "设置", "account_title": "账户", "account_label_user_id": "用户 ID", "contacts_title": "联系人", "privacy_policy": "隐私政策"};
  const zh = {
    bulk_delete,
    bulk_delete_description,
    count_selected_chats,
    button_select_all_chats,
    button_deselect_all_chats,
    button_select_chats,
    button_done,
    button_bulk_archive,
    button_bulk_archiving,
    button_bulk_delete,
    button_bulk_deleting,
    window_confirmation_button_confirm,
    window_confirmation_button_cancel,
    window_confirmation_archive_question,
    window_confirmation_delete_question,
    bulk,
    notification,
    settings,
  };
  const i18n = createI18n({
    legacy: false,
    locale: "en",
    fallbackLocale: "en",
    messages: {
      en,
      ar,
      de,
      es,
      fil,
      fr,
      id,
      it,
      ja,
      ko,
      nl,
      pl,
      pt,
      ru,
      th,
      tr,
      uk,
      vi,
      zh
    }
  });
  const isStorageAvailable = () => {
    try {
      return window.localStorage !== null;
    } catch {
      return false;
    }
  };
  function start() {
    listenUncaughtErrors();
    const appDiv = document.createElement("div");
    appDiv.id = "dac-app";
    appDiv.style.position = "fixed";
    appDiv.style.top = "0";
    appDiv.style.left = "0";
    appDiv.style.width = "0";
    appDiv.style.height = "0";
    appDiv.style.zIndex = "49";
    const pinia = createPinia();
    pinia.use(src_default);
    const app = createApp(_sfc_main);
    app.config.errorHandler = reportVueError;
    app.use(pinia).use(i18n).mount(appDiv);
    const ensureAppInserted = () => {
      if (!document.body || document.body.contains(appDiv)) {
        return;
      }
      document.body.append(appDiv);
    };
    ensureAppInserted();
    const observer = new MutationObserver(() => {
      ensureAppInserted();
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }
  if (isStorageAvailable()) {
    start();
  }
  exports.i18n = i18n;
  Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
  return exports;
}({});
