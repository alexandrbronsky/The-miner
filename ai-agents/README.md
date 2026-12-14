# OpenClaw + Mem0 + LangGraph

Отдельная экспериментальная ветка. Основная игра не изменена.

## Запуск с iPhone через GitHub Codespaces

1. Открой ветку ai-agents-setup в Safari.
2. Code → Codespaces → Create codespace on ai-agents-setup.
3. Dev Container установит Node и Python, затем вызовет ai-agents/install.sh.
4. После успешного завершения проверь версию и настрой OpenClaw:
   ```bash
   ~/.local/share/ai-agent-stack/openclaw/node_modules/.bin/openclaw --version
   ~/.local/share/ai-agent-stack/openclaw/node_modules/.bin/openclaw onboard
   ```
   Используй вход в поддерживаемого провайдера или секрет среды, не коммить ключи.

При ручном запуске на Linux с Python 3.12 и актуальным Node 26:
```bash
bash ai-agents/install.sh
```

OpenClaw — управляющий агент; Mem0 — библиотека памяти; LangGraph — библиотека рабочих процессов. Установка библиотек не означает их автоматическую интеграцию. Для полноценной общей памяти нужен отдельный код интеграции и постоянное хранилище. Старые чаты ChatGPT автоматически не импортируются. Не помещай экспорт чатов, конфиденциальные данные, токены или файлы памяти в этот публичный репозиторий.

Codespaces подходит для проверки и ручного запуска, останавливается по тайм-ауту и может расходовать квоту или платные ресурсы. Для 24/7 нужен постоянный хост. Не открывай Gateway публично без аутентификации. Скрипт установки не запускает агент и не вызывает платные модели.

Документация:
- https://docs.openclaw.ai/start/getting-started
- https://github.com/mem0ai/mem0
- https://github.com/langchain-ai/langgraph
