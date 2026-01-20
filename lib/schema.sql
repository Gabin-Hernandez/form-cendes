-- CENDES Form Submissions Table
CREATE TABLE IF NOT EXISTS form_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  
  -- Location & Qualification
  ubicacion VARCHAR(50) NOT NULL,
  alumnos VARCHAR(50) NOT NULL,
  califica_cadena BOOLEAN NOT NULL,
  
  -- Educational Levels (JSON array)
  niveles_educativos JSON NOT NULL,
  
  -- Selections
  programa VARCHAR(100) NOT NULL,
  formato VARCHAR(100) NOT NULL,
  fecha_inicio VARCHAR(50) NOT NULL,
  
  -- Contact Information
  nombre VARCHAR(100) NOT NULL,
  cargo VARCHAR(100) NOT NULL,
  escuela VARCHAR(200) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  email VARCHAR(100) NOT NULL,
  medio_contacto VARCHAR(100),
  preferencia_contacto VARCHAR(50),
  horario_contacto VARCHAR(50),
  comentarios TEXT,
  
  -- Metadata
  acepto_privacidad BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_email (email),
  INDEX idx_created_at (created_at),
  INDEX idx_califica_cadena (califica_cadena)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
