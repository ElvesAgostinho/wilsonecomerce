export type Category = {
  slug: string;
  name: string;
  icon: string; // lucide icon name
};

export const categories: Category[] = [
  { slug: "redes", name: "Redes & Switches", icon: "Network" },
  { slug: "wifi", name: "Wi-Fi & Access Points", icon: "Wifi" },
  { slug: "servidores", name: "Servidores & Storage", icon: "Server" },
  { slug: "cctv", name: "CCTV & Segurança", icon: "Cctv" },
  { slug: "cabos", name: "Cabos & Conectores", icon: "Cable" },
  { slug: "computadores", name: "Computadores & Laptops", icon: "Laptop" },
  { slug: "impressao", name: "Impressoras & Scanners", icon: "Printer" },
  { slug: "ups", name: "UPS & Energia", icon: "BatteryCharging" },
  { slug: "componentes", name: "Componentes", icon: "Cpu" },
  { slug: "acessorios", name: "Acessórios & Ferramentas", icon: "Wrench" },
];

export const brands = [
  "Cisco", "Ubiquiti", "Dell", "HP", "Hikvision",
  "TP-Link", "Mikrotik", "Fortinet", "Huawei", "Lenovo", "APC",
];

export type Product = {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  stock: number;
  image: string;
  badge?: "Novo" | "Promo" | "Top";
  flash?: boolean;
  description: string;
};

const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=600&q=70`;

export const products: Product[] = [
  { id: "1", sku: "CSC-2960-24", name: "Switch Cisco Catalyst 2960 24 Portas Gigabit", brand: "Cisco", category: "redes", price: 685000, oldPrice: 820000, rating: 4.8, reviews: 124, stock: 12, image: img("photo-1558494949-ef010cbdcc31"), badge: "Top", flash: true, description: "Switch gerenciado de 24 portas Gigabit Ethernet com suporte a VLAN e QoS." },
  { id: "2", sku: "UBN-UAP-AC-PRO", name: "Ubiquiti UniFi AP AC Pro Access Point", brand: "Ubiquiti", category: "wifi", price: 92000, oldPrice: 110000, rating: 4.9, reviews: 312, stock: 35, image: img("photo-1518770660439-4636190af475"), badge: "Promo", flash: true, description: "Access point dual-band 802.11ac de alto desempenho para empresas." },
  { id: "3", sku: "DELL-R740", name: "Servidor Dell PowerEdge R740 Xeon Silver", brand: "Dell", category: "servidores", price: 4250000, rating: 4.7, reviews: 42, stock: 4, image: img("photo-1562408590-e32931084e23"), badge: "Top", description: "Servidor rack 2U com processadores Intel Xeon Scalable e até 24 DIMMs." },
  { id: "4", sku: "HIK-DS-2CD2143", name: "Câmera IP Hikvision Dome 4MP IR 30m", brand: "Hikvision", category: "cctv", price: 58000, oldPrice: 72000, rating: 4.6, reviews: 187, stock: 50, image: img("photo-1557804506-669a67965ba0"), badge: "Promo", flash: true, description: "Câmera IP dome 4MP com visão noturna IR e PoE integrado." },
  { id: "5", sku: "TPL-ARCHER-AX73", name: "Router TP-Link Archer AX73 Wi-Fi 6 AX5400", brand: "TP-Link", category: "wifi", price: 78000, rating: 4.5, reviews: 256, stock: 22, image: img("photo-1606318801954-d46d46d3360a"), badge: "Novo", description: "Router Wi-Fi 6 AX5400 dual-band com 6 antenas de alto ganho." },
  { id: "6", sku: "MTK-CCR2004", name: "Mikrotik CCR2004-1G-12S+2XS Cloud Router", brand: "Mikrotik", category: "redes", price: 545000, rating: 4.8, reviews: 67, stock: 7, image: img("photo-1544197150-b99a580bb7a8"), description: "Cloud Core Router com 12 portas SFP+ e 2 SFP28 para alto desempenho." },
  { id: "7", sku: "APC-SRT3000", name: "UPS APC Smart-UPS SRT 3000VA Online", brand: "APC", category: "ups", price: 1280000, oldPrice: 1450000, rating: 4.7, reviews: 39, stock: 5, image: img("photo-1601524909162-ae8725290836"), badge: "Top", description: "UPS online de dupla conversão 3000VA com bateria de longa duração." },
  { id: "8", sku: "HP-LJ-M404", name: "Impressora HP LaserJet Pro M404dn Mono", brand: "HP", category: "impressao", price: 145000, rating: 4.4, reviews: 98, stock: 18, image: img("photo-1612815154858-60aa4c59eaa6"), description: "Impressora laser monocromática com duplex e rede para escritório." },
  { id: "9", sku: "LEN-T14-G3", name: "Laptop Lenovo ThinkPad T14 G3 i7 16GB 512GB", brand: "Lenovo", category: "computadores", price: 985000, oldPrice: 1120000, rating: 4.8, reviews: 76, stock: 9, image: img("photo-1496181133206-80ce9b88a853"), badge: "Promo", flash: true, description: "Laptop empresarial com Intel i7 12ª geração, 16GB RAM e SSD 512GB." },
  { id: "10", sku: "CBL-CAT6-305", name: "Cabo de Rede Cat6 UTP 305m Caixa", brand: "Cisco", category: "cabos", price: 95000, rating: 4.6, reviews: 145, stock: 80, image: img("photo-1606237437584-31fc8d6f4d50"), description: "Bobina de 305m de cabo Cat6 UTP de alta qualidade para instalações." },
  { id: "11", sku: "FRT-FG-60F", name: "Fortinet FortiGate 60F Firewall NGFW", brand: "Fortinet", category: "redes", price: 985000, rating: 4.9, reviews: 54, stock: 6, image: img("photo-1551808525-51a94da548ce"), badge: "Novo", description: "Firewall de próxima geração com SD-WAN e proteção contra ameaças." },
  { id: "12", sku: "HUA-MA5800", name: "Huawei MA5800-X7 OLT GPON", brand: "Huawei", category: "redes", price: 2150000, rating: 4.7, reviews: 18, stock: 3, image: img("photo-1573164713988-8665fc963095"), description: "OLT GPON modular para redes de fibra de operadoras." },
];

export const articles = [
  { id: "a1", category: "Tutorial Cisco", title: "Como configurar VLANs em switches Cisco Catalyst", read: "8 min", image: img("photo-1518770660439-4636190af475"), excerpt: "Aprenda passo a passo a segmentar a sua rede empresarial com VLANs." },
  { id: "a2", category: "Wi-Fi", title: "Quantos Access Points precisa o seu escritório?", read: "5 min", image: img("photo-1606318801954-d46d46d3360a"), excerpt: "Guia prático para dimensionar a cobertura Wi-Fi corretamente." },
  { id: "a3", category: "Segurança", title: "Boas práticas de CCTV em pequenas empresas", read: "6 min", image: img("photo-1557804506-669a67965ba0"), excerpt: "Posicionamento, resolução e armazenamento: o que considerar." },
];

export const testimonials = [
  { name: "João Silva", role: "IT Manager · Sonangol", text: "Excelente serviço e entrega rápida em Luanda. Equipamentos originais e suporte técnico de primeira.", initials: "JS" },
  { name: "Maria Pereira", role: "CTO · Banco BFA", text: "Compramos toda a infraestrutura de rede com a TechStore AO. Profissionalismo e preços competitivos.", initials: "MP" },
  { name: "Carlos Domingos", role: "CEO · Angola Telecom Solutions", text: "Parceiros há 3 anos. Sempre cumprem prazos e a equipa técnica é muito competente.", initials: "CD" },
];

export const provinces = [
  "Luanda", "Benguela", "Huambo", "Lubango", "Soyo", "Cabinda", "Malanje",
  "Huíla", "Namibe", "Bié", "Cuanza Sul", "Cuanza Norte", "Uíge", "Zaire",
];
