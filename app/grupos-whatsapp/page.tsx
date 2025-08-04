import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Users, Clock } from "lucide-react"

export default function GruposWhatsAppPage() {
  const grupos = [
    {
      nombre: "Emprendedores SUD",
      descripcion: "Grupo para compartir ideas de negocio y experiencias empresariales",
      miembros: 245,
      categoria: "Emprendimiento",
      activo: true,
    },
    {
      nombre: "Búsqueda de Empleo",
      descripcion: "Ofertas laborales y consejos para encontrar trabajo",
      miembros: 189,
      categoria: "Empleo",
      activo: true,
    },
    {
      nombre: "Capacitación Profesional",
      descripcion: "Cursos, talleres y oportunidades de desarrollo",
      miembros: 156,
      categoria: "Educación",
      activo: true,
    },
    {
      nombre: "English Connect",
      descripcion: "Práctica de inglés y recursos para el aprendizaje",
      miembros: 98,
      categoria: "Idiomas",
      activo: true,
    },
    {
      nombre: "Líderes y Mentores",
      descripcion: "Espacio para líderes que apoyan el programa",
      miembros: 45,
      categoria: "Liderazgo",
      activo: true,
    },
    {
      nombre: "Recursos Financieros",
      descripcion: "Educación financiera y manejo del dinero",
      miembros: 134,
      categoria: "Finanzas",
      activo: true,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2">Grupos por WhatsApp</h1>
        <p className="text-lg">
          Únete a nuestros grupos de apoyo y networking para conectar con personas que comparten tus objetivos
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {grupos.map((grupo, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <MessageCircle className="h-6 w-6 text-green-600" />
                <Badge variant={grupo.activo ? "default" : "secondary"}>{grupo.activo ? "Activo" : "Inactivo"}</Badge>
              </div>
              <CardTitle className="text-lg">{grupo.nombre}</CardTitle>
              <CardDescription>{grupo.descripcion}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="h-4 w-4" />
                  {grupo.miembros} miembros
                </div>
                <Badge variant="outline">{grupo.categoria}</Badge>
              </div>
              <Button className="w-full bg-green-600 hover:bg-green-700">Unirse al grupo</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-blue-50 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-3">Normas de los Grupos</h2>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
            Mantén un ambiente respetuoso y profesional
          </li>
          <li className="flex items-start gap-2">
            <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
            Comparte contenido relevante al tema del grupo
          </li>
          <li className="flex items-start gap-2">
            <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
            Evita el spam y mensajes promocionales no autorizados
          </li>
          <li className="flex items-start gap-2">
            <Clock className="h-4 w-4 text-blue-600 mt-0.5" />
            Ayuda y apoya a otros miembros de la comunidad
          </li>
        </ul>
      </div>
    </div>
  )
}
