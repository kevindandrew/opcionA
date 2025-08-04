import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, Target, Award, Calendar, MapPin } from "lucide-react"

export default function FunvalPage() {
  const programas = [
    {
      nombre: "Desarrollo Comunitario",
      descripcion: "Fortalecimiento de comunidades a través de proyectos integrales",
      beneficiarios: 500,
      estado: "Activo",
    },
    {
      nombre: "Educación Integral",
      descripcion: "Programas educativos para niños y jóvenes en situación vulnerable",
      beneficiarios: 300,
      estado: "Activo",
    },
    {
      nombre: "Salud Preventiva",
      descripcion: "Campañas de salud y bienestar para familias",
      beneficiarios: 200,
      estado: "En desarrollo",
    },
    {
      nombre: "Microfinanzas",
      descripcion: "Apoyo financiero para emprendimientos familiares",
      beneficiarios: 150,
      estado: "Activo",
    },
  ]

  const eventos = [
    {
      titulo: "Feria de Emprendimiento",
      fecha: "15 de Febrero, 2024",
      ubicacion: "Centro Comunitario",
      descripcion: "Exposición de proyectos y negocios locales",
    },
    {
      titulo: "Taller de Liderazgo Juvenil",
      fecha: "22 de Febrero, 2024",
      ubicacion: "Auditorio Principal",
      descripcion: "Desarrollo de habilidades de liderazgo en jóvenes",
    },
    {
      titulo: "Campaña de Salud Familiar",
      fecha: "1 de Marzo, 2024",
      ubicacion: "Plaza Central",
      descripcion: "Chequeos médicos gratuitos y educación en salud",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2">FUNVAL</h1>
        <h2 className="text-xl mb-3">Fundación para el Desarrollo Integral</h2>
        <p className="text-lg">Trabajamos por el bienestar y desarrollo sostenible de nuestras comunidades</p>
      </div>

      {/* Misión y Visión */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-blue-50">
          <CardHeader>
            <Target className="h-8 w-8 text-blue-600 mb-2" />
            <CardTitle>Nuestra Misión</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              Promover el desarrollo integral de las comunidades a través de programas educativos, de salud, económicos
              y sociales que fortalezcan las capacidades locales y mejoren la calidad de vida de las familias.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-green-50">
          <CardHeader>
            <Heart className="h-8 w-8 text-green-600 mb-2" />
            <CardTitle>Nuestra Visión</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              Ser una organización líder en el desarrollo comunitario, reconocida por su impacto positivo en la
              transformación social y el empoderamiento de las comunidades más necesitadas.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Programas Activos */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Nuestros Programas</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {programas.map((programa, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Users className="h-6 w-6 text-red-600" />
                  <Badge variant={programa.estado === "Activo" ? "default" : "secondary"}>{programa.estado}</Badge>
                </div>
                <CardTitle className="text-lg">{programa.nombre}</CardTitle>
                <CardDescription>{programa.descripcion}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{programa.beneficiarios} beneficiarios</span>
                  <Button variant="outline" size="sm">
                    Más información
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Próximos Eventos */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Próximos Eventos</h2>
        <div className="space-y-4">
          {eventos.map((evento, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{evento.titulo}</h3>
                    <p className="text-sm text-gray-600 mb-3">{evento.descripcion}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {evento.fecha}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {evento.ubicacion}
                      </div>
                    </div>
                  </div>
                  <Button>Participar</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Estadísticas de Impacto */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Nuestro Impacto</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-3xl font-bold text-red-600">1,200+</div>
            <div className="text-sm text-gray-600">Beneficiarios directos</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-blue-600">25</div>
            <div className="text-sm text-gray-600">Comunidades atendidas</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600">50+</div>
            <div className="text-sm text-gray-600">Proyectos ejecutados</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-600">8</div>
            <div className="text-sm text-gray-600">Años de experiencia</div>
          </div>
        </div>
      </div>

      {/* Cómo Ayudar */}
      <Card className="bg-yellow-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-6 w-6 text-yellow-600" />
            ¿Cómo puedes ayudar?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
              <Heart className="h-6 w-6" />
              <span className="text-sm">Hacer una donación</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
              <Users className="h-6 w-6" />
              <span className="text-sm">Ser voluntario</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
              <Target className="h-6 w-6" />
              <span className="text-sm">Patrocinar un programa</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
