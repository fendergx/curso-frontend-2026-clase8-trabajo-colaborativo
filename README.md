# Curso Frontend 2026 - Clase 8: Trabajo colaborativo

Este proyecto sirve para practicar un flujo de trabajo colaborativo con Git y GitHub: ramas, commits, Pull Requests, revisiones y fusión de cambios.

## Contenido del repositorio

- `Guia practica 08.pdf`: guía de práctica completa (propósito, procedimiento, evidencias y preguntas de reflexión).
- `README.md`: este resumen.

## Objetivo

Aplicar un flujo de trabajo en equipo para proponer, revisar y fusionar cambios en un repositorio de GitHub. Cada integrante trabaja en una rama independiente y otro integrante revisa la propuesta antes de integrarla.

## Caso práctico

Crear una aplicación de **inicio de sesión** (página web sencilla). Se usa la Mock API `https://dummyjson.com/docs/users`.

Datos a considerar para registrar usuarios: `first name`, `last name`, `email`, `phone`, `username`, `password` y `birthdate`.

### Roles

| Rol | Responsabilidad |
|---|---|
| Responsable del repositorio | Crear el repositorio, invitar al equipo, revisar y fusionar los PR |
| Colaborador A | Formulario de inicio de sesión (signin) |
| Colaborador B | Formulario de registro (signup) |
| Responsable / otro integrante | Formulario de *forgot password* y estilos CSS |

## Flujo de trabajo

1. **Preparar el repositorio.** El responsable lo crea en GitHub, lo inicializa con `README.md` (y `.gitignore` si corresponde) e invita a los colaboradores.
2. **Clonar.** Cada integrante ejecuta `git clone <url>` y verifica con `git status` y `git branch`.
3. **Crear una rama por tarea.** Actualizar la rama principal y crear la propia:
   ```bash
   git switch main
   git pull origin main
   git switch -c feature/formulario-signin
   ```
4. **Hacer cambios y commits.** Revisar con `git status`, agregar los archivos y confirmar con un mensaje claro:
   ```bash
   git add index.html
   git commit -m "Agregar estructura del formulario de login"
   ```
5. **Publicar la rama.**
   ```bash
   git push -u origin feature/formulario-signin
   ```
6. **Abrir el Pull Request.** En GitHub: *Pull requests* → *New pull request*. Base: `main`; compare: la rama de trabajo. Escribir un título claro y una descripción con objetivo, cambios realizados y pruebas ejecutadas.
7. **Revisar.** El responsable o un revisor lee la descripción, revisa *Files changed*, deja comentarios concretos y aprueba o solicita cambios.
8. **Corregir si hace falta.** El autor hace nuevos commits en la misma rama y ejecuta `git push`; el Pull Request se actualiza solo.
9. **Fusionar.** Cuando la revisión esté completa, se usa *Merge pull request* → *Confirm merge*.
10. **Actualizar la copia local.** Después de fusionar:
    ```bash
    git switch main
    git pull origin main
    ```

### Convención de nombres de ramas

- `feature/` para nuevas funcionalidades.
- `fix/` para correcciones.
- `docs/` para documentación.

Los nombres deben ser breves y representar una sola tarea.

## Entregables

- URL del repositorio compartido.
- Listado de ramas creadas.
- Historial de commits con mensajes descriptivos.
- Captura o enlace de cada Pull Request.
- Evidencia de revisión (comentarios, aprobación o solicitud de cambios).
- Evidencia de los Pull Requests fusionados en `main`.
- Página final funcionando en GitHub Pages.

## Buenas prácticas

- No compartir contraseñas ni tokens de acceso.
- No incluir credenciales, claves privadas ni datos personales en el repositorio.
- No aprobar un Pull Request sin revisar las diferencias.
- Mantener los cambios pequeños y relacionados con la tarea asignada.
- Ante conflictos, detener la integración, revisar las diferencias y acordar con el equipo la versión correcta.

## Preguntas de reflexión

1. ¿Por qué es conveniente trabajar en ramas separadas en lugar de modificar directamente `main`?
2. ¿Qué diferencia existe entre crear un commit y crear un Pull Request?
3. ¿Qué información debe incluir una buena descripción de Pull Request?
4. ¿Qué responsabilidad tiene el revisor antes de aprobar una integración?
5. ¿Qué sucede si el autor realiza nuevos commits después de abrir un Pull Request?
6. ¿Por qué no se recomienda fusionar cambios que no han sido revisados o probados?
