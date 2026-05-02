# Decky LocalFix

## Русский
Плагин для [Decky Loader](https://github.com/SteamDeckHomebrew/decky-loader) на Steam Deck: задаёт системную локаль для **Game Mode** через drop-in в `/etc/environment.d`, чтобы игры, которые уже поддерживают ваш язык, могли стартовать с нужными `LANG` / `LC_*` без ручных параметров запуска.

---

> [!CAUTION]
> **Этот плагин не «добавляет» язык в игру.** Если у игры **нет** официальной поддержки выбранного языка, локализация не появится.
>
> Плагин подходит **только** для игр, у которых ваш язык **есть**, но в **Game Mode** они всегда запускаются на английском, а в настройках игры либо **нет** смены языка, либо она **не срабатывает**.

### Зачем он нужен

Плагин избавляет от необходимости:

- прописывать в параметрах запуска Steam команды вроде `HOST_LC_ALL=ru_RU.UTF-8 %command%`, `-rglLanguage ru-RU` и т. п.;
- создавать отдельные `.txt` с параметрами локализации только ради запуска на родном языке в **Game Mode**.

Работает **только** с играми, которые **реально поддерживают** выбранный язык и были добавлены в Steam через `add to steam`.

После применения или сброса настроек плагина обычно требуется **перезагрузка** консоли (как подсказывает сам плагин).

### Поддерживаемые языки

- Русский  
- Немецкий  
- Французский  
- Испанский  
- Испанский (Мексика)  
- Итальянский  
- Португальский  
- Португальский (Бразилия)  
- Китайский  
- Японский  

### Установка

1. Перейти на рабочий стол.
2. Открыть `Konsole` на рабочем столе.
3. Скопировать команду ниже.
4. Вставить её в `Konsole` через кнопку `Вставить`.

```bash
bash <(curl -s https://raw.githubusercontent.com/mashakulina/DeckyLocalFix/main/InstallPlugin.sh)
```

### Удаление

1. Перейти на рабочий стол.
2. Открыть `Konsole` на рабочем столе.
3. Скопировать команду ниже.
4. Вставить её в `Konsole` через кнопку `Вставить`.

```bash
bash <(curl -s https://raw.githubusercontent.com/mashakulina/DeckyLocalFix/main/UninstallPlugin.sh)
```

---

## English
A plugin for [Decky Loader](https://github.com/SteamDeckHomebrew/decky-loader) on Steam Deck: it sets the system locale for **Game Mode** via a drop-in under `/etc/environment.d`, so games that already support your language can start with the right `LANG` / `LC_*` values without manual launch options.

---

> [!CAUTION]
> **This plugin does not add a language to a game.** If the game **does not** officially support the language you pick, nothing will be “localized” by magic.
>
> Use it **only** for games that **do** ship your language, but in **Game Mode** they always start in English, and the in-game language setting is **missing** or **does nothing**.

### What it does

It helps you avoid:

- stuffing Steam launch options like `HOST_LC_ALL=ru_RU.UTF-8 %command%`, `-rglLanguage ru-RU`, and similar;
- maintaining extra `.txt` files with locale-related launch tweaks just to play in your language in **Game Mode**.

It only helps when the game **actually supports** the selected language and was added to Steam via **Add to Steam**.

After applying or clearing the plugin’s locale fix, a **system reboot** is typically required (the plugin will remind you).

### Supported languages

- Russian  
- German  
- French  
- Spanish (Spain)  
- Spanish (Mexico)  
- Italian  
- Portuguese (Portugal)  
- Portuguese (Brazil)  
- Chinese (Simplified)  
- Japanese  

### Install

1. Go to the desktop.
2. Open `Konsole` from the desktop.
3. Copy the command below.
4. Paste it into `Konsole` using the `Paste` button.

```bash
bash <(curl -s https://raw.githubusercontent.com/mashakulina/DeckyLocalFix/main/InstallPlugin.sh)
```

### Uninstall

1. Go to the desktop.
2. Open `Konsole` from the desktop.
3. Copy the command below.
4. Paste it into `Konsole` using the `Paste` button.

```bash
bash <(curl -s https://raw.githubusercontent.com/mashakulina/DeckyLocalFix/main/UninstallPlugin.sh)
```

# Screenshots/Скриншоты
## Ru
![screenshot](https://i.ibb.co/mCf7TZBS/20260502-174821.png)
![screenshot](https://i.ibb.co/KzLgWvMf/20260502-174841.png)
![screenshot](https://i.ibb.co/TqT7hgWS/20260502-174854.png)

## En
![screenshot](https://i.ibb.co/5h6XYkVf/20260502-175929.png)
![screenshot](https://i.ibb.co/Kj0b0yVS/20260502-175955.png)
![screenshot](https://i.ibb.co/vSgsgYf/20260502-180012.png)
