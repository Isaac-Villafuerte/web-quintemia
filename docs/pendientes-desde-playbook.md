# Pendientes desde el playbook

> Dirección **playbook → este proyecto**. Cada punto es un cambio **ya decidido** en el playbook
> (versión y fecha indicadas) que este proyecto debe aplicar. El hook del plugin avisa al arrancar
> una sesión mientras haya puntos sin marcar. Al aplicar uno, marcarlo `[x]` en el mismo commit.
> Los marcados `[SEGURIDAD]` van antes que cualquier otra cosa.
>
> Formato de cada punto: `- [ ] [SEGURIDAD] <qué> — <dónde en el playbook> — <cómo verificar>`.
> Se agregan bloques por versión, del más reciente arriba. No se borran los aplicados: son
> el registro de qué versión del playbook sigue este proyecto.


## Desde xido-playbook v1.0.20 (2026-10-11)

- [ ] Llaves de proveedores externos (OpenAI, Resend, pagos, mapas…) opcionales en t3-env (.optional()): sin llave la app arranca, esa función se muestra «no disponible» (503 funcion_no_disponible) y lo demás sigue; quitar rellenos falsos. Aplicar en la próxima sesión de trabajo — sk-code-style/references/env-vars.md («Llaves de proveedores») — arrancar sin la llave y ver la función deshabilitada y el resto funcionando
