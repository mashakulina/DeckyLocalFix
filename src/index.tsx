import {
  ButtonItem,
  ConfirmModal,
  DropdownItem,
  PanelSection,
  PanelSectionRow,
  showModal,
  staticClasses,
} from "@decky/ui";
import { call, callable, definePlugin } from "@decky/api";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FaGlobe } from "react-icons/fa";

type LocaleOption = { data: string; label: string };

type LocaleRow = { id: string; label_en: string; label_ru: string };
type Status = { active: boolean; locale_id: string | null };
type ApplyResult = { ok: boolean; error?: string };

const getStatus = callable<[], Status>("get_status");
const listLocales = callable<[], LocaleRow[]>("list_locales");
const clearLocaleCall = callable<[], ApplyResult>("clear_locale");

/** Выбор переживает пересоздание панели QAM / сброс React state. */
const SS_PENDING_LOCALE = "DeckyLocalFix.pending_locale_id";

function readPendingLocaleId(): string | null {
  try {
    return sessionStorage.getItem(SS_PENDING_LOCALE);
  } catch {
    return null;
  }
}

function writePendingLocaleId(id: string | null) {
  try {
    if (id == null) sessionStorage.removeItem(SS_PENDING_LOCALE);
    else sessionStorage.setItem(SS_PENDING_LOCALE, id);
  } catch {
    /* ignore */
  }
}

/** Перезапуск через Steam (Game Mode) — надёжнее, чем systemctl/shutdown из Python-бэкенда. */
function restartViaSteamClient(): boolean {
  try {
    const sc = (globalThis as unknown as { SteamClient?: { System?: { RestartPC?: () => void } } })
      .SteamClient;
    if (typeof sc?.System?.RestartPC === "function") {
      sc.System.RestartPC();
      return true;
    }
  } catch {
    /* ignore */
  }
  return false;
}

const Content = () => {
  const ru = (navigator.language ?? "").toLowerCase().startsWith("ru");
  const [status, setStatus] = useState<Status | null>(null);
  const [locales, setLocales] = useState<LocaleRow[]>([]);
  const [selected, setSelected] = useState<LocaleOption | null>(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const prevActiveRef = useRef<boolean | undefined>(undefined);
  const diskSnapshotRef = useRef<{ locale: string | null; active: boolean } | null>(null);
  const lastPickedLocaleRef = useRef<string | null>(null);
  const prevOptionsLenRef = useRef(0);
  /** Remount Steam Dropdown при первом появлении options (иначе подпись часто пустая). */
  const [dropdownMountId, setDropdownMountId] = useState(0);

  const refresh = useCallback(async () => {
    const [st, list] = await Promise.all([getStatus(), listLocales()]);
    setStatus(st);
    setLocales(list);
  }, []);

  useEffect(() => {
    refresh().catch(() => setToast(ru ? "Не удалось загрузить состояние" : "Failed to load status"));
  }, [refresh, ru]);

  const options: LocaleOption[] = useMemo(
    () =>
      locales.map((l) => ({
        data: l.id,
        label: ru ? l.label_ru : l.label_en,
      })),
    [locales, ru],
  );

  useEffect(() => {
    const n = options.length;
    if (n > 0 && prevOptionsLenRef.current === 0) {
      setDropdownMountId((id) => id + 1);
    }
    prevOptionsLenRef.current = n;
  }, [options.length]);

  const dropdownSelection = selected ?? options[0] ?? null;

  const pickLocale = useCallback((opt: LocaleOption) => {
    const next = options.find((o) => o.data === opt.data) ?? opt;
    lastPickedLocaleRef.current = next.data;
    writePendingLocaleId(next.data);
    setSelected(next);
  }, [options]);

  useEffect(() => {
    if (!options.length || status == null) return;
    const id = status.active ? (status.locale_id ?? null) : null;
    const snap = diskSnapshotRef.current;
    const diskChanged =
      snap == null || snap.locale !== id || snap.active !== status.active;

    if (!diskChanged) {
      const pendingPick = readPendingLocaleId();
      if (
        pendingPick &&
        id != null &&
        pendingPick !== id &&
        options.some((o) => o.data === pendingPick)
      ) {
        const opt = options.find((o) => o.data === pendingPick)!;
        lastPickedLocaleRef.current = pendingPick;
        setSelected(opt);
        return;
      }
      setSelected((sel) => {
        if (!sel) {
          const p = readPendingLocaleId();
          if (p && options.some((o) => o.data === p)) {
            lastPickedLocaleRef.current = p;
            return options.find((o) => o.data === p)!;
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
        setSelected(options.find((o) => o.data === pending)!);
        return;
      }
      lastPickedLocaleRef.current = null;
      writePendingLocaleId(null);
      setSelected(match);
      return;
    }

    const pending = readPendingLocaleId();
    if (pending && options.some((o) => o.data === pending)) {
      const o = options.find((x) => x.data === pending)!;
      lastPickedLocaleRef.current = pending;
      setSelected(o);
      return;
    }

    lastPickedLocaleRef.current = null;
    setSelected((prev) => {
      if (prev && options.some((o) => o.data === prev.data)) {
        return options.find((o) => o.data === prev.data)!;
      }
      return options[0] ?? null;
    });
  }, [options, status?.locale_id, status?.active]);

  useEffect(() => {
    if (!options.length || status == null) return;
    const a = status.active;
    if (prevActiveRef.current === true && a === false) {
      lastPickedLocaleRef.current = null;
      writePendingLocaleId(null);
      setSelected(options[0] ?? null);
    }
    prevActiveRef.current = a;
  }, [status, options]);

  /** Строка статуса: до первого применения фикса не показываем «фикс не активен» — только загрузку и активное состояние. */
  const statusLine = (): string | null => {
    if (!status) return ru ? "Загрузка…" : "Loading…";
    if (!status.active) return null;
    return ru
      ? `Активна локаль: ${status.locale_id ?? "?"}`
      : `Active locale: ${status.locale_id ?? "?"}`;
  };

  const fixActive = status?.active === true;

  const openRebootPrompt = useCallback(() => {
    const modalRes = showModal(
      <ConfirmModal
        bDisableBackgroundDismiss
        strTitle={ru ? "Перезапуск консоли" : "Console restart"}
        strDescription={
          ru ? (
            <>
              Чтобы изменения вступили в силу, нужно перезапустить консоль
              <br />
              <br />
              Перезапустить сейчас?
            </>
          ) : (
            <>
              For changes to take effect, the console needs to be restarted.
              <br />
              <br />
              Restart now?
            </>
          )
        }
        strOKButtonText={ru ? "Перезапустить" : "Restart"}
        strCancelButtonText={ru ? "Позже" : "Later"}
        onOK={() => {
          modalRes.Close();
          if (restartViaSteamClient()) {
            return;
          }
          void (async () => {
            try {
              const rr = await call<[], ApplyResult>("reboot_console");
              if (!rr.ok) {
                setToast(rr.error ?? (ru ? "Не удалось перезапустить" : "Could not reboot"));
              }
            } catch (e) {
              setToast(String(e));
            }
          })();
        }}
        onCancel={() => {
          modalRes.Close();
        }}
      />,
      window,
      { strTitle: "Decky LocalFix" },
    );
  }, [ru]);

  const diskLocaleId = fixActive ? (status?.locale_id ?? null) : null;
  /** pending из sessionStorage — источник намерения при смене языка (React state иногда отстаёт от Dropdown). */
  const chosenLocaleId =
    readPendingLocaleId() ?? selected?.data ?? dropdownSelection?.data ?? null;
  /** Сброс только когда выбранная локаль совпадает с записанной на диске. */
  const primaryIsReset =
    fixActive &&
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
      } catch (e) {
        setToast(String(e));
      } finally {
        setBusy(false);
      }
      return;
    }

    const localeId =
      readPendingLocaleId() ??
      lastPickedLocaleRef.current ??
      selected?.data ??
      options[0]?.data ??
      null;
    if (!localeId) return;

    setBusy(true);
    setToast(null);
    try {
      const r = await call<[{ locale_id: string }], ApplyResult>("apply_locale", { locale_id: localeId });
      if (!r.ok) {
        setToast(r.error ?? (ru ? "Ошибка" : "Error"));
        return;
      }
      lastPickedLocaleRef.current = null;
      writePendingLocaleId(null);
      await refresh();
      openRebootPrompt();
    } catch (e) {
      setToast(String(e));
    } finally {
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

  return (
    <PanelSection title={ru ? "Локаль для игр" : "Locale for games"}>
      {line != null ? (
        <PanelSectionRow>
          <div className={staticClasses.Text}>{line}</div>
        </PanelSectionRow>
      ) : null}
      <PanelSectionRow>
        {options.length > 0 && dropdownSelection ? (
          <DropdownItem
            key={`deckylocalfix-lang-${dropdownMountId}`}
            label={ru ? "Язык (UTF-8)" : "Language (UTF-8)"}
            disabled={busy}
            rgOptions={options}
            selectedOption={dropdownSelection}
            strDefaultLabel={String(dropdownSelection.label)}
            renderButtonValue={() => <span>{String(dropdownSelection.label)}</span>}
            onChange={(opt: LocaleOption) => {
              const next = options.find((o) => o.data === opt?.data) ?? opt;
              pickLocale(next);
            }}
          />
        ) : (
          <div className={staticClasses.Text}>{ru ? "Загрузка списка…" : "Loading list…"}</div>
        )}
      </PanelSectionRow>
      <PanelSectionRow>
        <ButtonItem layout="below" label={primaryLabel} disabled={primaryDisabled} onClick={onPrimary}>
          {primaryLabel}
        </ButtonItem>
      </PanelSectionRow>
      <PanelSectionRow>
        <div className={staticClasses.Text} style={{ fontSize: 11, opacity: 0.82, lineHeight: 1.45 }}>
          {ru ? (
            <>
              <span style={{ fontWeight: 600 }}>Примечание</span>
              <br />
              <br />
              1. Данный плагин работает с играми, которые были добавлены в Steam через Add to Steam.
              <br />
              <br />
              2. Избавляет от необходимости прописывать команды запуска вроде{" "}
              <code style={{ fontSize: 10 }}>HOST_LC_ALL=ru_RU.UTF-8 %command%</code>,{" "}
              <code style={{ fontSize: 10 }}>-rglLanguage ru-RU</code> и т. п., а также от создания{" "}
              <code style={{ fontSize: 10 }}>.txt</code>
              -файлов с параметрами локализации.
              <br />
              <br />
              3. Работает с играми, которые поддерживают выбранный язык.
              <br />
              <br />
              4. Не работает с играми, где локализацию нужно задавать через реестр или правки в{" "}
              <code style={{ fontSize: 10 }}>steam_emu.ini</code> /{" "}
              <code style={{ fontSize: 10 }}>force_language.txt</code>.
            </>
          ) : (
            <>
              <span style={{ fontWeight: 600 }}>Note</span>
              <br />
              <br />
              1. This plugin applies to games added to Steam via Add to Steam.
              <br />
              <br />
              2. You don&apos;t need launch options like{" "}
              <code style={{ fontSize: 10 }}>HOST_LC_ALL=ru_RU.UTF-8 %command%</code>,{" "}
              <code style={{ fontSize: 10 }}>-rglLanguage ru-RU</code>, etc., or{" "}
              <code style={{ fontSize: 10 }}>.txt</code> files for locale flags.
              <br />
              <br />
              3. Works with games that support the selected language.
              <br />
              <br />
              4. Does not help when language must be set via the registry or by editing{" "}
              <code style={{ fontSize: 10 }}>steam_emu.ini</code> /{" "}
              <code style={{ fontSize: 10 }}>force_language.txt</code>.
            </>
          )}
        </div>
      </PanelSectionRow>
      {toast ? (
        <PanelSectionRow>
          <div className={staticClasses.Text} style={{ fontSize: 13, opacity: 0.9 }}>
            {toast}
          </div>
        </PanelSectionRow>
      ) : null}
    </PanelSection>
  );
};

export default definePlugin(() => {
  return {
    name: "Decky LocalFix",
    titleView: <div className={staticClasses.Title}>Decky LocalFix</div>,
    content: <Content />,
    icon: <FaGlobe />,
  };
});
