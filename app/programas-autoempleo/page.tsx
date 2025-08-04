import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, TrendingUp, DollarSign, Target } from "lucide-react"

export default function ProgramasAutoempleoPage() {
  const programas = [
    {
      titulo: "Emprendimiento desde Cero",
      descripcion: "Aprende los fundamentos para crear tu propio negocio",
      etapas: ["Idea de negocio", "Plan de negocio", "Financiamiento", "Lanzamiento"],
      inversion: "Baja",
      tiempo: "3 meses",
      disponible: true,
    },
    {
      titulo: "Negocios Digitales",
      descripcion: "Crea un negocio online aprovechando las herramientas digitales",
      etapas: ["Marketing digital", "E-commerce", "Redes sociales", "Monetización"],
      inversion: "Media",
      tiempo: "4 meses",
      disponible: true,
    },
    {
      titulo: "Servicios Profesionales",
      descripcion: "Convierte tus habilidades en un negocio de servicios",
      etapas: ["Identificar habilidades", "Crear portafolio", "Conseguir clientes", "Escalar"],
      inversion: "Baja",
      tiempo: "2 meses",
      disponible: true,
    },
    {
      titulo: "Microcréditos y Financiamiento",
      descripcion: "Accede a opciones de financiamiento para tu emprendimiento",
      etapas: ["Evaluación crediticia", "Solicitud", "Aprobación", "Seguimiento"],
      inversion: "Variable",
      tiempo: "1 mes",
      disponible: false,
    },
  ]

  const testimonios = [
    {
      nombre: "María González",
      negocio: "Repostería artesanal",
      testimonio: "Gracias al programa pude convertir mi pasión por la repostería en un negocio rentable.",
    },
    {
      nombre: "Carlos Rodríguez",
      negocio: "Servicios de diseño gráfico",
      testimonio: "Aprendí a valorar mi trabajo y conseguir clientes que pagan lo justo por mis servicios.",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2">Programas de Autoempleo</h1>
        <p className="text-lg">Convierte tus ideas en negocios rentables con nuestro apoyo integral</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {programas.map((programa, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Lightbulb className="h-6 w-6 text-orange-600" />
                <Badge variant={programa.disponible ? "default" : "secondary"}>
                  {programa.disponible ? "Disponible" : "Próximamente"}
                </Badge>
              </div>
              <CardTitle className="text-lg">{programa.titulo}</CardTitle>
              <CardDescription>{programa.descripcion}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4 text-gray-500" />
                    Inversión {programa.inversion}
                  </div>
                  <div className="flex items-center gap-1">
                    <Target className="h-4 w-4 text-gray-500" />
                    {programa.tiempo}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Etapas del programa:</h4>
                  <div className="flex flex-wrap gap-1">
                    {programa.etapas.map((etapa, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {etapa}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button
                  className="w-full"
                  disabled={!programa.disponible}
                  variant={programa.disponible ? "default" : "secondary"}
                >
                  {programa.disponible ? "Comenzar programa" : "Notificarme"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-green-50 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Historias de Éxito</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {testimonios.map((testimonio, index) => (
            <Card key={index} className="border-green-200">
              <CardContent className="pt-4">
                <p className="text-sm italic mb-3">"{testimonio.testimonio}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">{testimonio.nombre}</p>
                    <p className="text-xs text-gray-600">{testimonio.negocio}</p>
                  </div>
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-3">Recursos Adicionales</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
            <Lightbulb className="h-6 w-6" />
            <span className="text-sm">Generador de Ideas</span>
          </Button>
          <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
            <DollarSign className="h-6 w-6" />
            <span className="text-sm">Calculadora de Costos</span>
          </Button>
          <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
            <Target className="h-6 w-6" />
            <span className="text-sm">Plan de Negocio</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
