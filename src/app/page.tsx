import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MapPin, Warehouse, Building2, Package } from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import ContactForm from '@/components/contact-form';

export default function Home() {
  const locations = [
    {
      name: 'Bodega Santiago Centro',
      address: 'Av. Libertador Bernardo O\'Higgins 123, Santiago',
      image: 'https://picsum.photos/600/400',
      hint: 'warehouse exterior',
    },
    {
      name: 'Bodega Providencia',
      address: 'Av. Providencia 456, Providencia, Santiago',
      image: 'https://picsum.photos/601/400',
      hint: 'storage units',
    },
    {
      name: 'Bodega Maipú',
      address: 'Av. Pajaritos 789, Maipú, Santiago',
      image: 'https://picsum.photos/600/401',
      hint: 'loading dock',
    },
  ];

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />

      <main className="flex-1">
        <section
          id="home"
          className="relative w-full py-20 md:py-32 lg:py-40 bg-accent/50"
        >
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-headline font-bold tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
                SpaceWise Storage
              </h1>
              <p className="mt-6 text-lg leading-8 text-foreground/80">
                Soluciones de almacenamiento confiables y seguras para su
                negocio en Santiago.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button asChild size="lg" className="font-bold">
                  <a href="#contact">Cotizar Ahora</a>
                </Button>
                <Button
                  asChild
                  variant="link"
                  size="lg"
                  className="text-primary font-bold"
                >
                  <a href="#locations">
                    Ver Ubicaciones <span aria-hidden="true">&rarr;</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-2xl mx-auto lg:max-w-none">
              <div className="text-center">
                <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">
                  ¿Por qué elegir Bodegas Santiago?
                </h2>
                <p className="mt-4 text-lg text-foreground/70">
                  Ofrecemos más que solo espacio. Brindamos seguridad,
                  flexibilidad y un servicio excepcional.
                </p>
              </div>
              <div className="mt-16 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    <Warehouse className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold font-headline text-primary">
                    Espacios Flexibles
                  </h3>
                  <p className="mt-2 text-base text-foreground/70">
                    Desde pequeñas unidades hasta grandes almacenes, tenemos el
                    tamaño perfecto para sus necesidades.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold font-headline text-primary">
                    Ubicaciones Estratégicas
                  </h3>
                  <p className="mt-2 text-base text-foreground/70">
                    Nuestras bodegas están convenientemente ubicadas en puntos
                    clave de Santiago para un fácil acceso.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-primary-foreground">
                    <Package className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold font-headline text-primary">
                    Seguridad Garantizada
                  </h3>
                  <p className="mt-2 text-base text-foreground/70">
                    Sistemas de vigilancia 24/7 y control de acceso para la
                    tranquilidad de que sus bienes están protegidos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="locations" className="w-full py-16 md:py-24 bg-accent/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">
                Nuestras Ubicaciones
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/70">
                Encuentre la bodega de Bodegas Santiago más cercana a usted.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {locations.map((location) => (
                <Card
                  key={location.name}
                  className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
                >
                  <Image
                    src={location.image}
                    alt={`Exterior de ${location.name}`}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint={location.hint}
                  />
                  <CardHeader>
                    <CardTitle className="font-headline text-xl text-primary">
                      {location.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start space-x-2 text-muted-foreground">
                      <MapPin className="h-5 w-5 mt-1 shrink-0" />
                      <p>{location.address}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="w-full py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold font-headline tracking-tight text-primary sm:text-4xl">
                  Inicie su cotización
                </h2>
                <p className="text-lg text-foreground/70">
                  ¿Listo para encontrar su espacio de almacenamiento ideal?
                  Complete el formulario y nuestro equipo se pondrá en contacto
                  con usted a la brevedad.
                </p>
                <div className="space-y-2 pt-4">
                  <h3 className="font-semibold text-lg text-primary font-headline">
                    Bodegas Santiago
                  </h3>
                  <p className="text-muted-foreground">
                    Su socio de confianza en almacenamiento.
                  </p>
                </div>
              </div>
              <Card className="p-6 md:p-8 shadow-lg">
                <ContactForm />
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
