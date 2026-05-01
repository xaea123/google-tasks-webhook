# Google Tasks Webhook for Claude

A free, self-hosted Google Apps Script webhook that lets **Claude AI** create tasks directly in Google Tasks — no paid third-party services required.

> Stop paying for Zapier, Any.do, or similar automation tools just to add tasks from Claude. This script gives you the same result in 5 minutes, completely free.

---

## Why This Exists

When using Claude to plan meals, projects, or shopping lists, you naturally want the result saved somewhere actionable. The obvious choice is Google Tasks — but connecting Claude to Google Tasks typically requires:

- **Zapier** — free tier has ~750 tasks/month limit, then $20+/mo
- **Make (Integromat)** — similar limits
- **Any.do, Todoist integrations** — paid plans

This webhook eliminates the middleman. Claude calls a URL you control, hosted for free in your own Google account. No limits. No monthly fees. No third-party data access.

---

## Real Use Case

**Weekly grocery list via Claude:**

You send Claude your meal plan and ask it to build a shopping list. Instead of copying it manually into Google Tasks, Claude calls this webhook and every item appears as a separate checkable task — ready to use in the store.

```
User: "Here's my meal plan for the week. Add all ingredients 
       as individual tasks to my Google Tasks shopping list."

Claude: [calls webhook with 58 items]
        ✅ Created 58 tasks in "🛒 Weekly Groceries"
```

Other examples:
- **Project breakdown** — "Split this feature into subtasks and add to my Tasks"
- **Reading list** — "Add these 10 books as tasks to my Reading List"
- **Daily routine** — "Create morning routine tasks from this schedule"
- **Travel prep** — "Make a packing checklist for my trip to Japan"

---

## How It Works

```
Claude  ──GET──▶  Google Apps Script  ──API──▶  Google Tasks
         ?list=...&items=[...]                   ✅ Tasks created
```

1. Claude constructs a GET request with your list name and items
2. Apps Script receives it and calls Google Tasks API internally
3. Tasks appear in your Google Tasks app instantly

---

## Setup (5 minutes)

### Step 1 — Open Apps Script
Go to [script.google.com](https://script.google.com) and click **Create Apps Script**

### Step 2 — Paste the code
Delete everything in `Code.gs` and paste the contents of [`Code.gs`](./Code.gs) from this repo

### Step 3 — Enable Google Tasks API
In the left sidebar, click **+** next to **Services** → find **Google Tasks API** → click **Add**

### Step 4 — Deploy as Web App
- Click **Deploy** → **New deployment**
- Type: **Web app**
- Execute as: **Me**
- Who has access: **Anyone**
- Click **Deploy** → authorize when prompted
- **Copy the URL** — this is your webhook

### Step 5 — Tell Claude the URL
Just say:
> "Save this webhook URL for adding Google Tasks: `https://script.google.com/macros/s/YOUR_ID/exec`"

Claude will remember it and use it automatically.

---

## API Reference

### Endpoint
```
GET https://script.google.com/macros/s/{SCRIPT_ID}/exec
```

### Parameters

| Parameter | Type | Description | Default |
|---|---|---|---|
| `list` | string | Task list name (created if not exists) | `Список покупок` |
| `items` | JSON array (URL-encoded) | Array of task title strings | `[]` |

### Response
```json
{ "success": true, "created": 12 }
```

### curl example
```bash
curl -L "https://script.google.com/macros/s/YOUR_ID/exec\
?list=Shopping\
&items=%5B%22Milk%22%2C%22Bread%22%2C%22Eggs%22%5D"
```

### Python example
```python
import urllib.parse, json, requests

WEBHOOK = "https://script.google.com/macros/s/YOUR_ID/exec"

items = ["Milk 1L", "Sourdough bread", "Eggs x12"]
list_name = "Shopping"

url = WEBHOOK + "?" + urllib.parse.urlencode({
    "list": list_name,
    "items": json.dumps(items, ensure_ascii=False)
})

response = requests.get(url)
print(response.json())  # {"success": true, "created": 3}
```

---

## Limitations

- Max recommended batch: ~100 items per request
- Script execution timeout: 6 minutes (Google limit — never an issue in practice)
- No authentication — anyone with the URL can add tasks. Keep it private.

---

---

## На русском / Russian version

### Что это

Бесплатный webhook на Google Apps Script, который позволяет **Claude AI** создавать задачи прямо в Google Tasks — без платных сервисов автоматизации.

### Зачем

При работе с Claude для составления списков покупок, планов проектов или задач на неделю — хочется сразу сохранить результат в Google Tasks. Стандартные решения требуют Zapier (лимит 750 задач/мес на бесплатном тарифе, потом от $20/мес) или аналогов. Этот скрипт работает бесплатно и без ограничений — он живёт прямо в твоём Google-аккаунте.

### Реальный кейс

Ты просишь Claude составить список продуктов на неделю. Вместо того чтобы копировать вручную, Claude отправляет запрос на этот webhook — и все позиции появляются в Google Tasks как отдельные задачи, которые можно отмечать в магазине.

```
Пользователь: "Составь список продуктов на неделю и добавь 
               каждую позицию отдельной задачей в Google Tasks"

Claude: [вызывает webhook с 58 позициями]
        ✅ Создано 58 задач в "🛒 Список продуктов на неделю"
```

### Быстрая установка

1. Открой [script.google.com](https://script.google.com) → **Создать проект**
2. Вставь код из [`Code.gs`](./Code.gs)
3. Services → **+** → **Google Tasks API** → Add
4. Deploy → New deployment → Web app → Execute as: Me → Anyone → Deploy
5. Скопируй URL и скажи Claude: _"Запомни этот webhook для Google Tasks: [URL]"_

