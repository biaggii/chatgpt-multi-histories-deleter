(function() {
  "use strict";
  const STACK_FRAMES = 3;
  const reported = /* @__PURE__ */ new Set();
  const isNetworkError = (error) => {
    if ((error == null ? void 0 : error.name) === "TimeoutError" || (error == null ? void 0 : error.name) === "AbortError") {
      return true;
    }
    return (error == null ? void 0 : error.name) === "TypeError" && /^(Failed to fetch|NetworkError|Load failed)/.test(error.message ?? "");
  };
  const isErrorLike = (error) => typeof (error == null ? void 0 : error.message) === "string" && typeof (error == null ? void 0 : error.stack) === "string";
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
    console.debug("[dac] error", { place, message, ...details, ...context });
  }
  function listenWorkerErrors() {
    self.addEventListener("error", (event) => {
      reportError("background.error", event.error ?? event.message);
    });
    self.addEventListener("unhandledrejection", (event) => {
      reportError("background.rejection", event.reason, { reasonType: describeReason(event.reason) });
    });
  }
  listenWorkerErrors();
})();
