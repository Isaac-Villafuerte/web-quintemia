# Pendientes desde el playbook

> Dirección **playbook → este proyecto**. Cada punto es un cambio **ya decidido** en el playbook
> (versión y fecha indicadas) que este proyecto debe aplicar. El hook del plugin avisa al arrancar
> una sesión mientras haya puntos sin marcar. Al aplicar uno, marcarlo `[x]` en el mismo commit.
> Los marcados `[SEGURIDAD]` van antes que cualquier otra cosa.
>
> Formato de cada punto: `- [ ] [SEGURIDAD] <qué> — <dónde en el playbook> — <cómo verificar>`.
> Se agregan bloques por versión, del más reciente arriba. No se borran los aplicados: son
> el registro de qué versión del playbook sigue este proyecto.


## Desde xido-playbook v1.32.1 (2026-12-23)

- [ ] [SEGURIDAD] CRÍTICO en desarrollo: vite permite ejecutar código en la Mac desde la red local si el dev server se abre con host: true o --host (GHSA-p4f5-76q4-ffq7) — sube vite a la versión con parche de tu línea: 8.3.7+, 8.2.5+, 8.1.7+, 7.3.8+ o 6.4.6+ (4.x y 5.x: a 6.4.6+); hasta entonces, corre el dev server solo con --host 127.0.0.1 — verifica: pnpm why vite sin versiones anteriores, tipos, pruebas y build

## Desde xido-playbook v1.26.1 (2026-12-20)

- [ ] Lo legal nunca bloquea producción (decisión de Isaac) — Proyectos: si tienes un aviso con marcadores (`<mark>`, «pendiente») o un pendiente que lo marque como bloqueo de producción, llénalo con la plantilla y quítale el bloqueo.

## Desde xido-playbook v1.25.3 (2026-12-20)

- [ ] `deploy-staging.sh --dry-run` ya ve la guarda de versión mínima de cliente — Proyectos: aplica a mano el cambio de `scripts/deploy-lib.sh` y `scripts/deploy-staging.sh` (`git -C <playbook> diff v1.25.2 v1.25.3 -- skills/sk-deployment/assets/scripts/deploy-lib.sh skills/sk-deployment/assets/scripts/deploy-staging.sh`); NO recopies deploy-lib mientras su huella siga pendiente.

## Desde xido-playbook v1.25.1 (2026-12-19)

- [ ] `sk-security` (primer admin por default) — Proyectos: si en staging o producción el admin de Isaac es `xidotec@gmail.com`, en el próximo deploy invita a `soporte@xidotec.com` como admin con la invitación de un solo uso del proyecto (el enlace va a ese buzón) y anótalo en `CLAUDE.md`.

## Desde xido-playbook v1.25.0 (2026-12-19)

- [ ] `ensayo-migracion.sh` lee al final (gana) `.env.ensayo` del TAG, en la raíz del proyecto o del API — Proyectos: aplica el cambio de `ensayo-migracion.sh` (`git -C <playbook> diff v1.24.4 v1.25.0 -- skills/sk-deployment/assets/scripts/ensayo-migracion.sh`), o recopia si tu deploy-lib es el de la huella vigente; si tu arranque exige un valor de producción, créalo en `.env.ensayo`.
- [ ] `deploy-prod.sh` (`solo_docs` de `deploy-lib.sh`) — Proyectos: aplica a mano el cambio de `solo_docs` en `scripts/deploy-lib.sh` (`git -C <playbook> diff v1.24.4 v1.25.0 -- skills/sk-deployment/assets/scripts/deploy-lib.sh`); NO recopies deploy-lib mientras su huella siga pendiente.
- [ ] Plantilla `.claude/settings.json` (`sk-guardrails`) — Proyectos: fusiona `"worktree": {"bgIsolation": "none"}` en `.claude/settings.json` y commitea.

## Desde xido-playbook v1.24.0 (2026-12-17)

- [ ] Correo de soporte de Xidotec — Proyectos: `SUPPORT_EMAIL=soporte@xidotec.com` en `.env.example` y en los `.env` de staging y producción (con Xido UI, `CORREO_SOPORTE_XIDOTEC`); para apps nuevas, `DEV_ADMIN_EMAIL=soporte@xidotec.com`; verifica con `grep -rn "xidotec@gmail.com\|soporte@xido.app" .env* apps` sin restos de soporte.

## Desde xido-playbook v1.23.4 (2026-12-17)

- [ ] `deploy-staging.sh` fija el commit UNA vez (tras comprobar que la rama local = origin) y etiqueta, construye y verifica ese mismo — Proyectos: recopia `deploy-staging.sh` de `sk-deployment/assets/scripts/` y verifica con `--build-only`.
- [ ] CORRECCIÓN al punto de deploy-staging.sh: NO lo recopies si tu deploy-lib.sh no define BUILD_ONLY (falla «BUILD_ONLY: unbound variable»); aplica a mano sobre tu deploy-staging.sh: SHA=$(git rev-parse HEAD) tras el die de «no es igual a origin», y usa "$SHA" en pkg_version_at, git tag --points-at, git tag -a '$TAG' '$SHA' y deploy_tag — sk-deployment — verifica: bash -n y --build-only; deploy-lib.sh completo se recopia cuando el playbook avise que su huella está aprobada

## Desde xido-playbook v1.23.3 (2026-12-17)

- [ ] sk-ux — Proyectos: si usas Xido UI, `pnpm ui update` a v1.38.1 y usa `CORREO_SOPORTE_XIDOTEC` o deja `soporte.correo` sin poner en `ConfigApp`.

## Desde xido-playbook v1.23.2 (2026-12-17)

- [ ] Correo de soporte de Xidotec — Proyectos: cambia `SUPPORT_EMAIL` (y cualquier texto con `soporte@xido.app`) a `xidotec@gmail.com`; verifica con `grep -rn "soporte@xido.app" .` vacío.

## Desde xido-playbook v1.22.0 (2026-12-17)

- [ ] [SEGURIDAD] vite crítica GHSA-p4f5-76q4-ffq7 (dev server expuesto en red = ejecución remota): si pnpm-lock.yaml trae vite 7.0-7.3.7, 8.0-8.1.6, 8.2.0-8.2.4 u 8.3.0-8.3.6, sube a la corregida de su línea (8.3.8, 8.2.5, 8.1.7 o 7.3.8) con pnpm -F <app> add -D vite@<versión> en cada app que la declare — sk-code-style — verifica: grep -E '^  vite@' pnpm-lock.yaml sin versión vulnerable y pnpm audit --audit-level=high en 0 críticas
- [ ] [SEGURIDAD] socket.io en cPanel: quita del .htaccess del API (repo y servidor) cualquier RewriteRule [P] a ws:// o http:// local (PASSENGER_PORT vacío = proxy abierto a loopback) y despliega — sk-deployment references/websockets-passenger.md — verifica: grep -rn PASSENGER_PORT .htaccess* vacío; transports websocket+polling y tryAllTransports en el cliente
- [ ] socket.io en cPanel — Proyectos: si el `.htaccess` del API (repo o servidor) trae un `[P]` a `ws://` o `http://` local, quítalo y despliega; `transports: ['websocket','polling']` en servidor y cliente y `tryAllTransports: true` en el cliente; verifica con `grep -rn "PASSENGER_PORT" .htaccess*` vacío.
- [ ] Correo transaccional con la marca de CADA cliente — Proyectos: si tus correos salen con la marca de Xidotec, pásalos a la de tu cliente con `assets/email/layout.ts` de sk-deployment.

## Desde xido-playbook v1.21.1 (2026-12-16)

- [ ] Deploy — Proyectos: recopia `deploy-lib.sh` de `sk-deployment/assets/scripts/` y verifica con `--build-only`.
- [ ] Deploy — Proyectos: recopia `deploy-lib.sh` y `ensayo-migracion.sh` de `sk-deployment/assets/scripts/`.

## Desde xido-playbook v1.17.0 (2026-12-15)

- [ ] feat(calidad): `check-marcadores-conflicto.sh` en el pre-commit y `check-journal-drizzle.mjs` en el lint (sk-bootstrap, sk-code-style) — Proyectos: copia los dos de `sk-bootstrap/assets/` (marcadores a `scripts/` y antes de prettier en `.githooks/pre-commit`; journal encadenado en `lint` si usas Drizzle); verifica con un commit de prueba con `<<<<<<<` (debe fallar) y `pnpm lint`.
- [ ] feat(errores): cada 4xx va al log con `logger.warn({status, code, method, path, requestId, campos})`, solo nombres de campos, nunca valores (sk-error-handling) — Proyectos: aplícalo en `app.onError` y en el presentador de errores; verifica con una prueba que un 400 deja la línea sin valores.
- [ ] docs(ops): la línea `Oficina` va primero en el §0 del `CLAUDE.md` (sk-ops-notion) — Proyectos: si eres repo de cliente, agrega al §0 la línea `Oficina:` con el id de `office.py cliente ver <nombre>` bajo «Operación (Xidotec — oficina y Notion)»; verifica con `grep -n "Oficina:" CLAUDE.md`.
- [ ] Scripts de deploy nuevos (v1.17.0, huella del portero ya aprobada) — recopia scripts/deploy-lib.sh, deploy-staging.sh, deploy-prod.sh y ensayo-migracion.sh de sk-deployment/assets/scripts/ (traen --build-only, respaldos por TAG_PREFIX, ensayo en modo producción y poda de vitest/vite/jsdom cuando better-auth los mete como peer) — verifica con deploy-staging.sh --build-only y --dry-run sin abortos; con better-auth, el dry-run ya no reporta vitest

## Desde xido-playbook v1.16.0 (2026-12-15)

- [ ] [SEGURIDAD] fix(seguridad): `app.onError` responde la `HTTPException` de `csrf()` (< 500) en vez de convertirla en 500 — Proyectos: si tu API es anterior a `createErrorHandler`, haz que `app.onError` devuelva `err.getResponse()` (o el envelope de problema) para toda `HTTPException`; verifica con un POST con `Origin` ajeno → 403, no 500.
- [ ] [SEGURIDAD] feat(lint): regla `SIN_SONDEO` (prohíbe `refetchInterval` — Proyectos: copia de `sk-bootstrap/assets/config/eslint.config.js` los bloques `SIN_SONDEO` y `MENSAJE_SIN_DATOS` a tu `eslint.config.js`; verifica con `pnpm lint` (si avisa de sondeo, anótalo como pendiente de tiempo real, no lo desactives).
- [ ] [SEGURIDAD] feat(deployment): `deploy-lib.sh` exige `minimumReleaseAge` ≥ 4320 y `pnpm-lock.yaml` versionado (`politica_pnpm`), avisa si `packageManager` es pnpm < 10.16, y `llaves_respaldadas` — Proyectos: recopia `scripts/deploy-lib.sh` de `sk-deployment/assets/scripts/`; si tu `pnpm-workspace.yaml` no trae `minimumReleaseAge: 4320` y `minimumReleaseAgeStrict: true` o el lockfile no está en git, agrégalos (sk-code-style, dependencies.md); verifica con `deploy-staging.sh --dry-run` sin abortos.

## Desde xido-playbook v1.13.0 (2026-12-15)

- [ ] [SEGURIDAD] fix(eslint): la regla `MENSAJE_SIN_DATOS` de la plantilla de ESLint cierra cuatro huecos por donde un dato del usuario entraba al mensaje de un error — Proyectos: en `eslint.config.js` reemplaza el bloque de `DATO_PERMITIDO` a `MENSAJE_SIN_DATOS` por el de la plantilla (`sk-bootstrap/assets/config/eslint.config.js`) y verifica que `pnpm lint` marca un `super('alta de ' + correo)` de prueba en una clase `*Error` (corrige lo que salga y borra la prueba).
- [ ] fix(error-handling): las pruebas de `err-seguro` pasan con `strictTypeChecked` (flechas que devuelven `void` vía `Reflect.apply`, `JSON.parse` tipado) — Proyectos: si tienes `err-seguro.test.ts` o `err-seguro.bordes.test.ts`, recópialos de `sk-error-handling/assets/` y verifica que pasan con `pnpm vitest run` de esos dos archivos y con el lint con tipos.
- [ ] fix(deployment): `solo_docs` de `deploy-lib.sh` ya no descarta la mención a un archivo de `docs/` dentro de un `.env.<ambiente>` (Vite lo compila) — Proyectos: recopia `scripts/deploy-lib.sh` de `sk-deployment/assets/scripts/` y verifica con `bash -n scripts/deploy-lib.sh` y un `./scripts/deploy-staging.sh --dry-run` sin errores.
- [ ] feat(rendimiento): la escalera de verificación de `sk-build-feature` nombra el lint ligero por turno — Proyectos: si tu proyecto no tiene `lint:cambios`, porta del starter lo que dice su `docs/specs/067-lint-ligero/mediciones.md` («Copiar a un proyecto existente»): `scripts/lint-cambios.mjs` y el script `lint:cambios`, `--workspace-concurrency=1` en los `-r`, Vitest con `maxWorkers: 1` y tsc incremental; verifica que `pnpm lint:cambios` corre limpio tras tocar un archivo.
- [ ] feat(pnpm): el `pnpm-workspace.yaml` de referencia trae `verifyDepsBeforeRun` en `warn`, así `pnpm run` y `pnpm exec` ya no instalan solos (sin turno del semáforo) cuando `node_modules` está desfasado — Proyectos: agrega `verifyDepsBeforeRun: warn` a `pnpm-workspace.yaml` si falta y verifica con `grep verifyDepsBeforeRun pnpm-workspace.yaml`.
- [ ] feat(demo): toda regla de negocio o de backend que salga de una retro (demo o blueprint) se anota el mismo día en `docs/requisitos/bandeja.md` — Proyectos: si tu proyecto viene del starter, crea `docs/requisitos/bandeja.md` con la tabla de `sk-build-feature` (referencia demo, paso Retro: ID, tipo N/U/F, destino demo/pruebas/futuro, estado nuevo→demo→spec→hecho) y pasa ahí las reglas de negocio de retros anteriores; verifica que cada fila N tenga spec o descarte antes de pruebas.

## Desde xido-playbook v1.10.0 (2026-12-09)

- [ ] App desactualizada en el navegador (aplica a apps con API; un sitio estático solo toma el .htaccess): el front manda X-App-Version en cada petición y el API responde 409 version_desactualizada bajo VERSION_MINIMA_CLIENTE (o en escrituras sin cabecera); un cambio de contrato acepta lo viejo 30 días con marcador compat-retirar y fila en docs/compatibilidad.md; el .htaccess del front da 404 real a /assets inexistentes; service worker solo de vite-plugin-pwa; un error del servidor sin campo visible va al banner del form — sk-architecture (Versión mínima de cliente y compatibilidad temporal; references/version-cliente.md), sk-ux (PWA, Forms), sk-deployment (.htaccess, smoke), sk-server-ops/assets/htaccess-spa, plantilla docs/compatibilidad.md de sk-bootstrap; piezas de código en el starter y en Xido UI ui/pwa — copia el deploy-lib.sh nuevo: el build aborta si falta X-App-Version, version_desactualizada o sw de Workbox, y el smoke de staging debe decir «un asset inexistente responde 404» y «un cliente viejo (X-App-Version 0.0.1) recibe 409 version_desactualizada»
- [ ] Smoke de navegador del deploy con el Playwright fijo de la máquina (si el proyecto no trae el suyo) — copiar scripts/deploy-lib.sh desde sk-deployment/assets/scripts (la huella del portero no cambia) — cómo verificar: el próximo deploy ya no dice «Playwright no está en el proyecto» y su smoke del front corre en navegador
- [ ] pnpm audit del deploy en cada lockfile del release (repos de varios proyectos sin workspace ya no abortan por «sin lockfile»; AUDIT_DIRS opcional en deploy.conf) — copiar scripts/deploy-lib.sh desde sk-deployment/assets/scripts (huella del portero sin cambio) — cómo verificar: el preflight dice «pnpm audit … (<n> lockfile(s))»
- [ ] pnpm ui y xido init encuentran Xido UI aunque xido-ui.json apunte a una ruta vieja (~/Documents/XidoTec/... u otra máquina): usan la de esta máquina — copiar scripts/ui.mjs (y scripts/ui-marca.mjs si no lo tienes) desde el playbook — cómo verificar: pnpm ui status responde sin «no tiene publicada la versión»
- [ ] Bases locales con una sola convención: desarrollo <proyecto>_dev en el principal y <proyecto>_dev_<n> en el worktree n; pruebas <DB_NAME>_test_<n> de ese mismo worktree (DB_NAME_TEST del .env manda; <proyecto>_test solo en proyectos viejos); la guarda de la suite acepta _test y _test_<n> distintos de DB_NAME y revisa SELECT DATABASE(); ninguna prueba escribe a mano el nombre de una base — sk-architecture (Entorno local) y sk-testing; corre `cc-worktree-db auditar`: si alguna base tuya no cumple o es huérfana, bórrala (`cc-worktree-db auditar --si`) y recréala con `cc-worktree-db <wt> crear` — `cc-worktree-db auditar` sin hallazgos de tu proyecto

## Desde xido-playbook v1.9.1+main (2026-11-24)

- [x] [SEGURIDAD] Vulnerabilidad descubierta (pnpm audit, auditor, revisión) = se corrige en el momento en tu proyecto, se deja con /xido:feedback y se avisa por SendMessage a la sesión del playbook (xido-playbook) con paquete, GHSA, ruta y arreglo; el playbook la difunde a quien use el paquete. Un overrides de seguridad se acota al major afectado y lleva comentario con GHSA, fecha y cuándo quitarlo (sk-security, Dependencias) — tu CLAUDE.md no lo contradice; nada que ejecutar
- [x] [SEGURIDAD] SQL a mano con las credenciales de una app (y en los briefs que lo pidan): mysql --defaults-file=<cnf de la app> y SELECT CURRENT_USER() antes de correr nada; nunca --defaults-extra-file a mano (como root entra como root, con permisos sobre producción) — sk-server-ops — revisa tus briefs y docs: ningún --defaults-extra-file escrito para correr a mano — revisado 2026-12-09: ningún --defaults-extra-file en el repo
- [-] [SEGURIDAD] Un mensaje de Error lleva texto fijo e ids, nunca datos del usuario (correo, nombre, montos, message de otro error): errSeguro no los tapa — sk-error-handling y regla MENSAJE_SIN_DATOS del eslint.config.js base (sk-bootstrap/assets/config); copia la constante y agrégala a tus listas no-restricted-syntax de la app (no a pruebas ni scripts/) — corre eslint sobre apps/ y packages/: cero avisos MENSAJE_SIN_DATOS o cada uno corregido (contexto en cause) o con eslint-disable-next-line y su razón — no aplica: sin apps/ ni packages/ ni ESLint en el servidor; revisado 2026-12-09, ningún new Error con datos del usuario
- [ ] Dependencias preaprobadas: el stack del playbook, la plantilla del starter, lo que declara una pieza publicada de Xido UI y las ya aprobadas (driver.js, sharp, libphonenumber-js, recharts, react-colorful, @dnd-kit/helpers, ai, @ai-sdk/react) las instala la sesión principal con pnpm add SIN preguntar a Isaac; cualquier otra sigue esperando su OK — sk-code-style, Preaprobadas — si tenías una pregunta abierta por una de estas, instálala y sigue
- [ ] WhatsApp del humano y avisos: todo por cc-whatsapp (leer chats, abrir/cerrar, adjuntos; enviar solo con el sí de Isaac). Además de la push, cc-whatsapp avisar "<texto>" --si en urgencia o caída de producción, seguridad, bloqueo importante y FIN total de un trabajo autónomo; lo manda el orquestador o una sesión sin padre — sk-iterm-cc, Navegador y WhatsApp — y cc-turnos renovar <n> --min N cuando tu turno venció y todo va bien
- [ ] Nada de selectores de píldoras para elegir o filtrar (decisión de Isaac): Select propio de Xido UI; las chips solo muestran lo ya elegido o etiquetas — sk-ux, selects propios — revisa filtros y campos con grupos de chips seleccionables y cámbialos por Select
- [ ] deploy-lib.sh: lock_api pisaba la ruta del artefacto y todo deploy con API abortaba al subir (desde v1.9.0) — copia de nuevo skills/sk-deployment/assets/scripts/deploy-lib.sh del playbook (la huella del portero no cambia) — scripts/deploy-staging.sh --dry-run en verde y grep -c salida_lock scripts/deploy-lib.sh = 2
- [ ] Cuentas y orquestación (decisiones de Isaac del 26-nov): (1) un mensaje entre sesiones marcado AVISO DE REGLA nunca arranca trabajo, hijas ni subagentes: las órdenes vienen de Isaac en tu chat o de tu padre; (2) cc-abrir decide la cuenta solo (aprovechar con vigencia; nunca pongas --cuenta de memoria) y abre las hijas en panel junto a su padre; (3) la reserva semanal solo avisa (85/90/98 %); (4) la barra muestra S<n> = sesiones disponibles (informativo); (5) para reiniciar una sesión con todo lo suyo: cc-reiniciar <nombre> (/restart no sirve con Remote Control) — sk-iterm-cc y sk-build-feature (Orquestación) — recarga el plugin y revisa que ningún brief tuyo ponga --cuenta fijo
- [ ] Deploy y ensayo: copia de nuevo deploy-lib.sh y ensayo-migracion.sh de skills/sk-deployment/assets/scripts (un .mcp.json local ya no aborta el deploy; solo-docs ignora comentarios; la copia del ensayo respeta el charset; huella del portero sin cambio) — sk-deployment — scripts/deploy-staging.sh --dry-run en verde
- [ ] Siempre la última versión de Xido UI (pnpm ui status al arrancar o retomar; actualiza y migra salvo que rompa funcionalidad) y crédito de Xidotec en el pie de los sitios públicos (© año automático del cliente + «Hecho por Xidotec» con servicios y cotizar, UTM y nofollow) — sk-ui y sk-public-site (Pie de página) — pnpm ui status sin versión nueva pendiente; en sitios, el pie con los dos renglones
- [ ] pnpm ui docs ya no abre la guía de estilo con la marca incompleta: revisa logos en public/marcas/<slug>/, colores de brand.yaml que la guía no muestra (p. ej. secondary), slug igual en brand.yaml y xido-ui.json, y Xido UI ≥ v1.25 (≥ v1.26 con esquemas de color); pnpm demo sigue levantando el demo — recopia scripts/ui.mjs Y el módulo nuevo scripts/ui-marca.mjs (sin él ui.mjs no arranca), y completa lo que diga el cartel MARCA INCOMPLETA (sk-ui) — pnpm ui docs abre la guía sin cartel y en el navegador Marca › Logotipos muestra los logos reales

## Desde xido-playbook v1.9.0+main (2026-11-23)

- [-] [SEGURIDAD] err-seguro ronda 6, corrección: el err-seguro.ts de la ronda 6 no compila con TypeScript 6 strict (TS2698 en logMethodSeguro) — vuelve a copiar skills/sk-error-handling/assets/err-seguro.ts (cast a Record<string, unknown>); si ya lo corregiste a mano igual, no cambia nada — tsc --noEmit de la API sin errores — [-] no aplica: el servidor es Express en JavaScript, sin pino, sin TypeScript, sin apps/api ni Drizzle (revisado 2026-12-09)
- [-] [SEGURIDAD] err-seguro ronda 6: logger.error({ err, msg: undefined }) y logger.error({ op }, 'falló %s', e) aún dejaban el mensaje crudo del error (con datos de la fila) en msg — recopia skills/sk-error-handling/assets/err-seguro.ts y err-seguro.bordes.test.ts y scripts/ui.mjs; revisa tus new Error(…«…»…): lo que va entre «» se tapa, así que ahí va solo un dato del usuario y nunca el vocabulario fijo (acción, módulo) — la suite de la API verde con los archivos de prueba de err-seguro — [-] no aplica: el servidor es Express en JavaScript, sin pino, sin TypeScript, sin apps/api ni Drizzle (revisado 2026-12-09)
- [-] [SEGURIDAD] err-seguro ronda 5: un err como array salía vacío, un getter del error que lanza tumbaba al que registra y las comillas «» de un mensaje propio no se tapaban — recopia skills/sk-error-handling/assets/err-seguro.ts y agrega el asset nuevo err-seguro.bordes.test.ts junto a err-seguro.test.ts (sk-error-handling, Logging) — la suite de la API verde con los dos archivos de prueba — [-] no aplica: el servidor es Express en JavaScript, sin pino, sin TypeScript, sin apps/api ni Drizzle (revisado 2026-12-09)

## Desde xido-playbook v1.9.0 (2026-11-20)

- [ ] Vista previa con contraseña para el staging de un sitio estático (STAGING_VISTA_PREVIA="si"; acceso en ~/.config/xido/<cliente>-staging/vista-previa) y staging desde STAGING_BRANCH; recopia de skills/sk-deployment/assets/scripts/ deploy-lib.sh, deploy-staging.sh y deploy-prod.sh tal cual (huella nueva del portero ya aprobada con v1.9.0) — sk-deployment (Sitio estático, references/deploy-scripts.md) — ./scripts/deploy-staging.sh --dry-run sin abortos

## Desde xido-playbook v1.8.0+main (2026-11-18)

- [-] [SEGURIDAD] err-seguro ronda 4: logger.error({ err }, undefined) aún copiaba el mensaje crudo del error (con datos de la fila) a msg, y ESLint no veía console.log(e), { ...err }, e.toString(), inspect(e), (e as Error).message ni las variables fallo/causa/excepcion — recopia skills/sk-error-handling/assets/err-seguro.ts y err-seguro.test.ts, el bloque LLAMADA_DE_LOG…ERROR_DERIVADO de sk-bootstrap/assets/config/eslint.config.js, y agrega email, *.email, telefono, *.telefono a redact.paths del logger (sk-error-handling, logging-pino.md); nunca loggees el correo (usa userId) — pnpm lint sin avisos nuevos (o corrígelos) y err-seguro.test.ts verde — [-] no aplica: el servidor es Express en JavaScript, sin pino, sin TypeScript, sin apps/api ni Drizzle (revisado 2026-12-09)
- [-] [SEGURIDAD] pino copia el mensaje crudo del error a msg en logger.error(e) y logger.error({ err }) SIN mensaje (sale la cola params: de Drizzle con correos aunque el serializer sea errSeguro) — sk-error-handling: copia de nuevo err-seguro.ts, err-seguro.test.ts y err-seguro.integration.test.ts; el logger pasa ...OPCIONES_SEGURAS (serializer + hook logMethodSeguro); app.js de Passenger solo name+code; runner y siembra con falloSeguro; Better Auth con logger { level: 'warn', log } a pino; reglas ERROR_FUERA_DE_ERR y ERROR_DERIVADO del eslint.config.js base — err-seguro.test.ts en verde, pnpm lint en verde y grep de "console.error(err" y "logger.error(e" sin resultados en apps/api — [-] no aplica: el servidor es Express en JavaScript, sin pino, sin TypeScript, sin apps/api ni Drizzle (revisado 2026-12-09)
- [-] [SEGURIDAD] err-seguro.ts y su regla de ESLint, segunda ronda — copia skills/sk-error-handling/assets/err-seguro.ts y err-seguro.test.ts sobre apps/api/src/shared/ y la regla ERROR_FUERA_DE_ERR de skills/sk-bootstrap/assets/config/eslint.config.js: lista blanca de propiedades del error (un email o data enumerable ya no sale), corte de la cola params: de Drizzle aunque imite un marco del stack, y valores con apóstrofo de cualquier mensaje de mysql2 — err-seguro.test.ts en verde (13/13) y pnpm lint sin errores nuevos — [-] no aplica: el servidor es Express en JavaScript, sin pino, sin TypeScript, sin apps/api ni Drizzle (revisado 2026-12-09)
- [-] [SEGURIDAD] err-seguro deja en el log los datos de la fila (p. ej. el correo de un ER_DUP_ENTRY): DrizzleQueryError los copia SIN comillas en la línea params: de message y stack, también en cada caused by — si la API usa pino, copia skills/sk-error-handling/assets/err-seguro.ts y err-seguro.test.ts del playbook a apps/api/src/shared/ (serializer err: errSeguro, sobre errWithCause; sk-error-handling, Logging) — err-seguro.test.ts en verde: ningún correo de prueba en la salida y err.cause.code = ER_DUP_ENTRY — [-] no aplica: el servidor es Express en JavaScript, sin pino, sin TypeScript, sin apps/api ni Drizzle (revisado 2026-12-09)

## Desde xido-playbook v1.7.0 (2026-11-11)

- [ ] Xido UI v1 estable (v1.22.1): «usa componentes / sigue los criterios de Xido UI» = cargar sk-ui aunque el proyecto no haya migrado y leer la ficha ~/Xidotec/proyectos/xido-ui/codigo/xido-ui/docs/criterio-xido-ui.md; la retro para Xido UI va con /xido:feedback-ui (ya no docs/hallazgos-xido-ui.md) — sk-ui — /xido:feedback-ui aparece tras recargar el plugin
- [ ] CLAUDE.md del proyecto con solo lo indispensable: reglas especiales del proyecto y referencias a dónde vive lo demás; el estado no va ahí (va en relevo, tasks o la oficina). Si pasa de 300 líneas, recórtalo moviendo el detalle a docs/ — sk-bootstrap (CLAUDE.md del proyecto) — wc -l CLAUDE.md da 300 o menos y el aviso al arrancar desaparece
- [ ] Si el proyecto tiene scripts/deploy-lib.sh: copia el de la v1.7.0 (migra con los .sql en subcarpeta de drizzle/, smoke del front que entiende React Router 7 SPA, rollback del primer deploy que termina) y quita los rodeos locales que ya no hacen falta (Salam: STAGING_SPA_URLS=""; PrecadeteMX: excluir tema-inicial.js) — sk-deployment (assets/scripts/deploy-lib.sh) — diff contra el asset del plugin vacío y deploy-staging.sh --dry-run verde
- [ ] Pendientes acumulados de UI y guardrails: quita el ask de deploy-prod en .claude/settings.json (el go se registra con cc-go o escribiendo go <proyecto> <versión>); Playwright MCP fuera del .mcp.json del proyecto (solo a nivel usuario con --isolated); con sesión válida /login lleva al inicio (R21); nombres de persona con nombrePropio (partículas en minúscula salvo al inicio); el tutorial de la app nunca se abre solo y al pulsar Finalizar queda visto (R8) — sk-guardrails, sk-security, sk-ui, sk-ux — .claude/settings.json sin ask de deploy-prod, .mcp.json sin playwright, /login con sesión redirige al inicio
- [ ] URGENTE (Isaac, 2026-11-11): ningún comando espera aprobación en un diálogo; con el turno del semáforo detiene a todas las sesiones. El plugin ya lo impide (guardrail 21, hook sin-dialogos.py: niega el diálogo y aprueba solo deploy-prod.sh, que ya exige el go). Quita de .claude/settings.json la regla ask de deploy-prod.sh (sobra) y no la vuelvas a poner — sk-guardrails (regla 21), sk-build-feature — .claude/settings.json sin ask de deploy-prod.sh; tras /reload-plugins, usage-ledger/dialogos/ registra cualquier diálogo negado

## Desde xido-playbook v1.2.1 (2026-10-23)

- [ ] Scripts de deploy de 1.2.1: copia `deploy-lib.sh` y `ensayo-migracion.sh` de sk-deployment (assets); el ensayo ya funciona con root local sin contraseña (sin XIDO_ENSAYO_SKIP) y la compuerta de arranque muestra el log real; la API escucha en `PORT ?? API_PORT` (sk-architecture, Puertos) — scripts/ y el main.ts del API — verifica: `./scripts/ensayo-migracion.sh` termina con su registro .ok y `grep -n 'PORT' apps/api/src/main.ts` lee PORT primero
- [ ] Test de paridad del schema de Better Auth: copia `assets/schema-de-auth.test.ts` de sk-security y adáptalo a tu fábrica de opciones (todos los plugins); al subir better-auth revisa columnas nuevas de plugins — proyectos con Better Auth — verifica: el test corre en `pnpm test` y pasa

## Desde xido-playbook v1.2.0 (2026-10-22)

- [ ] Xido UI y marca con sk-ui (reemplaza a sk-design-system): en proyectos con frente visual, las piezas nuevas salen de Xido UI con `pnpm ui` (`"ui": "xido-ui"` en package.json y `xido-ui.json` con `"version": "v1.1.0"`, solo versiones publicadas) y la marca de `brand.yaml` con `pnpm ui brand`; migrar UI existente es una feature aparte, no este pendiente; al adoptar Xido UI, copia el bloque CONTROLES_NATIVOS de la plantilla de ESLint de sk-bootstrap — sk-ui — verifica: `pnpm ui status` imprime «Xido UI v1.1.0»
- [ ] El deploy coteja `/version.json` del front con la versión del health: copia `scripts/deploy-lib.sh` de sk-deployment (assets) de 1.2.0 y, en apps con PWA, `pnpm ui add lib-version-json` (versionJson() en vite.config y `workbox.globIgnores: ['version.json']`) — scripts/ y vite.config — verifica: `scripts/deploy-staging.sh --dry-run` muestra la línea «curl …/version.json»
- [ ] Contraseña mínima de 8 en toda cuenta, sin reglas de composición y con medidor que informa (sk-security, Passwords; sustituye el 12 sin 2FA) — schemas de auth y formularios de contraseña — verifica: el schema Zod de contraseña pide min 8 y no exige mayúscula ni número
- [ ] `.nvmrc` = 22, la major de Node del VPS (sk-code-style, Stack canónico; la plantilla decía 20) — raíz del repo — verifica: `cat .nvmrc` dice 22

## Desde xido-playbook v1.0.24 (2026-10-12)

- [ ] Playwright con una sola versión en la máquina: si el proyecto usa @playwright/test o playwright, pásalo a 1.63.0 con pnpm add -D @playwright/test@1.63.0 (cada versión pide su propio Chromium; nunca instalar otro navegador). Si tiene scripts/deploy-lib.sh, copia el de la versión publicada (el smoke usa el Chromium ya instalado) — sk-testing, Playwright — el smoke de deploy abre la página sin pedir descarga

## Desde xido-playbook v1.0.22 (2026-10-11)

- [-] [SEGURIDAD] Si el repo tiene scripts/deploy-lib.sh: copia el de la versión publicada del playbook (los respaldos etiquetados o de una base más grande ya no se borran en el servidor ni en la Mac). Antes de copiarlo, scripts/huellas.sh estado debe marcar aprobada la huella del deploy; mientras no, copia el de v1.0.21 (protege la Mac, misma huella) — sk-deployment, Respaldos — un deploy deja intacto un dump *_pre-mudanza.sql.gz — no aplica: el repo no tiene scripts/deploy-lib.sh (revisado 2026-12-09)
- [ ] Todo commit sube a GitHub en el mismo turno (hook exigir-git-push.py del plugin); sube ahora lo que esté pendiente en tus ramas y, si este repo no tiene remoto, avísale al humano para crear su repo en GitHub — sk-git — git status sin «ahead»

## Desde xido-playbook v1.0.20 (2026-10-11)

- [ ] Llaves de proveedores externos (OpenAI, Resend, pagos, mapas…) opcionales en t3-env (.optional()): sin llave la app arranca, esa función se muestra «no disponible» (503 funcion_no_disponible) y lo demás sigue; quitar rellenos falsos. Aplicar en la próxima sesión de trabajo — sk-code-style/references/env-vars.md («Llaves de proveedores») — arrancar sin la llave y ver la función deshabilitada y el resto funcionando
