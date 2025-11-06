import Image from 'next/image';

const products = [
  {
    title: 'Shtëpi Vikendi',
    price: 'Nga €15,000',
    image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/9-1-900x600.png',
  },
  {
    title: 'Shtëpi Mobile',
    price: 'Nga €12,000',
    image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/13-900x600.png',
  },
  {
    title: 'Objekte Industriale',
    price: 'Nga €50,000',
    image: 'https://lsf-kosova.com/wp-content/uploads/2023/01/industrial-agricultural-warehouses-farms-on-light-structure-781x521.jpg',
  },
];

export default function Products() {
  return (
    <div className="space-y-16">
      {products.map((product, index) => (
        <div key={index} className="flex flex-col items-center gap-4 py-8">
          <Image
            src={product.image}
            alt={product.title}
            width={350}
            height={220}
            className="object-cover"
          />
          <h3 className="text-xl font-bold mt-2">{product.title}</h3>
          <div className="text-orange-600 font-bold">{product.price}</div>
        </div>
      ))}
    </div>
  );
}
