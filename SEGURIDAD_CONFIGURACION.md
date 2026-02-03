# Configuración de Seguridad - Ediciones Gallito

## ✅ Protecciones Implementadas

Se han implementado las siguientes medidas de seguridad críticas:

### 1. Sistema de Roles Admin
- Solo usuarios con rol "admin" pueden gestionar contenido
- Los visitantes solo pueden ver el catálogo y usar formularios públicos

### 2. Protección de API Keys
- La API key de Resend está ahora protegida en Supabase Secrets
- Ya no está expuesta en el código fuente

### 3. Rate Limiting (Anti-spam)
- **Formulario de Contacto**: Máximo 3 intentos cada 5 minutos
- **Formulario de Suscripción**: Máximo 3 intentos cada 10 minutos

### 4. Protección Contra Código Malicioso y Virus Web (NUEVO)
- **Content Security Policy (CSP)**: Bloquea scripts no autorizados
- **Headers de Seguridad HTTP**:
  - X-Content-Type-Options: Previene ataques MIME
  - X-Frame-Options: Protege contra clickjacking
  - X-XSS-Protection: Bloquea intentos de XSS
  - Permissions-Policy: Restringe acceso a cámara/micrófono/geolocalización
- **Sanitización de Inputs**: Limpia automáticamente todo texto ingresado
- **Validación Estricta**: Verifica formatos de email, nombres y mensajes
- **Detección de Patrones Sospechosos**: Bloquea contenido con código JavaScript, HTML malicioso o scripts
- **Escape de HTML**: Todo contenido se escapa antes de mostrarse
- **Protección en Frontend y Backend**: Validación doble (navegador + servidor)

## 🔧 Configuración Necesaria (Solo 1 vez)

### Paso 1: Configurar tu usuario como Admin

1. Ve a tu panel de Supabase: https://supabase.com/dashboard/project/dloohenfzmdgpqyncyxr

2. En el menú lateral, selecciona "SQL Editor"

3. Copia y pega este código (reemplaza con TU email):

```sql
UPDATE auth.users
SET raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
WHERE email = 'TU_EMAIL_AQUI@ejemplo.com';
```

4. Haz clic en "Run" (Ejecutar)

5. Cierra sesión y vuelve a iniciar sesión en tu sitio web

**¡Listo!** Ahora tienes acceso completo al panel de administración.

---

## 🎯 ¿Qué Cambió Para Ti?

### Como Admin:
- Debes iniciar sesión UNA VEZ (el navegador recuerda tu sesión)
- Una vez autenticado, puedes gestionar todo normalmente
- Solo TÚ puedes ver y modificar: libros, suscriptores, mensajes

### Para Tus Seguidores:
- **NADA CAMBIÓ**: El sitio funciona exactamente igual
- Pueden navegar, suscribirse, y contactarte sin problemas
- No notan ninguna diferencia

---

## 🛡️ Qué Está Protegido Ahora

| Acción | Requiere Admin | Público |
|--------|---------------|---------|
| Ver libros del catálogo | ❌ No | ✅ Sí |
| Suscribirse (libros gratis) | ❌ No | ✅ Sí |
| Enviar mensaje de contacto | ❌ No | ✅ Sí |
| Agregar/editar libros | ✅ Sí | ❌ No |
| Ver lista de suscriptores | ✅ Sí | ❌ No |
| Ver mensajes de contacto | ✅ Sí | ❌ No |

---

## 🚨 Qué se Bloqueó

### ❌ ANTES (Inseguro):
- Cualquiera con acceso al código podía usar tu API key de emails
- Cualquier usuario registrado podía borrar tu catálogo completo
- Sin límite de envíos en formularios (spam infinito)
- Posibilidad de inyectar código malicioso en formularios
- Sin protección contra XSS, clickjacking o MIME sniffing
- Contenido HTML sin sanitizar

### ✅ AHORA (Seguro):
- API key protegida, solo accesible desde Supabase
- Solo tú (como admin) puedes modificar contenido crítico
- Formularios limitados: 3 intentos cada 5-10 minutos
- Todo código JavaScript/HTML malicioso es bloqueado automáticamente
- Headers de seguridad protegen contra ataques comunes
- Todo input es sanitizado y validado antes de procesarse
- Detección inteligente de patrones sospechosos

---

## 📝 Notas Adicionales

- **La API key de Resend** ya está configurada automáticamente en Supabase
- **No necesitas tocar el archivo .env** para nada relacionado con seguridad
- Si necesitas agregar otros admins, repite el SQL del Paso 1 con sus emails
- Los límites de rate limiting se guardan en el navegador del usuario

---

## ⚠️ IMPORTANTE: Próximos Pasos

1. Ejecuta el SQL del Paso 1 con tu email
2. Cierra sesión e inicia sesión nuevamente
3. Verifica que puedas acceder al panel de admin
4. ¡Todo listo! Tu sitio está protegido

---

## 🛡️ Protección Contra Virus y Código Malicioso

### ¿Cómo está protegida la página?

Tu sitio web ahora tiene múltiples capas de protección contra intentos de inyectar código malicioso:

#### 1. Content Security Policy (CSP)
- Bloquea la ejecución de scripts no autorizados
- Solo permite código de fuentes confiables
- Previene ataques XSS (Cross-Site Scripting)

#### 2. Headers HTTP de Seguridad
- **X-Content-Type-Options**: Evita que el navegador interprete archivos de forma incorrecta
- **X-Frame-Options**: Impide que tu sitio se cargue dentro de frames maliciosos (clickjacking)
- **X-XSS-Protection**: Activa el filtro XSS del navegador
- **Permissions-Policy**: Bloquea acceso no autorizado a cámara, micrófono y ubicación

#### 3. Validación y Sanitización de Inputs
Todos los formularios (contacto, suscripción) tienen protección automática:
- Elimina caracteres peligrosos: `<`, `>`, `javascript:`, `onclick=`, etc.
- Valida formatos: emails, nombres, longitud de mensajes
- Detecta patrones sospechosos: `<script>`, `<iframe>`, `eval()`, etc.
- Convierte HTML especial en texto seguro

#### 4. Protección Doble (Frontend + Backend)
- **En el navegador**: Primera validación antes de enviar datos
- **En el servidor**: Segunda validación en las Edge Functions
- Si algo malicioso pasa la primera capa, es bloqueado en la segunda

### ¿Qué NO protege? (Necesitas antivirus en tu dispositivo)

La protección del sitio web NO puede prevenir:
- Virus en archivos que descargues y ejecutes manualmente
- Malware ya instalado en tu computadora o celular
- Extensiones de navegador maliciosas
- Ataques de phishing por email o mensajes externos

### Ejemplos de Bloqueos Automáticos

Si alguien intenta enviar esto en el formulario de contacto:

```
Nombre: <script>alert('hack')</script>
Mensaje: javascript:void(0)
Email: test@test.com<iframe src="evil.com">
```

El sistema automáticamente:
1. Detecta los patrones sospechosos
2. Rechaza el envío con mensaje: "Se detectó contenido no permitido"
3. No guarda nada en la base de datos
4. Registra el intento (para futuras mejoras)

### Recomendaciones de Seguridad Personal

Para máxima protección, combina las protecciones del sitio con:
1. **Antivirus actualizado** en todos tus dispositivos
2. **Navegador actualizado** (Chrome, Firefox, Safari, Edge)
3. **No hacer clic en enlaces sospechosos** en emails
4. **Contraseñas fuertes y únicas** para cada servicio
5. **Autenticación de dos factores (2FA)** cuando esté disponible

---

¿Tienes preguntas? Todo sigue funcionando igual de fácil para ti y tus visitantes.
