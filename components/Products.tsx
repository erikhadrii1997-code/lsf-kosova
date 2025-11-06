import Image from 'next/image';

const products = [
  {
    title: 'Shtëpi Vikendi',
    price: 'Nga €15,000',
    image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/9-1-900x600.png',
    description: 'Shtëpi moderne dhe komode për pushime, të dizajnuara me teknologjinë Light Steel Framing për komfort maksimal dhe qëndrueshmëri.',
    features: [
      'Dizajn Modern',
      'Montim i Shpejtë',
      'Efikasitet Energetik',
      'Cilësi e Lartë',
      'Çmim Konkurrues',
    ],
  },
  {
    title: 'Shtëpi Mobile',
    price: 'Nga €12,000',
    image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/13-900x600.png',
    description: 'Shtëpi mobile të përshtatshme për çdo vend, të lehta për transportim dhe montim, ideale për zgjidhje fleksibël të strehimit.',
    features: [
      'Portabilitet',
      'Montim i Shpejtë',
      'Më Pak Mbetje',
      'Dizajn Fleksibël',
      'Transport i Lehtë',
    ],
  },
  {
    title: 'Objekte Industriale',
    price: 'Nga €50,000',
    image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/industrial-agricultural-warehouses-farms-on-light-structure-781x521.jpg',
    description: 'Halla dhe objekte industriale të mëdha, të ndërtuara me teknologjinë e Light Steel Framing për qëndrueshmëri dhe funksionalitet.',
    features: [
      'Hapësira të Mëdha',
      'Qëndrueshmëri',
      'Kosto Efikase',
      'Montim i Shpejtë',
      'Funksionalitet',
    ],
  },
];

export default function Products() {
  return (
    <div>
      {products.map((product, index) => (
        <div key={index}>
          <Image src={product.image} alt={product.title} width={350} height={220} />
          <div>{product.price}</div>
          <div>{product.title}</div>
          <div>{product.description}</div>
          <ul>
            {product.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
          <div>Porosit Tani</div>
          <div>Më shumë</div>
        </div>
      ))}
    </div>
  );
}
