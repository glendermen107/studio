import { Warehouse } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-accent/50">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Warehouse className="h-5 w-5 text-primary" />
            <span className="font-bold text-foreground">SpaceWise Storage</span>
          </div>
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} Bodegas Santiago. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Política de Privacidad
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
