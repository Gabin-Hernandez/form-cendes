// CENDES Business Logic - NO MODIFICAR sin autorización

// ============================================
// PROGRAMAS DISPONIBLES
// ============================================
export const PROGRAMAS = {
    CORAZONADA: {
        id: 'corazonada',
        titulo: '🎭 Corazonada',
        subtitulo: 'Prevención del abuso sexual infantil',
        descripcionCorta: 'Rosita, junto con personajes mágicos y el público, aprende a identificar lo que no está bien, a confiar en su voz y a pedir ayuda. Para niñas y niños de 3 a 11 años.',
        caracteristicas: [
            '60 minutos de función',
            'Incluye capacitación a docentes y familias',
            'Incluye libro de actividades para trabajar en casa y aula',
            'Incluye Insignia "Escuela Protectora" (70% participación de toda la comunidad)'
        ],
        niveles: ['Preescolar', 'Primaria']
    },
    PRIMERA_LLAMADA: {
        id: 'primera-llamada',
        titulo: '🎭 Primera Llamada',
        subtitulo: 'Violencia sexual en la adolescencia y embarazo adolescente',
        descripcionCorta: 'Cuatro adolescentes preparan una obra sobre amor, libertad y respeto. Pero no quieren actuar: quieren contar su verdad. Un espacio de catarsis y acompañamiento. Para adolescentes desde 10 años.',
        caracteristicas: [
            '60 minutos de función',
            'Incluye capacitación a docentes y familias',
            'Incluye libro de actividades para trabajar en casa y aula',
            'Incluye Insignia "Escuela Protectora" (70% participación de toda la comunidad)'
        ],
        niveles: ['Secundaria']
    },
    SEGUNDA_LLAMADA: {
        id: 'segunda-llamada',
        titulo: '🎭 Segunda Llamada',
        subtitulo: 'Acoso sexual cibernético (grooming)',
        descripcionCorta: 'Maya conoce en redes a alguien aparentemente divertido. La obra expone cómo opera el grooming y visibiliza señales de alerta que suelen pasar desapercibidas. Para adolescentes desde 10 años.',
        caracteristicas: [
            '60 minutos de función',
            'Disponible en teatro, monólogo y cine',
            'Incluye libro de actividades para trabajar en casa y aula',
            'Incluye Insignia "Escuela Protectora" (70% participación de toda la comunidad)'
        ],
        niveles: ['Secundaria', 'Preparatoria']
    },
    TERCERA_LLAMADA: {
        id: 'tercera-llamada',
        titulo: '🎤 Tercera Llamada',
        subtitulo: 'Bullying sexual entre pares',
        descripcionCorta: 'Roberto comparte su experiencia de bullying en la adolescencia. Aborda violencia sexual entre pares, el rol de los testigos y el poder transformador de usar la voz. Para adolescentes desde 10 años.',
        caracteristicas: [
            '50 minutos de monólogo',
            'Disponible en monólogo',
            'Incluye capacitación a docentes y familias',
            'Incluye libro de actividades para trabajar en casa y aula',
            'Incluye Insignia "Escuela Protectora" (70% participación de toda la comunidad)'
        ],
        niveles: ['Secundaria']
    },
    EL_REFLEJO_DE_TODAS: {
        id: 'el-reflejo-de-todas',
        titulo: '🎭 El Reflejo de Todas',
        subtitulo: 'Violencia de género y violencia en el noviazgo',
        descripcionCorta: 'Alma recorre su vida enfrentando las huellas de una violencia silenciosa. Desmonta las falsas promesas del amor idealizado y distingue entre amor real y destrucción. Para adolescentes desde 13 años.',
        caracteristicas: [
            '60 minutos de función',
            'Disponible en teatro y monólogo',
            'Confronta mitos del amor romántico'
        ],
        niveles: ['Preparatoria']
    }
};

// ============================================
// FORMATOS DISPONIBLES
// ============================================
export const FORMATOS = {
    // CDMX + Califica Cadena
    CDMX_CADENA: [
        {
            id: 'sin-costo',
            nombre: 'SIN COSTO',
            descripcion: 'Modelo Cadena de Protección',
            costo: '$0',
            nota: '*Modelo Cadena de Protección: CENDES realiza la recaudación mediante donativos voluntarios. Tu escuela NO recibe ni gestiona dinero.',
            prioridad: 'alta'
        },
        {
            id: 'teatro-150',
            nombre: 'Teatro',
            descripcion: 'Función presencial',
            costo: '$150 por alumno',
            prioridad: 'media'
        },
        {
            id: 'monologo-100',
            nombre: 'Monólogo',
            descripcion: 'Función presencial',
            costo: '$100 por alumno',
            prioridad: 'media'
        },
        {
            id: 'cine-50',
            nombre: 'Cine',
            descripcion: 'Proyección',
            costo: '$50 por alumno',
            prioridad: 'media'
        }
    ],

    // CDMX sin Cadena
    CDMX_SIN_CADENA: [
        {
            id: 'teatro-150',
            nombre: 'Teatro',
            descripcion: 'Función presencial',
            costo: '$150 por alumno',
            prioridad: 'media'
        },
        {
            id: 'monologo-100',
            nombre: 'Monólogo',
            descripcion: 'Función presencial',
            costo: '$100 por alumno',
            prioridad: 'media'
        },
        {
            id: 'cine-50',
            nombre: 'Cine',
            descripcion: 'Proyección',
            costo: '$50 por alumno',
            prioridad: 'media'
        }
    ],

    // Zona Conurbada + Califica Cadena
    CONURBADA_CADENA: [
        {
            id: 'cadena-500',
            nombre: 'Cadena de Protección',
            descripcion: 'Con apoyo de $500 para gasolina',
            costo: '$500 apoyo gasolina',
            nota: '*Como tu escuela está en zona conurbada, calificas para Cadena de Protección con un apoyo de $500 para gasolina del equipo. CENDES realiza la recaudación, tu escuela NO gestiona dinero.',
            prioridad: 'alta'
        },
        {
            id: 'teatro-150-gas',
            nombre: 'Teatro',
            descripcion: 'Función presencial + gasolina',
            costo: '$150 por alumno + gasolina',
            prioridad: 'media'
        },
        {
            id: 'monologo-100-gas',
            nombre: 'Monólogo',
            descripcion: 'Función presencial + gasolina',
            costo: '$100 por alumno + gasolina',
            prioridad: 'media'
        },
        {
            id: 'cine-50-gas',
            nombre: 'Cine',
            descripcion: 'Proyección + gasolina',
            costo: '$50 por alumno + gasolina',
            prioridad: 'media'
        }
    ],

    // Zona Conurbada sin Cadena
    CONURBADA_SIN_CADENA: [
        {
            id: 'teatro-150-gas',
            nombre: 'Teatro',
            descripcion: 'Función presencial + gasolina',
            costo: '$150 por alumno + gasolina',
            prioridad: 'media'
        },
        {
            id: 'monologo-100-gas',
            nombre: 'Monólogo',
            descripcion: 'Función presencial + gasolina',
            costo: '$100 por alumno + gasolina',
            prioridad: 'media'
        },
        {
            id: 'cine-50-gas',
            nombre: 'Cine',
            descripcion: 'Proyección + gasolina',
            costo: '$50 por alumno + gasolina',
            prioridad: 'media'
        }
    ],

    // Otro Estado
    OTRO_ESTADO: [
        {
            id: 'teatro-viaticos',
            nombre: 'Teatro',
            descripcion: 'Función presencial + viáticos',
            costo: '$150 por alumno + viáticos',
            nota: 'Los viáticos incluyen transporte, hospedaje y alimentación del equipo. Se cotiza según distancia.',
            prioridad: 'media'
        },
        {
            id: 'monologo-viaticos',
            nombre: 'Monólogo',
            descripcion: 'Función presencial + viáticos',
            costo: '$100 por alumno + viáticos',
            nota: 'Los viáticos incluyen transporte, hospedaje y alimentación del equipo. Se cotiza según distancia.',
            prioridad: 'media'
        },
        {
            id: 'cine-viaticos',
            nombre: 'Cine',
            descripcion: 'Proyección + viáticos',
            costo: '$50 por alumno + viáticos',
            nota: 'Los viáticos incluyen transporte, hospedaje y alimentación del equipo. Se cotiza según distancia.',
            prioridad: 'media'
        }
    ]
};

// ============================================
// LÓGICA DE NEGOCIO
// ============================================

/**
 * Calcula si la escuela califica para Cadena de Protección
 * @param {string} ubicacion - "CDMX" | "Zona Conurbada" | "Otro estado"
 * @param {string} alumnos - "Menos de 150" | "150-300" | "Más de 300"
 * @returns {boolean}
 */
export function calculateCalificaCadena(ubicacion, alumnos) {
    const ubicacionCalifica = ubicacion === 'CDMX' || ubicacion === 'Zona Conurbada';
    const alumnosCalifica = alumnos === '150-300' || alumnos === 'Más de 300';
    return ubicacionCalifica && alumnosCalifica;
}

/**
 * Obtiene programas disponibles según niveles educativos seleccionados
 * @param {string[]} niveles - Array de niveles: ["Preescolar", "Primaria", etc.]
 * @returns {Object[]} Array de programas disponibles
 */
export function getAvailablePrograms(niveles) {
    if (!niveles || niveles.length === 0) return [];

    return Object.values(PROGRAMAS).filter(programa => {
        return programa.niveles.some(nivel => niveles.includes(nivel));
    });
}

/**
 * Obtiene formatos disponibles según ubicación y calificación de cadena
 * @param {string} ubicacion - "CDMX" | "Zona Conurbada" | "Otro estado"
 * @param {boolean} calificaCadena
 * @returns {Object[]} Array de formatos disponibles
 */
export function getAvailableFormats(ubicacion, calificaCadena) {
    if (ubicacion === 'CDMX') {
        return calificaCadena ? FORMATOS.CDMX_CADENA : FORMATOS.CDMX_SIN_CADENA;
    } else if (ubicacion === 'Zona Conurbada') {
        return calificaCadena ? FORMATOS.CONURBADA_CADENA : FORMATOS.CONURBADA_SIN_CADENA;
    } else {
        return FORMATOS.OTRO_ESTADO;
    }
}

/**
 * Obtiene la prioridad del email según el formato seleccionado
 * @param {string} formatoId
 * @returns {string} "alta" | "media"
 */
export function getEmailPriority(formatoId) {
    const formatosSinCosto = ['sin-costo', 'cadena-500'];
    return formatosSinCosto.includes(formatoId) ? 'alta' : 'media';
}
