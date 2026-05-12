import { createClient } from '@supabase/supabase-js'

// URL de tu proyecto Supabase
const supabaseUrl = 'https://lixmzeaaniozucriktzd.supabase.co'

// Tu anon public key (sin saltos de línea)
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxpeG16ZWFhbmlvenVjcmlrdHpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2MDk0NDEsImV4cCI6MjA5NDE4NTQ0MX0.gyrheQFmvTt_qI8KXhmZG2zNroQ0xf77CN0QHYcoIVE'

// Crear cliente Supabase
const supabase = createClient(supabaseUrl, supabaseKey)

// Función para obtener datos de la tabla Estudiantes
async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('Estudiantes')
    .select('*')

  if (error) {
    console.error('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

// Ejecutar la función
obtenerEstudiantes()
