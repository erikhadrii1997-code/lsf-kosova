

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
