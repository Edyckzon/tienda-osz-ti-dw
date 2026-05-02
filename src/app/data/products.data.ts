import { Product } from '../models/product.model';

export const CATALOGO_PRODUCTOS: Product[] = [
  // --- TUS PRODUCTOS ORIGINALES (Networking & Periféricos) ---
  {
    id: 1,
    name: 'MikroTik RouterBoard RB750Gr3',
    description: 'Router Gigabit de 5 puertos. Ideal para gestión de redes locales y balanceo de carga avanzado.',
    price: 249.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=MikroTik+RB',
    category: 'Networking',
    stock: 15
  },
  {
    id: 2,
    name: 'Teclado Mecánico 75% US Layout',
    description: 'Teclado compacto con switches lineales, ideal para programación y setups minimalistas.',
    price: 320.50,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=Teclado+75%',
    category: 'Periféricos',
    stock: 8
  },
  {
    id: 3,
    name: 'Synology NAS DS223j',
    description: 'Servidor de almacenamiento en red de 2 bahías. Nube privada y vigilancia 24/7.',
    price: 850.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=Synology+NAS',
    category: 'Almacenamiento',
    stock: 5
  },
  {
    id: 4,
    name: 'Cámara Tapo C325WB ColorPro',
    description: 'Seguridad exterior con visión nocturna a color real y resistencia IP66.',
    price: 180.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=Tapo+Camera',
    category: 'Smart Home',
    stock: 22
  },

  // --- NUEVOS PRODUCTOS (Hardware de PC) ---
  {
    id: 5,
    name: 'Procesador AMD Ryzen 7 5700X',
    description: '8 núcleos y 16 hilos hasta 4.6GHz. Potencia pura para gaming y edición sin sacrificar consumo.',
    price: 820.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=Ryzen+7',
    category: 'Componentes',
    stock: 10
  },
  {
    id: 6,
    name: 'NVIDIA GeForce RTX 4060 Ti',
    description: '8GB GDDR6 con tecnología DLSS 3. Rendimiento increíble en 1080p y 1440p.',
    price: 1650.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=RTX+4060Ti',
    category: 'Componentes',
    stock: 4
  },
  {
    id: 7,
    name: 'Memoria RAM Corsair Vengeance 32GB',
    description: 'Kit de 2x16GB DDR4 a 3200MHz con perfiles XMP 2.0 para un overclocking estable.',
    price: 380.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=RAM+32GB',
    category: 'Componentes',
    stock: 12
  },
  {
    id: 8,
    name: 'SSD Samsung 980 Pro 1TB M.2',
    description: 'Tecnología NVMe Gen4 con velocidades de lectura de hasta 7000 MB/s. Máxima velocidad.',
    price: 450.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=SSD+NVMe',
    category: 'Almacenamiento',
    stock: 20
  },
  {
    id: 9,
    name: 'Fuente EVGA 750W 80+ Gold',
    description: 'Fuente de poder modular con certificación de eficiencia Gold. Silenciosa y confiable.',
    price: 420.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=PSU+750W',
    category: 'Componentes',
    stock: 7
  },
  {
    id: 10,
    name: 'Case Corsair 4000D Airflow',
    description: 'Gabinete con panel frontal optimizado para flujo de aire y gestión de cables profesional.',
    price: 390.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=Case+PC',
    category: 'Componentes',
    stock: 6
  },
  {
    id: 11,
    name: 'Placa Madre ASUS ROG Strix B550-F',
    description: 'Compatible con Ryzen 5000, con PCIe 4.0, WiFi 6 integrado y un diseño térmico avanzado.',
    price: 720.00,
    imageUrl: 'https://placehold.co/400x400/ffffff/0f172a?text=Motherboard',
    category: 'Componentes',
    stock: 3
  }
];