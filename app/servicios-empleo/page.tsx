import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MapPin, Clock, Building, DollarSign } from "lucide-react"

export default function ServiciosEmpleoPage() {
  const empleos = [
    {
      titulo: "Asistente Administrativo",
      empresa: "Empresa ABC",
      ubicacion: "Ciudad de México",
      tipo: "Tiempo completo",
      salario: "$15,000 - $18,000",
      fecha: "Hace 2 días",
      urgente: false,
    },
    {
      titulo: "Desarrollador Web Junior",
      empresa: "Tech Solutions",
      ubicacion: "Remoto",
      tipo: "Tiempo completo",
      salario: "$25,000 - $30,000",
      fecha: "Hace 1 día",
      urgente: true,
    },
    {
      titulo: "Vendedor de Mostrador",
      empresa: "Retail Store",
      ubicacion: "Guadalajara",
      tipo: "Medio tiempo",
      salario: "$8,000 - $10,000",
      fecha: "Hace 3 días",
      urgente: false,
    },
    {
      titulo: "Contador Jr.",
      empresa: "Contabilidad Pro",
      ubicacion: "Monterrey",
      tipo: "Tiempo completo",
      salario: "$20,000 - $25,000",
      fecha: "Hace 1 semana",
      urgente: false,
    },
    {
      titulo: "Diseñador Gráfico",
      empresa: "Agencia Creativa",
      ubicacion: "Puebla",
      tipo: "Freelance",
      salario: "Por proyecto",
      fecha: "Hace 4 días",
      urgente: true,
    },
    {
      titulo: "Operador de Call Center",
      empresa: "Customer Service Co.",
      ubicacion: "Tijuana",
      tipo: "Tiempo completo",
      salario: "$12,000 - $15,000",
      fecha: "Hace 5 días",
      urgente: false,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2">Servicios de Empleo</h1>
        <p className="text-lg">
          Encuentra oportunidades laborales que se adapten a tu perfil y objetivos profesionales
        </p>
      </div>

      {/* Filtros de búsqueda */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Buscar Empleos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <Input placeholder="Buscar por título o empresa..." />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Ubicación" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cdmx">Ciudad de México</SelectItem>
                <SelectItem value="guadalajara">Guadalajara</SelectItem>
                <SelectItem value="monterrey">Monterrey</SelectItem>
                <SelectItem value="puebla">Puebla</SelectItem>
                <SelectItem value="tijuana">Tijuana</SelectItem>
                <SelectItem value="remoto">Remoto</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Tipo de empleo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="completo">Tiempo completo</SelectItem>
                <SelectItem value="medio">Medio tiempo</SelectItem>
                <SelectItem value="freelance">Freelance</SelectItem>
                <SelectItem value="practicas">Prácticas</SelectItem>
              </SelectContent>
            </Select>
            <Button className="w-full">
              <Search className="h-4 w-4 mr-2" />
              Buscar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Lista de empleos */}
      <div className="space-y-4">
        {empleos.map((empleo, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{empleo.titulo}</h3>
                    {empleo.urgente && (
                      <Badge variant="destructive" className="text-xs">
                        Urgente
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Building className="h-4 w-4" />
                      {empleo.empresa}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {empleo.ubicacion}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {empleo.tipo}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm font-medium text-green-600">
                      <DollarSign className="h-4 w-4" />
                      {empleo.salario}
                    </div>
                    <span className="text-xs text-gray-500">{empleo.fecha}</span>
                  </div>
                </div>
                <div className="ml-4">
                  <Button>Ver detalles</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Servicios adicionales */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-purple-50">
          <CardHeader>
            <CardTitle className="text-lg">Revisión de CV</CardTitle>
            <CardDescription>Mejora tu currículum con nuestros expertos</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Solicitar revisión
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-green-50">
          <CardHeader>
            <CardTitle className="text-lg">Preparación de Entrevistas</CardTitle>
            <CardDescription>Practica y perfecciona tus habilidades de entrevista</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Agendar sesión
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-blue-50">
          <CardHeader>
            <CardTitle className="text-lg">Orientación Vocacional</CardTitle>
            <CardDescription>Descubre tu camino profesional ideal</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full bg-transparent">
              Comenzar evaluación
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
