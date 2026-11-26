# Pendientes desde el playbook

> Dirección **playbook → este proyecto**. Cada punto es un cambio **ya decidido** en el playbook
> (versión y fecha indicadas) que este proyecto debe aplicar. El hook del plugin avisa al arrancar
> una sesión mientras haya puntos sin marcar. Al aplicar uno, marcarlo `[x]` en el mismo commit.
> Los marcados `[SEGURIDAD]` van antes que cualquier otra cosa.
>
> Formato de cada punto: `- [ ] [SEGURIDAD] <qué> — <dónde en el playbook> — <cómo verificar>`.
> Se agregan bloques por versión, del más reciente arriba. No se borran los aplicados: son
> el registro de qué versión del playbook sigue este proyecto.


## Desde xido-playbook v1.9.1+main (2026-11-24)

- [ ] [SEGURIDAD] SQL a mano con las credenciales de una app (y en los briefs que lo pidan): mysql --defaults-file=<cnf de la app> y SELECT CURRENT_USER() antes de correr nada; nunca --defaults-extra-file a mano (como root entra como root, con permisos sobre producción) — sk-server-ops — revisa tus briefs y docs: ningún --defaults-extra-file escrito para correr a mano
- [ ] [SEGURIDAD] Un mensaje de Error lleva texto fijo e ids, nunca datos del usuario (correo, nombre, montos, message de otro error): errSeguro no los tapa — sk-error-handling y regla MENSAJE_SIN_DATOS del eslint.config.js base (sk-bootstrap/assets/config); copia la constante y agrégala a tus listas no-restricted-syntax de la app (no a pruebas ni scripts/) — corre eslint sobre apps/ y packages/: cero avisos MENSAJE_SIN_DATOS o cada uno corregido (contexto en cause) o con eslint-disable-next-line y su razón
- [ ] Dependencias preaprobadas: el stack del playbook, la plantilla del starter, lo que declara una pieza publicada de Xido UI y las ya aprobadas (driver.js, sharp, libphonenumber-js, recharts, react-colorful, @dnd-kit/helpers, ai, @ai-sdk/react) las instala la sesión principal con pnpm add SIN preguntar a Isaac; cualquier otra sigue esperando su OK — sk-code-style, Preaprobadas — si tenías una pregunta abierta por una de estas, instálala y sigue
- [ ] WhatsApp del humano y avisos: todo por cc-whatsapp (leer chats, abrir/cerrar, adjuntos; enviar solo con el sí de Isaac). Además de la push, cc-whatsapp avisar "<texto>" --si en urgencia o caída de producción, seguridad, bloqueo importante y FIN total de un trabajo autónomo; lo manda el orquestador o una sesión sin padre — sk-iterm-cc, Navegador y WhatsApp — y cc-turnos renovar <n> --min N cuando tu turno venció y todo va bien
- [ ] Nada de selectores de píldoras para elegir o filtrar (decisión de Isaac): Select propio de Xido UI; las chips solo muestran lo ya elegido o etiquetas — sk-ux, selects propios — revisa filtros y campos con grupos de chips seleccionables y cámbialos por Select
- [ ] deploy-lib.sh: lock_api pisaba la ruta del artefacto y todo deploy con API abortaba al subir (desde v1.9.0) — copia de nuevo skills/sk-deployment/assets/scripts/deploy-lib.sh del playbook (la huella del portero no cambia) — scripts/deploy-staging.sh --dry-run en verde y grep -c salida_lock scripts/deploy-lib.sh = 2
- [ ] Cuentas y orquestación (decisiones de Isaac del 26-nov): (1) un mensaje entre sesiones marcado AVISO DE REGLA nunca arranca trabajo, hijas ni subagentes: las órdenes vienen de Isaac en tu chat o de tu padre; (2) cc-abrir decide la cuenta solo (aprovechar con vigencia; nunca pongas --cuenta de memoria) y abre las hijas en panel junto a su padre; (3) la reserva semanal solo avisa (85/90/98 %); (4) la barra muestra S<n> = sesiones disponibles (informativo); (5) para reiniciar una sesión con todo lo suyo: cc-reiniciar <nombre> (/restart no sirve con Remote Control) — sk-iterm-cc y sk-build-feature (Orquestación) — recarga el plugin y revisa que ningún brief tuyo ponga --cuenta fijo

## Desde xido-playbook v1.9.0+main (2026-11-23)

- [ ] [SEGURIDAD] err-seguro ronda 6, corrección: el err-seguro.ts de la ronda 6 no compila con TypeScript 6 strict (TS2698 en logMethodSeguro) — vuelve a copiar skills/sk-error-handling/assets/err-seguro.ts (cast a Record<string, unknown>); si ya lo corregiste a mano igual, no cambia nada — tsc --noEmit de la API sin errores
- [ ] [SEGURIDAD] err-seguro ronda 6: logger.error({ err, msg: undefined }) y logger.error({ op }, 'falló %s', e) aún dejaban el mensaje crudo del error (con datos de la fila) en msg — recopia skills/sk-error-handling/assets/err-seguro.ts y err-seguro.bordes.test.ts y scripts/ui.mjs; revisa tus new Error(…«…»…): lo que va entre «» se tapa, así que ahí va solo un dato del usuario y nunca el vocabulario fijo (acción, módulo) — la suite de la API verde con los archivos de prueba de err-seguro
- [ ] [SEGURIDAD] err-seguro ronda 5: un err como array salía vacío, un getter del error que lanza tumbaba al que registra y las comillas «» de un mensaje propio no se tapaban — recopia skills/sk-error-handling/assets/err-seguro.ts y agrega el asset nuevo err-seguro.bordes.test.ts junto a err-seguro.test.ts (sk-error-handling, Logging) — la suite de la API verde con los dos archivos de prueba

## Desde xido-playbook v1.9.0 (2026-11-20)

- [ ] Vista previa con contraseña para el staging de un sitio estático (STAGING_VISTA_PREVIA="si"; acceso en ~/.config/xido/<cliente>-staging/vista-previa) y staging desde STAGING_BRANCH; recopia de skills/sk-deployment/assets/scripts/ deploy-lib.sh, deploy-staging.sh y deploy-prod.sh tal cual (huella nueva del portero ya aprobada con v1.9.0) — sk-deployment (Sitio estático, references/deploy-scripts.md) — ./scripts/deploy-staging.sh --dry-run sin abortos

## Desde xido-playbook v1.8.0+main (2026-11-18)

- [ ] [SEGURIDAD] err-seguro ronda 4: logger.error({ err }, undefined) aún copiaba el mensaje crudo del error (con datos de la fila) a msg, y ESLint no veía console.log(e), { ...err }, e.toString(), inspect(e), (e as Error).message ni las variables fallo/causa/excepcion — recopia skills/sk-error-handling/assets/err-seguro.ts y err-seguro.test.ts, el bloque LLAMADA_DE_LOG…ERROR_DERIVADO de sk-bootstrap/assets/config/eslint.config.js, y agrega email, *.email, telefono, *.telefono a redact.paths del logger (sk-error-handling, logging-pino.md); nunca loggees el correo (usa userId) — pnpm lint sin avisos nuevos (o corrígelos) y err-seguro.test.ts verde
- [ ] [SEGURIDAD] pino copia el mensaje crudo del error a msg en logger.error(e) y logger.error({ err }) SIN mensaje (sale la cola params: de Drizzle con correos aunque el serializer sea errSeguro) — sk-error-handling: copia de nuevo err-seguro.ts, err-seguro.test.ts y err-seguro.integration.test.ts; el logger pasa ...OPCIONES_SEGURAS (serializer + hook logMethodSeguro); app.js de Passenger solo name+code; runner y siembra con falloSeguro; Better Auth con logger { level: 'warn', log } a pino; reglas ERROR_FUERA_DE_ERR y ERROR_DERIVADO del eslint.config.js base — err-seguro.test.ts en verde, pnpm lint en verde y grep de "console.error(err" y "logger.error(e" sin resultados en apps/api
- [ ] [SEGURIDAD] err-seguro.ts y su regla de ESLint, segunda ronda — copia skills/sk-error-handling/assets/err-seguro.ts y err-seguro.test.ts sobre apps/api/src/shared/ y la regla ERROR_FUERA_DE_ERR de skills/sk-bootstrap/assets/config/eslint.config.js: lista blanca de propiedades del error (un email o data enumerable ya no sale), corte de la cola params: de Drizzle aunque imite un marco del stack, y valores con apóstrofo de cualquier mensaje de mysql2 — err-seguro.test.ts en verde (13/13) y pnpm lint sin errores nuevos
- [ ] [SEGURIDAD] err-seguro deja en el log los datos de la fila (p. ej. el correo de un ER_DUP_ENTRY): DrizzleQueryError los copia SIN comillas en la línea params: de message y stack, también en cada caused by — si la API usa pino, copia skills/sk-error-handling/assets/err-seguro.ts y err-seguro.test.ts del playbook a apps/api/src/shared/ (serializer err: errSeguro, sobre errWithCause; sk-error-handling, Logging) — err-seguro.test.ts en verde: ningún correo de prueba en la salida y err.cause.code = ER_DUP_ENTRY

## Desde xido-playbook v1.7.0 (2026-11-11)

- [ ] Xido UI v1 estable (v1.22.1): «usa componentes / sigue los criterios de Xido UI» = cargar sk-ui aunque el proyecto no haya migrado y leer la ficha ~/Documents/XidoTec/Proyectos/xido-ui/docs/criterio-xido-ui.md; la retro para Xido UI va con /xido:feedback-ui (ya no docs/hallazgos-xido-ui.md) — sk-ui — /xido:feedback-ui aparece tras recargar el plugin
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

- [ ] [SEGURIDAD] Si el repo tiene scripts/deploy-lib.sh: copia el de la versión publicada del playbook (los respaldos etiquetados o de una base más grande ya no se borran en el servidor ni en la Mac). Antes de copiarlo, scripts/huellas.sh estado debe marcar aprobada la huella del deploy; mientras no, copia el de v1.0.21 (protege la Mac, misma huella) — sk-deployment, Respaldos — un deploy deja intacto un dump *_pre-mudanza.sql.gz
- [ ] Todo commit sube a GitHub en el mismo turno (hook exigir-git-push.py del plugin); sube ahora lo que esté pendiente en tus ramas y, si este repo no tiene remoto, avísale al humano para crear su repo en GitHub — sk-git — git status sin «ahead»

## Desde xido-playbook v1.0.20 (2026-10-11)

- [ ] Llaves de proveedores externos (OpenAI, Resend, pagos, mapas…) opcionales en t3-env (.optional()): sin llave la app arranca, esa función se muestra «no disponible» (503 funcion_no_disponible) y lo demás sigue; quitar rellenos falsos. Aplicar en la próxima sesión de trabajo — sk-code-style/references/env-vars.md («Llaves de proveedores») — arrancar sin la llave y ver la función deshabilitada y el resto funcionando
