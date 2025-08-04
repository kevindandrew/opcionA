import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, BookOpen, Briefcase, Building, MessageCircle, Play } from "lucide-react"

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8">
        <h1 className="text-4xl font-bold mb-4">Centro de Bienestar y Autosuficiencia</h1>
        <p className="text-xl mb-6">
          Fortaleciendo comunidades a través de la educación, el empleo y el desarrollo personal
        </p>
        <Button variant="secondary" size="lg">
          Comenzar tu camino
        </Button>
      </div>

      {/* Main Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <Users className="h-8 w-8 text-blue-600 mb-2" />
            <CardTitle>Grupos por WhatsApp</CardTitle>
            <CardDescription>Únete a nuestros grupos de apoyo y networking</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Ver grupos disponibles
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <BookOpen className="h-8 w-8 text-green-600 mb-2" />
            <CardTitle>Programas Educativos</CardTitle>
            <CardDescription>Cursos y talleres para tu desarrollo profesional</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Explorar programas
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <Briefcase className="h-8 w-8 text-purple-600 mb-2" />
            <CardTitle>Programas de Autoempleo</CardTitle>
            <CardDescription>Herramientas para crear tu propio negocio</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Iniciar mi negocio
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <Building className="h-8 w-8 text-orange-600 mb-2" />
            <CardTitle>Servicios de Empleo</CardTitle>
            <CardDescription>Encuentra oportunidades laborales</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Buscar empleos
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <MessageCircle className="h-8 w-8 text-red-600 mb-2" />
            <CardTitle>FUNVAL</CardTitle>
            <CardDescription>Fundación para el desarrollo integral</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Conocer más
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <Play className="h-8 w-8 text-blue-600 mb-2" />
            <CardTitle>Canal de YouTube</CardTitle>
            <CardDescription>Videos educativos y recursos multimedia</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Ver videos
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Nuestro Impacto</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-3xl font-bold text-blue-600">500+</div>
            <div className="text-sm text-gray-600">Personas capacitadas</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-600">150+</div>
            <div className="text-sm text-gray-600">Empleos conseguidos</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-600">80+</div>
            <div className="text-sm text-gray-600">Negocios creados</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-600">25+</div>
            <div className="text-sm text-gray-600">Programas activos</div>
          </div>
        </div>
      </div>
    </div>
  )
}
