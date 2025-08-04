import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Users, Award } from "lucide-react"

export default function ProgramasEducativosPage() {
  const programas = [
    {
      titulo: "Habilidades Digitales Básicas",
      descripcion: "Aprende a usar herramientas digitales esenciales para el trabajo moderno",
      duracion: "4 semanas",
      modalidad: "Virtual",
      nivel: "Principiante",
      participantes: 25,
      disponible: true,
    },
    {
      titulo: "Gestión Financiera Personal",
      descripcion: "Maneja tus finanzas personales y familiares de manera efectiva",
      duracion: "6 semanas",
      modalidad: "Híbrido",
      nivel: "Intermedio",
      participantes: 20,
      disponible: true,
    },
    {
      titulo: "Comunicación Efectiva",
      descripcion: "Desarrolla habilidades de comunicación para el ámbito profesional",
      duracion: "3 semanas",
      modalidad: "Presencial",
      nivel: "Todos los niveles",
      participantes: 15,
      disponible: false,
    },
    {
      titulo: "Liderazgo y Trabajo en Equipo",
      descripcion: "Fortalece tus habilidades de liderazgo y colaboración",
      duracion: "8 semanas",
      modalidad: "Virtual",
      nivel: "Intermedio",
      participantes: 18,
      disponible: true,
    },
    {
      titulo: "Preparación para Entrevistas",
      descripcion: "Técnicas y estrategias para destacar en entrevistas laborales",
      duracion: "2 semanas",
      modalidad: "Virtual",
      nivel: "Todos los niveles",
      participantes: 30,
      disponible: true,
    },
    {
      titulo: "Certificación en Oficios",
      descripcion: "Programas de certificación en diversos oficios técnicos",
      duracion: "12 semanas",
      modalidad: "Presencial",
      nivel: "Principiante",
      participantes: 12,
      disponible: true,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2">Programas Educativos</h1>
        <p className="text-lg">Desarrolla nuevas habilidades y competencias para mejorar tus oportunidades laborales</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {programas.map((programa, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <BookOpen className="h-6 w-6 text-purple-600" />
                <Badge variant={programa.disponible ? "default" : "secondary"}>
                  {programa.disponible ? "Disponible" : "Próximamente"}
                </Badge>
              </div>
              <CardTitle className="text-lg">{programa.titulo}</CardTitle>
              <CardDescription>{programa.descripcion}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-gray-500" />
                    {programa.duracion}
                  </div>
                  <Badge variant="outline">{programa.modalidad}</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-gray-500" />
                    {programa.participantes} cupos
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="h-4 w-4 text-gray-500" />
                    {programa.nivel}
                  </div>
                </div>
                <Button
                  className="w-full"
                  disabled={!programa.disponible}
                  variant={programa.disponible ? "default" : "secondary"}
                >
                  {programa.disponible ? "Inscribirse" : "Notificarme"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-yellow-50 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-3">Beneficios de Nuestros Programas</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <Award className="h-4 w-4 text-yellow-600 mt-0.5" />
              Certificados reconocidos por la industria
            </li>
            <li className="flex items-start gap-2">
              <Award className="h-4 w-4 text-yellow-600 mt-0.5" />
              Instructores con experiencia profesional
            </li>
            <li className="flex items-start gap-2">
              <Award className="h-4 w-4 text-yellow-600 mt-0.5" />
              Materiales de estudio incluidos
            </li>
          </ul>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <Award className="h-4 w-4 text-yellow-600 mt-0.5" />
              Seguimiento personalizado
            </li>
            <li className="flex items-start gap-2">
              <Award className="h-4 w-4 text-yellow-600 mt-0.5" />
              Red de contactos profesionales
            </li>
            <li className="flex items-start gap-2">
              <Award className="h-4 w-4 text-yellow-600 mt-0.5" />
              Apoyo en búsqueda de empleo
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
