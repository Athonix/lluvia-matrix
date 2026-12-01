# Lluvia Digital: tu Claude en modo hacker

![Vista previa: lluvia de caracteres verdes cayendo sobre fondo negro](assets/demo.gif)

Ve el video completo en alta calidad: [lluvia-matrix-demo.mp4](assets/lluvia-matrix-demo.mp4)

Este tema cambia el fondo de la app de Claude (escritorio y celular) por una lluvia de caracteres verdes sobre negro, al estilo de las películas de hackers. La lluvia la dibuja la tarjeta gráfica, así que se mueve fluida sin cargar el procesador. Los mensajes quedan en recuadros oscuros con borde verde y letra monoespaciada.

- Las gotas caen a distintas velocidades, con la cabeza casi blanca y una estela que se va apagando.
- Si tienes activado «Reducir movimiento» en tu sistema, verás solo el fondo negro, sin animación.
- No se ve en la terminal ni en las conversaciones normales de claude.ai. Funciona en las sesiones de Claude Code dentro de la app.

## Descargar

Baja la última versión desde [Releases](https://github.com/Athonix/lluvia-matrix/releases/latest). Ahí están el código en .zip y el video de muestra. Si solo quieres usarlo, la forma más fácil es instalarlo con los comandos de abajo.

## Instalación

En una sesión de Claude Code en la terminal, escribe:

```
/plugin install lluvia-matrix --marketplace Athonix/lluvia-matrix
```

Responde `y` para agregar el marketplace y luego elige el alcance (user, para todas tus sesiones).

Desde la terminal normal:

```bash
claude plugin install lluvia-matrix --marketplace Athonix/lluvia-matrix
```

En la app de escritorio, donde `/plugin` no funciona: haz clic en **+** junto al cuadro de mensaje, luego en **Plugins**, después en **Add marketplace** con `Athonix/lluvia-matrix`, y al final en **Add plugin**.

Reinicia la app para que aparezca el fondo.

## Desinstalar

```bash
claude plugin disable lluvia-matrix@lluvia-matrix
```
