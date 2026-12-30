# Metalogrom Events API

## Development

```bash
pnpm install
pnpm dev
pnpm typecheck
```

Generate `ADMIN_KEY` with 

```bash
openssl rand -hex 32
```

Put local values for `AI_GATEWAY_API_KEY` and `ADMIN_KEY`

## Git init

```bash
git status
git add .
git commit -m "hello world"

git remote add origin https://github.com/maksymiliankarol/events-api.git
git branch -M main
git push -u origin main
```

## Git daily

```bash
git status
git add .
git commit -m "message"
```

## Deployment

```bash
pnpm typecheck
pnpm vp check --fix
pnpm check
pnpm cf deploy --secrets-file .env.production
```
