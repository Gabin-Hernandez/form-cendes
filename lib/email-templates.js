/**
 * Genera el email de confirmación para el usuario
 */
export function generateUserConfirmationEmail(formData) {
    const { nombre, programa, formato, fecha_inicio, niveles_educativos } = formData;

    return {
        subject: `Registro confirmado – Campaña CENDES ${programa}`,
        html: `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirmación de Registro - CENDES</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700;">¡Registro Confirmado!</h1>
              <p style="margin: 10px 0 0 0; color: #f0f0f0; font-size: 16px;">Campaña "Te veo, te creo, te escucho"</p>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="margin: 0 0 20px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Hola <strong>${nombre}</strong>,
              </p>
              
              <p style="margin: 0 0 30px 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Gracias por tu interés en formar parte de la campaña de CENDES. Hemos recibido tu registro exitosamente.
              </p>
              
              <!-- Resumen de Selección -->
              <div style="background-color: #f8f9fa; border-left: 4px solid #667eea; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                <h2 style="margin: 0 0 15px 0; color: #667eea; font-size: 18px; font-weight: 600;">📋 Resumen de tu selección</h2>
                
                <table width="100%" cellpadding="8" cellspacing="0">
                  <tr>
                    <td style="color: #666666; font-size: 14px; padding: 8px 0;"><strong>Programa:</strong></td>
                    <td style="color: #333333; font-size: 14px; padding: 8px 0;">${programa}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666; font-size: 14px; padding: 8px 0;"><strong>Formato:</strong></td>
                    <td style="color: #333333; font-size: 14px; padding: 8px 0;">${formato}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666; font-size: 14px; padding: 8px 0;"><strong>Niveles:</strong></td>
                    <td style="color: #333333; font-size: 14px; padding: 8px 0;">${niveles_educativos.join(', ')}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666; font-size: 14px; padding: 8px 0;"><strong>Fecha de inicio:</strong></td>
                    <td style="color: #333333; font-size: 14px; padding: 8px 0;">${fecha_inicio}</td>
                  </tr>
                </table>
              </div>
              
              <!-- Próximos Pasos -->
              <div style="margin-bottom: 30px;">
                <h2 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; font-weight: 600;">🎯 Próximos pasos</h2>
                <ol style="margin: 0; padding-left: 20px; color: #333333; font-size: 15px; line-height: 1.8;">
                  <li style="margin-bottom: 10px;">Nuestro equipo revisará tu solicitud en las próximas 48 horas.</li>
                  <li style="margin-bottom: 10px;">Te contactaremos para confirmar detalles y coordinar la implementación.</li>
                  <li style="margin-bottom: 10px;">Recibirás información detallada sobre el programa seleccionado.</li>
                </ol>
              </div>
              
              <!-- Contacto -->
              <div style="background-color: #fff3cd; border-radius: 4px; padding: 15px; margin-bottom: 20px;">
                <p style="margin: 0; color: #856404; font-size: 14px; line-height: 1.6;">
                  <strong>💬 ¿Tienes preguntas?</strong><br>
                  Contáctanos en cualquier momento. Estamos aquí para ayudarte.
                </p>
              </div>
              
              <p style="margin: 0; color: #333333; font-size: 16px; line-height: 1.6;">
                Gracias por ser parte del cambio.<br>
                <strong>Equipo CENDES</strong>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #e9ecef;">
              <p style="margin: 0 0 10px 0; color: #666666; font-size: 14px;">
                Campaña "Te veo, te creo, te escucho"
              </p>
              <p style="margin: 0; color: #999999; font-size: 12px;">
                Este es un correo automático, por favor no respondas a este mensaje.
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `
    };
}

/**
 * Genera el email de notificación interna para CENDES
 */
export function generateInternalNotificationEmail(formData) {
    const prioridad = formData.formato.toLowerCase().includes('sin costo') ||
        formData.formato.toLowerCase().includes('cadena') ? 'ALTA' : 'MEDIA';

    const prioridadColor = prioridad === 'ALTA' ? '#dc3545' : '#ffc107';
    const prioridadBg = prioridad === 'ALTA' ? '#fff5f5' : '#fffbf0';

    return {
        subject: `[${prioridad}] Nuevo registro - ${formData.escuela} - ${formData.programa}`,
        html: `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nuevo Registro - CENDES</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="700" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background-color: #212529; padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700;">📝 Nuevo Registro de Formulario</h1>
            </td>
          </tr>
          
          <!-- Prioridad Badge -->
          <tr>
            <td style="padding: 20px 30px 0 30px;">
              <div style="background-color: ${prioridadBg}; border-left: 4px solid ${prioridadColor}; padding: 15px; border-radius: 4px; margin-bottom: 20px;">
                <p style="margin: 0; color: ${prioridadColor}; font-size: 16px; font-weight: 700;">
                  🔔 PRIORIDAD: ${prioridad}
                </p>
              </div>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 0 30px 30px 30px;">
              
              <!-- Información de Contacto -->
              <div style="margin-bottom: 25px;">
                <h2 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; font-weight: 600; border-bottom: 2px solid #667eea; padding-bottom: 8px;">👤 Información de Contacto</h2>
                <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px;">
                  <tr>
                    <td style="color: #666666; width: 180px;"><strong>Nombre:</strong></td>
                    <td style="color: #333333;">${formData.nombre}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Cargo:</strong></td>
                    <td style="color: #333333;">${formData.cargo}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Escuela:</strong></td>
                    <td style="color: #333333;"><strong>${formData.escuela}</strong></td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Teléfono:</strong></td>
                    <td style="color: #333333;">${formData.telefono}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Email:</strong></td>
                    <td style="color: #333333;"><a href="mailto:${formData.email}" style="color: #667eea; text-decoration: none;">${formData.email}</a></td>
                  </tr>
                </table>
              </div>
              
              <!-- Datos de la Escuela -->
              <div style="margin-bottom: 25px;">
                <h2 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; font-weight: 600; border-bottom: 2px solid #667eea; padding-bottom: 8px;">🏫 Datos de la Escuela</h2>
                <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px;">
                  <tr>
                    <td style="color: #666666; width: 180px;"><strong>Ubicación:</strong></td>
                    <td style="color: #333333;">${formData.ubicacion}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Número de alumnos:</strong></td>
                    <td style="color: #333333;">${formData.alumnos}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Niveles educativos:</strong></td>
                    <td style="color: #333333;">${formData.niveles_educativos.join(', ')}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Califica Cadena:</strong></td>
                    <td style="color: #333333;">
                      <span style="display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; background-color: ${formData.califica_cadena ? '#d4edda' : '#f8d7da'}; color: ${formData.califica_cadena ? '#155724' : '#721c24'};">
                        ${formData.califica_cadena ? '✓ SÍ' : '✗ NO'}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
              
              <!-- Selección del Programa -->
              <div style="margin-bottom: 25px;">
                <h2 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; font-weight: 600; border-bottom: 2px solid #667eea; padding-bottom: 8px;">🎭 Selección del Programa</h2>
                <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px;">
                  <tr>
                    <td style="color: #666666; width: 180px;"><strong>Programa:</strong></td>
                    <td style="color: #333333;"><strong>${formData.programa}</strong></td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Formato:</strong></td>
                    <td style="color: #333333;"><strong>${formData.formato}</strong></td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Fecha de inicio:</strong></td>
                    <td style="color: #333333;">${formData.fecha_inicio}</td>
                  </tr>
                </table>
              </div>
              
              <!-- Preferencias de Contacto -->
              <div style="margin-bottom: 25px;">
                <h2 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; font-weight: 600; border-bottom: 2px solid #667eea; padding-bottom: 8px;">📞 Preferencias de Contacto</h2>
                <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px;">
                  <tr>
                    <td style="color: #666666; width: 180px;"><strong>Medio de contacto:</strong></td>
                    <td style="color: #333333;">${formData.medio_contacto || 'No especificado'}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Preferencia:</strong></td>
                    <td style="color: #333333;">${formData.preferencia_contacto || 'No especificado'}</td>
                  </tr>
                  <tr>
                    <td style="color: #666666;"><strong>Horario:</strong></td>
                    <td style="color: #333333;">${formData.horario_contacto || 'No especificado'}</td>
                  </tr>
                </table>
              </div>
              
              <!-- Comentarios -->
              ${formData.comentarios ? `
              <div style="margin-bottom: 25px;">
                <h2 style="margin: 0 0 15px 0; color: #333333; font-size: 18px; font-weight: 600; border-bottom: 2px solid #667eea; padding-bottom: 8px;">💬 Comentarios</h2>
                <div style="background-color: #f8f9fa; padding: 15px; border-radius: 4px; color: #333333; font-size: 14px; line-height: 1.6;">
                  ${formData.comentarios}
                </div>
              </div>
              ` : ''}
              
              <!-- Timestamp -->
              <div style="background-color: #e9ecef; padding: 12px; border-radius: 4px; text-align: center;">
                <p style="margin: 0; color: #666666; font-size: 13px;">
                  <strong>Fecha de registro:</strong> ${new Date().toLocaleString('es-MX', { timeZone: 'America/Mexico_City' })}
                </p>
              </div>
              
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `
    };
}
