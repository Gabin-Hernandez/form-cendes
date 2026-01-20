import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { query } from '@/lib/db';
import { generateUserConfirmationEmail, generateInternalNotificationEmail } from '@/lib/email-templates';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
    try {
        const formData = await request.json();

        // Validación básica
        if (!formData.nombre || !formData.email || !formData.escuela || !formData.programa) {
            return NextResponse.json(
                { error: 'Faltan campos requeridos' },
                { status: 400 }
            );
        }

        if (!formData.aceptoPrivacidad) {
            return NextResponse.json(
                { error: 'Debes aceptar el aviso de privacidad' },
                { status: 400 }
            );
        }

        // Preparar datos para la base de datos
        const dbData = {
            ubicacion: formData.ubicacion,
            alumnos: formData.alumnos,
            califica_cadena: formData.calificaCadena ? 1 : 0,
            niveles_educativos: JSON.stringify(formData.niveles),
            programa: formData.programa,
            formato: formData.formato,
            fecha_inicio: formData.fecha,
            nombre: formData.nombre,
            cargo: formData.cargo,
            escuela: formData.escuela,
            telefono: formData.telefono,
            email: formData.email,
            medio_contacto: formData.medioContacto || null,
            preferencia_contacto: formData.preferenciaContacto || null,
            horario_contacto: formData.horarioContacto || null,
            comentarios: formData.comentarios || null,
            acepto_privacidad: 1
        };

        // Insertar en la base de datos
        const sql = `
      INSERT INTO form_submissions (
        ubicacion, alumnos, califica_cadena, niveles_educativos,
        programa, formato, fecha_inicio,
        nombre, cargo, escuela, telefono, email,
        medio_contacto, preferencia_contacto, horario_contacto, comentarios,
        acepto_privacidad
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

        const values = [
            dbData.ubicacion,
            dbData.alumnos,
            dbData.califica_cadena,
            dbData.niveles_educativos,
            dbData.programa,
            dbData.formato,
            dbData.fecha_inicio,
            dbData.nombre,
            dbData.cargo,
            dbData.escuela,
            dbData.telefono,
            dbData.email,
            dbData.medio_contacto,
            dbData.preferencia_contacto,
            dbData.horario_contacto,
            dbData.comentarios,
            dbData.acepto_privacidad
        ];

        const result = await query(sql, values);

        // Preparar datos para emails
        const emailData = {
            ...formData,
            niveles_educativos: formData.niveles,
            fecha_inicio: formData.fecha
        };

        // Enviar email de confirmación al usuario
        const userEmail = generateUserConfirmationEmail(emailData);
        await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL || 'CENDES <noreply@cendes.com>',
            to: formData.email,
            subject: userEmail.subject,
            html: userEmail.html
        });

        // Enviar email de notificación interna
        const internalEmail = generateInternalNotificationEmail(emailData);
        await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL || 'CENDES <noreply@cendes.com>',
            to: process.env.CENDES_NOTIFICATION_EMAIL,
            subject: internalEmail.subject,
            html: internalEmail.html
        });

        return NextResponse.json({
            success: true,
            message: 'Registro completado exitosamente',
            id: result.insertId
        });

    } catch (error) {
        console.error('Error en registro:', error);
        return NextResponse.json(
            { error: 'Error al procesar el registro', details: error.message },
            { status: 500 }
        );
    }
}
