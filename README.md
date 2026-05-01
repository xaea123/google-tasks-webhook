# Google Tasks Webhook

Google Apps Script, который принимает GET-запросы и создаёт задачи в Google Tasks. Позволяет добавлять списки задач программно — без лимитов и сторонних сервисов вроде Zapier.

## Как развернуть

### 1. Создать проект в Apps Script
- Открой [script.google.com](https://script.google.com)
- Нажми **Create Apps Script**
- Скопируй содержимое `Code.gs` и вставь в редактор

### 2. Подключить Google Tasks API
- В левом меню нажми **+** рядом с **Services**
- Найди **Google Tasks API** → **Add**

### 3. Задеплоить как Web App
- Нажми **Deploy** → **New deployment**
- Тип: **Web app**
- Execute as: **Me**
- Who has access: **Anyone**
- Нажми **Deploy** и разреши доступ
- Скопируй полученный URL

## Использование

### Формат запроса (GET)
```
GET https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec?list=СПИСОК&items=["задача1","задача2"]
```

### Параметры
| Параметр | Описание | По умолчанию |
|---|---|---|
| `list` | Название списка задач | `Список покупок` |
| `items` | JSON-массив задач (URL-encoded) | `[]` |

### Пример через curl
```bash
curl -L "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec?list=%D0%A1%D0%BF%D0%B8%D1%81%D0%BE%D0%BA&items=%5B%22%D0%9F%D0%BE%D0%BA%D1%83%D0%BF%D0%BA%D0%B0+1%22%2C%22%D0%9F%D0%BE%D0%BA%D1%83%D0%BF%D0%BA%D0%B0+2%22%5D"
```

### Пример через Python
```python
import urllib.parse, subprocess, json

WEBHOOK = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"

items = ["Молоко", "Хлеб", "Яйца"]
list_name = "Список покупок"

url = f"{WEBHOOK}?list={urllib.parse.quote(list_name)}&items={urllib.parse.quote(json.dumps(items, ensure_ascii=False))}"
# Отправь GET-запрос на url
```

### Пример ответа
```json
{"success": true, "created": 3}
```

## Логика работы
1. Скрипт принимает GET-запрос с параметрами `list` и `items`
2. Ищет список задач с указанным именем в Google Tasks
3. Если список не найден — создаёт его
4. Добавляет каждый элемент массива как отдельную задачу

## Ограничения
- Google Apps Script бесплатный, лимит: 6 минут выполнения / вызов
- До 100 задач в одном запросе рекомендуется
- Токен авторизации хранится в Google аккаунте (не нужен API ключ)

