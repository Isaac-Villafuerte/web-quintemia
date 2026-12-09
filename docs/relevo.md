# Relevo — client-quintemia

## Estado (2026-12-09, noche 8, ola de seguridad)

- **Rama de trabajo:** `chore/seguridad-2026-12-09`, creada desde `main` porque el repo no tiene `dev`. Sin deploy.
- **Qué es el repo:** servidor Express (`app.js`) que sirve el sitio estático de `src/public/` (`/` y
  `/contrataciones`). `frontend/` es un esqueleto Vite + React sin uso (no se sirve ni importa react-router).
  `src/connection.js` (mysql2) no se carga: el `require` está comentado.
- **pnpm:** `packageManager` fija pnpm 9.7.0 (corepack), sin `minimumReleaseAge`. El lockfile se resolvió con el
  pnpm 12 de la máquina y `--config.minimum-release-age=4320`; pnpm 9.7 lo instala con `--frozen-lockfile`.
  pnpm 9 sí corre scripts de instalación (corrió el `postinstall` de esbuild en `frontend/`).
- **Pruebas:** el repo no tiene suite. Verificación hecha: arranque del servidor (`/` y `/contrataciones` 200,
  `/logs` 404, cabeceras presentes), `pnpm lint` y `pnpm build` del front en verde.

## Hecho esta noche

- Audit `--prod` antes: raíz 1 crítica / 6 altas / 4 moderadas (proxy-addr, body-parser, path-to-regexp, mysql2,
  qs…); front 0 / 7 / 7 (react-router, @remix-run/router, sass→immutable, source-map-js, picomatch). Después: 0 / 0 / 0
  en los dos.
- Versiones exactas (sin `^`): express 4.22.3, mysql2 3.25.0 (corregido después desde 3.26.1, ver abajo), react-router-dom 7.18.7 (el front no lo usa),
  sass 1.108.2, vite 5.4.21, eslint 9.39.5 y el resto de dev dentro de su major.
- `pnpm-lock.yaml` ya se versiona (el `.gitignore` lo excluía por `*.yaml`).
- `app.js`: retirada la ruta pública `/logs` (publicaba los logs con stacks) y agregadas cabeceras
  (HSTS sin `includeSubDomains`, `frame-ancestors 'self'`, nosniff, Referrer-Policy, Permissions-Policy,
  sin `x-powered-by`).
- `[SEGURIDAD]` de `docs/pendientes-desde-playbook.md` marcados (la mayoría no aplica: sin TS, pino ni deploy-lib).

## Queda para Isaac

- **Dev sin salida en la major:** `vite` 5 (GHSA-587h-7wmj-h5pm, alta, servidor de desarrollo) solo se arregla en
  vite ≥ 6.4.4; `nodemon` → minimatch 10 (2 moderadas). Decidir si se sube de major o se borra `frontend/`.
- **CSP completa:** falta probarla en el navegador (iframes de YouTube, normalize.css de un CDN).
- **HSTS con `includeSubDomains`:** solo si todos los subdominios de quintemia.com tienen HTTPS.
- **pnpm 9.7.0 → pnpm 11** con `pnpm-workspace.yaml` (`minimumReleaseAge`, `saveExact`): cambio de herramienta, no
  se hizo de noche.
- **Zona horaria:** el repo no fija `SET SESSION time_zone` (la conexión MySQL ni se usa hoy).
- Merge de `chore/seguridad-2026-12-09` a `main` y deploy: no hay scripts de deploy en el repo.

## Corrección posterior (misma noche): mysql2 3.26.1 → 3.25.0

- Motivo: desde mysql2 3.26.0 un usuario `caching_sha2_password` por TCP sin TLS deja de autenticarse cuando MySQL
  vacía su caché (reinicio de los miércoles 03:00 en el VPS). El brief fija 3.25.0.
- Lockfile con pnpm 12 (`--lockfile-only --config.minimum-release-age=4320`, en copia sin `packageManager`); pnpm 9.7
  lo instala con `--frozen-lockfile`. Audit `--prod` 0/0/0. express 4.22.3, proxy-addr 2.0.8, path-to-regexp 0.1.13,
  body-parser 1.20.9 ya estaban.
- Pruebas de DB: el repo no tiene suite ni usa la conexión (`src/connection.js` no se carga); verificado que
  `mysql2/promise` carga.
