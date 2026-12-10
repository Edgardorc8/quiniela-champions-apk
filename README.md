# Quiniela Champions 26-27 — App Móvil (Android APK + iOS)

Proyecto móvil separado construido con **Capacitor 7** sobre el núcleo seguro en producción (`https://quiniela-champions-26-27.vercel.app`).

## 1. Cómo instalar en iPhone (iOS) — ¡Ya funciona hoy, $0!
No hace falta App Store ni cuenta Apple Developer:
1. Abre **Safari** en el iPhone y entra a `https://quiniela-champions-26-27.vercel.app`.
2. Toca el botón **Compartir** (cuadrado con flecha hacia arriba).
3. Elige **Añadir a pantalla de inicio**.
4. Queda instalada con el **logo oficial de la Champions**, barra inferior estilo app deportiva y pantalla completa sin barras de Safari.

## 2. Cómo generar el `.APK` para Android (sin instalar Android Studio en tu PC)
1. Crea un repositorio en GitHub y sube el contenido de esta carpeta `quiniela-mobile/`.
2. Ve a la pestaña **Actions** en GitHub → selecciona **Compilar APK Android (Quiniela Champions 26-27)** → haz clic en **Run workflow**.
3. En ~2 minutos te aparece el archivo descargable **`QuinielaChampions26-27.apk`** listo para pasar por WhatsApp e instalar en cualquier teléfono Android.

## 3. Si prefieres compilar el `.APK` localmente en tu PC (opcional)
Si instalas **Android Studio** (que incluye Java JDK + Android SDK):
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
En Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

## Seguridad
- Este APK **NO contiene ninguna clave privada** ni acceso de escritura.
- Toda la inmutabilidad de los 1,728 pronósticos sigue protegida por PostgreSQL (RLS + Trigger de bloqueo) y los resultados en vivo vienen exclusivamente del backend oficial.
