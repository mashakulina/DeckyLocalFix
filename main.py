import os
import pathlib
import shutil
import subprocess
import traceback
from typing import Any, Optional

import decky

ENV_DROPIN = pathlib.Path("/etc/environment.d/99-locale-fix.conf")
ENV_DROPIN_BAK = pathlib.Path("/etc/environment.d/99-locale-fix.conf.bak")
MARKER = "# LocaleFix"

# (locale_id, gnu_short, label_en, label_ru)
_LOCALE_ROWS = (
    ("ru_RU", "ru", "Russian", "Русский"),
    ("de_DE", "de", "German", "Немецкий"),
    ("fr_FR", "fr", "French", "Французский"),
    ("es_ES", "es", "Spanish (Spain)", "Испанский (Испания)"),
    ("es_MX", "es", "Spanish (Mexico)", "Испанский (Мексика)"),
    ("it_IT", "it", "Italian", "Итальянский"),
    ("pt_PT", "pt", "Portuguese (Portugal)", "Португальский (Португалия)"),
    ("pt_BR", "pt", "Portuguese (Brazil)", "Португальский (Бразилия)"),
    ("zh_CN", "zh", "Chinese (Simplified)", "Китайский (упрощ.)"),
    ("ja_JP", "ja", "Japanese", "Японский"),
)

LOCALE_BY_ID = {r[0]: (r[1], r[2], r[3]) for r in _LOCALE_ROWS}


def _dropin_body(full: str, short: str) -> str:
    lines = [
        MARKER,
        f"LANG={full}.UTF-8",
        f"LANGUAGE={full}:{short}:en_GB:en",
        f"LC_CTYPE={full}.UTF-8",
        f"LC_NUMERIC={full}.UTF-8",
        f"LC_TIME={full}.UTF-8",
        f"LC_COLLATE={full}.UTF-8",
        f"LC_MONETARY={full}.UTF-8",
        f"LC_MESSAGES={full}.UTF-8",
        f"LC_PAPER={full}.UTF-8",
        f"LC_NAME={full}.UTF-8",
        f"LC_ADDRESS={full}.UTF-8",
        f"LC_TELEPHONE={full}.UTF-8",
        f"LC_MEASUREMENT={full}.UTF-8",
        f"LC_IDENTIFICATION={full}.UTF-8",
    ]
    return "\n".join(lines) + "\n"


def _locale_dropin_present() -> bool:
    if not ENV_DROPIN.is_file():
        return False
    try:
        return MARKER in ENV_DROPIN.read_text(encoding="utf-8")
    except OSError:
        return False


def _parse_locale_id_from_dropin() -> Optional[str]:
    if not _locale_dropin_present():
        return None
    try:
        for line in ENV_DROPIN.read_text(encoding="utf-8").splitlines():
            if line.startswith("LANG="):
                v = line.split("=", 1)[1].strip()
                # Steam/старые дропины могут писать .utf-8; без этого id не матчится с LOCALE_BY_ID.
                if v.lower().endswith(".utf-8"):
                    return v[: -len(".utf-8")]
                return v
    except OSError:
        return None
    return None


class Plugin:
    async def _migration(self):
        pass

    async def _main(self):
        decky.logger.info("DeckyLocalFix backend ready")

    async def _unload(self):
        pass

    async def _uninstall(self):
        pass

    async def list_locales(self):
        return [
            {"id": lid, "label_en": en, "label_ru": ru}
            for lid, _, en, ru in _LOCALE_ROWS
        ]

    async def get_status(self):
        active = _locale_dropin_present()
        locale_id = _parse_locale_id_from_dropin() if active else None
        return {"active": active, "locale_id": locale_id}

    async def apply_locale(self, *args: Any, **kwargs: Any):
        # Decky Loader api_version>=1 вызывает method(*data["args"]); объект с фронта приходит позиционно.
        locale_id: Any = None
        if args and isinstance(args[0], dict):
            locale_id = args[0].get("locale_id")
        if locale_id is None:
            locale_id = kwargs.get("locale_id")
        if not isinstance(locale_id, str) or locale_id not in LOCALE_BY_ID:
            return {"ok": False, "error": f"Unknown or missing locale: {locale_id!r}"}
        short, _, _ = LOCALE_BY_ID[locale_id]
        try:
            ENV_DROPIN.parent.mkdir(parents=True, exist_ok=True)
            if ENV_DROPIN.is_file():
                ENV_DROPIN.replace(ENV_DROPIN_BAK)
            ENV_DROPIN.write_text(
                _dropin_body(locale_id, short), encoding="utf-8"
            )
            ENV_DROPIN.chmod(0o644)
        except Exception:
            return {
                "ok": False,
                "error": traceback.format_exc()[-400:],
            }
        if not _locale_dropin_present():
            return {"ok": False, "error": "Wrote file but marker check failed."}
        return {"ok": True}

    async def clear_locale(self):
        try:
            if ENV_DROPIN.is_file():
                ENV_DROPIN.unlink()
        except Exception:
            return {
                "ok": False,
                "error": traceback.format_exc()[-400:],
            }
        return {"ok": True}

    async def reboot_console(self):
        """
        Запасной путь, если на фронте недоступен SteamClient.System.RestartPC().
        Из сервиса плагина прямой systemctl/shutdown часто не доходит до logind — пробуем dbus и runuser.
        """
        deck_user = getattr(decky, "DECKY_USER", None) or "deck"
        env = {
            **os.environ,
            "PATH": os.environ.get(
                "PATH", "/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"
            ),
        }

        def _log_try(label: str, rc: Optional[int], err: str) -> None:
            decky.logger.info("reboot_console %s rc=%s %s", label, rc, (err or "")[:240])

        sync_cmds: list[tuple[str, list[str]]] = []

        runuser = shutil.which("runuser")
        if runuser:
            sync_cmds.append(
                (
                    "runuser+systemctl",
                    [runuser, "-u", deck_user, "-c", "systemctl reboot"],
                )
            )
        sync_cmds.extend(
            [
                (
                    "dbus-send",
                    [
                        "/usr/bin/dbus-send",
                        "--system",
                        "--type=method_call",
                        "--print-reply",
                        "--dest=org.freedesktop.login1",
                        "/org/freedesktop/login1",
                        "org.freedesktop.login1.Manager.Reboot",
                        "boolean:false",
                    ],
                ),
                (
                    "busctl",
                    [
                        "/usr/bin/busctl",
                        "call",
                        "org.freedesktop.login1",
                        "/org/freedesktop/login1",
                        "org.freedesktop.login1.Manager",
                        "Reboot",
                        "b",
                        "false",
                    ],
                ),
                (
                    "systemctl",
                    ["/usr/bin/systemctl", "reboot", "--no-block"],
                ),
            ]
        )

        for label, argv in sync_cmds:
            if not os.path.isfile(argv[0]):
                continue
            try:
                r = subprocess.run(
                    argv,
                    env=env,
                    capture_output=True,
                    text=True,
                    timeout=20,
                )
                err = (r.stderr or r.stdout or "").strip()
                _log_try(label, r.returncode, err)
                if r.returncode == 0:
                    return {"ok": True}
            except Exception as e:
                decky.logger.warning("reboot_console %s: %s", label, e)

        for argv in (
            ["/usr/sbin/shutdown", "-r", "now"],
            ["/sbin/shutdown", "-r", "now"],
        ):
            try:
                subprocess.Popen(
                    argv,
                    stdin=subprocess.DEVNULL,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    start_new_session=True,
                    env=env,
                )
                return {"ok": True}
            except FileNotFoundError:
                continue
            except Exception:
                return {
                    "ok": False,
                    "error": traceback.format_exc()[-400:],
                }

        try:
            subprocess.Popen(
                ["/usr/bin/systemctl", "reboot", "--force"],
                stdin=subprocess.DEVNULL,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                start_new_session=True,
                env=env,
            )
            return {"ok": True}
        except Exception:
            pass

        return {
            "ok": False,
            "error": "Reboot failed (see DeckyLocalFix plugin.log). Use Steam power menu to restart.",
        }


plugin = Plugin()
