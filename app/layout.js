import { FormProvider } from '@/contexts/FormContext';
import './globals.css';

export const metadata = {
  title: 'CENDES - Te veo, te creo, te escucho',
  description: 'Campaña de prevención de violencia sexual para escuelas. Programas teatrales y educativos para crear espacios seguros.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="antialiased">
        <FormProvider>
          <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
            {children}
          </div>
        </FormProvider>
      </body>
    </html>
  );
}
