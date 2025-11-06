

const products = [
  {
    title: 'Shtëpi Vikendi',
    price: 'Nga €15,000',
    image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/9-1-900x600.png',
    description: 'Shtëpi pa leje ndërtimi, me teknologji inovative, ndërtim i shpejtë dhe i lirë',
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
    description: 'Shtëpi pa leje ndërtimi, me teknologji inovative, ndërtim i shpejtë dhe i lirë',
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
    description: 'Çeliku i lehtë apo Light Steel Framing ju mundëson që përveç shtëpive, të ndërtoni edhe objekte industriale, depo apo fabrika sipas dëshirës suaj.',
    features: [
      'Hapësira të Mëdha',
      'Qëndrueshmëri',
      'Kosto Efikase',
      'Montim i Shpejtë',
      'Funksionalitet',
    ],
  },
];

import Image from 'next/image';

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
        </div>
      ))}
    </div>
  );

}
