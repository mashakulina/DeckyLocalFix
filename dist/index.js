const manifest = {"name":"Decky LocalFix"};
const API_VERSION = 2;
const internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
if (!internalAPIConnection) {
    throw new Error('[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.');
}
let api;
try {
    api = internalAPIConnection.connect(API_VERSION, manifest.name);
}
catch {
    api = internalAPIConnection.connect(1, manifest.name);
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
const call = api.call;
const callable = api.callable;
const definePlugin = (fn) => {
    return (...args) => {
        return fn(...args);
    };
};

var DefaultContext = {
  color: undefined,
  size: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var IconContext = SP_REACT.createContext && /*#__PURE__*/SP_REACT.createContext(DefaultContext);

var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), true).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /*#__PURE__*/SP_REACT.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return props => /*#__PURE__*/SP_REACT.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = conf => {
    var {
        attr,
        size,
        title
      } = props,
      svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /*#__PURE__*/SP_REACT.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className: className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /*#__PURE__*/SP_REACT.createElement("title", null, title), props.children);
  };
  return IconContext !== undefined ? /*#__PURE__*/SP_REACT.createElement(IconContext.Consumer, null, conf => elem(conf)) : elem(DefaultContext);
}

// THIS FILE IS AUTO GENERATED
function FaGlobe (props) {
  return GenIcon({"attr":{"viewBox":"0 0 496 512"},"child":[{"tag":"path","attr":{"d":"M336.5 160C322 70.7 287.8 8 248 8s-74 62.7-88.5 152h177zM152 256c0 22.2 1.2 43.5 3.3 64h185.3c2.1-20.5 3.3-41.8 3.3-64s-1.2-43.5-3.3-64H155.3c-2.1 20.5-3.3 41.8-3.3 64zm324.7-96c-28.6-67.9-86.5-120.4-158-141.6 24.4 33.8 41.2 84.7 50 141.6h108zM177.2 18.4C105.8 39.6 47.8 92.1 19.3 160h108c8.7-56.9 25.5-107.8 49.9-141.6zM487.4 192H372.7c2.1 21 3.3 42.5 3.3 64s-1.2 43-3.3 64h114.6c5.5-20.5 8.6-41.8 8.6-64s-3.1-43.5-8.5-64zM120 256c0-21.5 1.2-43 3.3-64H8.6C3.2 212.5 0 233.8 0 256s3.2 43.5 8.6 64h114.6c-2-21-3.2-42.5-3.2-64zm39.5 96c14.5 89.3 48.7 152 88.5 152s74-62.7 88.5-152h-177zm159.3 141.6c71.4-21.2 129.4-73.7 158-141.6h-108c-8.8 56.9-25.6 107.8-50 141.6zM19.3 352c28.6 67.9 86.5 120.4 158 141.6-24.4-33.8-41.2-84.7-50-141.6h-108z"},"child":[]}]})(props);
}

const getStatus = callable("get_status");
const listLocales = callable("list_locales");
const clearLocaleCall = callable("clear_locale");
/** Выбор переживает пересоздание панели QAM / сброс React state. */
const SS_PENDING_LOCALE = "DeckyLocalFix.pending_locale_id";
function readPendingLocaleId() {
    try {
        return sessionStorage.getItem(SS_PENDING_LOCALE);
    }
    catch {
        return null;
    }
}
function writePendingLocaleId(id) {
    try {
        if (id == null)
            sessionStorage.removeItem(SS_PENDING_LOCALE);
        else
            sessionStorage.setItem(SS_PENDING_LOCALE, id);
    }
    catch {
        /* ignore */
    }
}
/** Перезапуск через Steam (Game Mode) — надёжнее, чем systemctl/shutdown из Python-бэкенда. */
function restartViaSteamClient() {
    try {
        const sc = globalThis
            .SteamClient;
        if (typeof sc?.System?.RestartPC === "function") {
            sc.System.RestartPC();
            return true;
        }
    }
    catch {
        /* ignore */
    }
    return false;
}
const Content = () => {
    const ru = (navigator.language ?? "").toLowerCase().startsWith("ru");
    const [status, setStatus] = SP_REACT.useState(null);
    const [locales, setLocales] = SP_REACT.useState([]);
    const [selected, setSelected] = SP_REACT.useState(null);
    const [busy, setBusy] = SP_REACT.useState(false);
    const [toast, setToast] = SP_REACT.useState(null);
    const prevActiveRef = SP_REACT.useRef(undefined);
    const diskSnapshotRef = SP_REACT.useRef(null);
    const lastPickedLocaleRef = SP_REACT.useRef(null);
    const prevOptionsLenRef = SP_REACT.useRef(0);
    /** Remount Steam Dropdown при первом появлении options (иначе подпись часто пустая). */
    const [dropdownMountId, setDropdownMountId] = SP_REACT.useState(0);
    const refresh = SP_REACT.useCallback(async () => {
        const [st, list] = await Promise.all([getStatus(), listLocales()]);
        setStatus(st);
        setLocales(list);
    }, []);
    SP_REACT.useEffect(() => {
        refresh().catch(() => setToast(ru ? "Не удалось загрузить состояние" : "Failed to load status"));
    }, [refresh, ru]);
    const options = SP_REACT.useMemo(() => locales.map((l) => ({
        data: l.id,
        label: ru ? l.label_ru : l.label_en,
    })), [locales, ru]);
    SP_REACT.useEffect(() => {
        const n = options.length;
        if (n > 0 && prevOptionsLenRef.current === 0) {
            setDropdownMountId((id) => id + 1);
        }
        prevOptionsLenRef.current = n;
    }, [options.length]);
    const dropdownSelection = selected ?? options[0] ?? null;
    const pickLocale = SP_REACT.useCallback((opt) => {
        const next = options.find((o) => o.data === opt.data) ?? opt;
        lastPickedLocaleRef.current = next.data;
        writePendingLocaleId(next.data);
        setSelected(next);
    }, [options]);
    SP_REACT.useEffect(() => {
        if (!options.length || status == null)
            return;
        const id = status.active ? (status.locale_id ?? null) : null;
        const snap = diskSnapshotRef.current;
        const diskChanged = snap == null || snap.locale !== id || snap.active !== status.active;
        if (!diskChanged) {
            const pendingPick = readPendingLocaleId();
            if (pendingPick &&
                id != null &&
                pendingPick !== id &&
                options.some((o) => o.data === pendingPick)) {
                const opt = options.find((o) => o.data === pendingPick);
                lastPickedLocaleRef.current = pendingPick;
                setSelected(opt);
                return;
            }
            setSelected((sel) => {
                if (!sel) {
                    const p = readPendingLocaleId();
                    if (p && options.some((o) => o.data === p)) {
                        lastPickedLocaleRef.current = p;
                        return options.find((o) => o.data === p);
                    }
                    return options[0] ?? null;
                }
                return options.find((o) => o.data === sel.data) ?? sel;
            });
            return;
        }
        diskSnapshotRef.current = { locale: id, active: status.active };
        const match = id ? options.find((o) => o.data === id) : undefined;
        if (match) {
            const pending = readPendingLocaleId();
            if (pending && pending !== id && options.some((o) => o.data === pending)) {
                lastPickedLocaleRef.current = pending;
                setSelected(options.find((o) => o.data === pending));
                return;
            }
            lastPickedLocaleRef.current = null;
            writePendingLocaleId(null);
            setSelected(match);
            return;
        }
        const pending = readPendingLocaleId();
        if (pending && options.some((o) => o.data === pending)) {
            const o = options.find((x) => x.data === pending);
            lastPickedLocaleRef.current = pending;
            setSelected(o);
            return;
        }
        lastPickedLocaleRef.current = null;
        setSelected((prev) => {
            if (prev && options.some((o) => o.data === prev.data)) {
                return options.find((o) => o.data === prev.data);
            }
            return options[0] ?? null;
        });
    }, [options, status?.locale_id, status?.active]);
    SP_REACT.useEffect(() => {
        if (!options.length || status == null)
            return;
        const a = status.active;
        if (prevActiveRef.current === true && a === false) {
            lastPickedLocaleRef.current = null;
            writePendingLocaleId(null);
            setSelected(options[0] ?? null);
        }
        prevActiveRef.current = a;
    }, [status, options]);
    /** Строка статуса: до первого применения фикса не показываем «фикс не активен» — только загрузку и активное состояние. */
    const statusLine = () => {
        if (!status)
            return ru ? "Загрузка…" : "Loading…";
        if (!status.active)
            return null;
        return ru
            ? `Активна локаль: ${status.locale_id ?? "?"}`
            : `Active locale: ${status.locale_id ?? "?"}`;
    };
    const fixActive = status?.active === true;
    const openRebootPrompt = SP_REACT.useCallback(() => {
        const modalRes = DFL.showModal(SP_JSX.jsx(DFL.ConfirmModal, { bDisableBackgroundDismiss: true, strTitle: ru ? "Перезапуск консоли" : "Console restart", strDescription: ru ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: ["\u0427\u0442\u043E\u0431\u044B \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0432\u0441\u0442\u0443\u043F\u0438\u043B\u0438 \u0432 \u0441\u0438\u043B\u0443, \u043D\u0443\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043A\u043E\u043D\u0441\u043E\u043B\u044C", SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "\u041F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0435\u0439\u0447\u0430\u0441?"] })) : (SP_JSX.jsxs(SP_JSX.Fragment, { children: ["For changes to take effect, the console needs to be restarted.", SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "Restart now?"] })), strOKButtonText: ru ? "Перезапустить" : "Restart", strCancelButtonText: ru ? "Позже" : "Later", onOK: () => {
                modalRes.Close();
                if (restartViaSteamClient()) {
                    return;
                }
                void (async () => {
                    try {
                        const rr = await call("reboot_console");
                        if (!rr.ok) {
                            setToast(rr.error ?? (ru ? "Не удалось перезапустить" : "Could not reboot"));
                        }
                    }
                    catch (e) {
                        setToast(String(e));
                    }
                })();
            }, onCancel: () => {
                modalRes.Close();
            } }), window, { strTitle: "Decky LocalFix" });
    }, [ru]);
    const diskLocaleId = fixActive ? (status?.locale_id ?? null) : null;
    /** pending из sessionStorage — источник намерения при смене языка (React state иногда отстаёт от Dropdown). */
    const chosenLocaleId = readPendingLocaleId() ?? selected?.data ?? dropdownSelection?.data ?? null;
    /** Сброс только когда выбранная локаль совпадает с записанной на диске. */
    const primaryIsReset = fixActive &&
        diskLocaleId != null &&
        chosenLocaleId != null &&
        chosenLocaleId === diskLocaleId;
    const onPrimary = async () => {
        if (primaryIsReset) {
            setBusy(true);
            setToast(null);
            try {
                const r = await clearLocaleCall();
                if (!r.ok) {
                    setToast(r.error ?? (ru ? "Ошибка" : "Error"));
                    return;
                }
                await refresh();
                openRebootPrompt();
            }
            catch (e) {
                setToast(String(e));
            }
            finally {
                setBusy(false);
            }
            return;
        }
        const localeId = readPendingLocaleId() ??
            lastPickedLocaleRef.current ??
            selected?.data ??
            options[0]?.data ??
            null;
        if (!localeId)
            return;
        setBusy(true);
        setToast(null);
        try {
            const r = await call("apply_locale", { locale_id: localeId });
            if (!r.ok) {
                setToast(r.error ?? (ru ? "Ошибка" : "Error"));
                return;
            }
            lastPickedLocaleRef.current = null;
            writePendingLocaleId(null);
            await refresh();
            openRebootPrompt();
        }
        catch (e) {
            setToast(String(e));
        }
        finally {
            setBusy(false);
        }
    };
    const line = statusLine();
    const primaryLabel = primaryIsReset
        ? ru
            ? "Сбросить локаль"
            : "Reset locale"
        : ru
            ? "Применить локаль"
            : "Apply locale";
    const primaryDisabled = primaryIsReset ? busy : busy || !dropdownSelection;
    return (SP_JSX.jsxs(DFL.PanelSection, { title: ru ? "Локаль для игр" : "Locale for games", children: [line != null ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { className: DFL.staticClasses.Text, children: line }) })) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: options.length > 0 && dropdownSelection ? (SP_JSX.jsx(DFL.DropdownItem, { label: ru ? "Язык (UTF-8)" : "Language (UTF-8)", disabled: busy, rgOptions: options, selectedOption: dropdownSelection, strDefaultLabel: String(dropdownSelection.label), renderButtonValue: () => SP_JSX.jsx("span", { children: String(dropdownSelection.label) }), onChange: (opt) => {
                        const next = options.find((o) => o.data === opt?.data) ?? opt;
                        pickLocale(next);
                    } }, `deckylocalfix-lang-${dropdownMountId}`)) : (SP_JSX.jsx("div", { className: DFL.staticClasses.Text, children: ru ? "Загрузка списка…" : "Loading list…" })) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", label: primaryLabel, disabled: primaryDisabled, onClick: onPrimary, children: primaryLabel }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { className: DFL.staticClasses.Text, style: { fontSize: 11, opacity: 0.82, lineHeight: 1.45 }, children: ru ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx("span", { style: { fontWeight: 600 }, children: "\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u0435" }), SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "1. \u0414\u0430\u043D\u043D\u044B\u0439 \u043F\u043B\u0430\u0433\u0438\u043D \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0441 \u0438\u0433\u0440\u0430\u043C\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0431\u044B\u043B\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B \u0432 Steam \u0447\u0435\u0440\u0435\u0437 Add to Steam.", SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "2. \u0418\u0437\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u043E\u0442 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E\u0441\u0442\u0438 \u043F\u0440\u043E\u043F\u0438\u0441\u044B\u0432\u0430\u0442\u044C \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u0432\u0440\u043E\u0434\u0435", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: "HOST_LC_ALL=ru_RU.UTF-8 %command%" }), ",", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: "-rglLanguage ru-RU" }), " \u0438 \u0442. \u043F., \u0430 \u0442\u0430\u043A\u0436\u0435 \u043E\u0442 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: ".txt" }), "-\u0444\u0430\u0439\u043B\u043E\u0432 \u0441 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u0430\u043C\u0438 \u043B\u043E\u043A\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438.", SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "3. \u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0441 \u0438\u0433\u0440\u0430\u043C\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u044F\u0437\u044B\u043A.", SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "4. \u041D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0441 \u0438\u0433\u0440\u0430\u043C\u0438, \u0433\u0434\u0435 \u043B\u043E\u043A\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044E \u043D\u0443\u0436\u043D\u043E \u0437\u0430\u0434\u0430\u0432\u0430\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u0440\u0435\u0435\u0441\u0442\u0440 \u0438\u043B\u0438 \u043F\u0440\u0430\u0432\u043A\u0438 \u0432", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: "steam_emu.ini" }), " /", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: "force_language.txt" }), "."] })) : (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx("span", { style: { fontWeight: 600 }, children: "Note" }), SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "1. This plugin applies to games added to Steam via Add to Steam.", SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "2. You don't need launch options like", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: "HOST_LC_ALL=ru_RU.UTF-8 %command%" }), ",", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: "-rglLanguage ru-RU" }), ", etc., or", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: ".txt" }), " files for locale flags.", SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "3. Works with games that support the selected language.", SP_JSX.jsx("br", {}), SP_JSX.jsx("br", {}), "4. Does not help when language must be set via the registry or by editing", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: "steam_emu.ini" }), " /", " ", SP_JSX.jsx("code", { style: { fontSize: 10 }, children: "force_language.txt" }), "."] })) }) }), toast ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { className: DFL.staticClasses.Text, style: { fontSize: 13, opacity: 0.9 }, children: toast }) })) : null] }));
};
var index = definePlugin(() => {
    return {
        name: "Decky LocalFix",
        titleView: SP_JSX.jsx("div", { className: DFL.staticClasses.Title, children: "Decky LocalFix" }),
        content: SP_JSX.jsx(Content, {}),
        icon: SP_JSX.jsx(FaGlobe, {}),
    };
});

export { index as default };
//# sourceMappingURL=index.js.map
