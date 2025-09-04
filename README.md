
# Acolhe.AI (hotfix)
Pronto para rodar: Vite + React + TS + Tailwind + Express + OpenAI (streaming)

## Rodar
```bash
cp .env.example .env
# edite OPENAI_API_KEY=sk-... e salve
npm install
npm run dev
```

## Testes rápidos
- Abra http://localhost:5173
- Chat em /conversar
- Saúde do backend: http://localhost:8787/api/health (deve mostrar `{ ok: true, hasKey: true }`)

## Se o chat ficar só com “...”
1. Confirme o backend: http://localhost:8787/api/health  → `hasKey: true`
2. Troque a chave no `.env` (use uma chave válida) e reinicie `npm run dev`.
3. Veja o console do servidor (no terminal). Se aparecer erro da OpenAI, é chave/billing.
4. O front agora mostra o erro em vermelho quando algo falhar.

> Emergências: 192 (SAMU). Apoio emocional 24h: 188 (CVV).
