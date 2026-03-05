import DeliveryForm from '@/components/DeliveryFormNoSSR';

export const metadata = {
  title: 'Оформление доставки - Happy Phone',
  description: 'Быстрое и удобное оформление доставки посылок',
};

export default function Home() {
  return (
    <main>
      <DeliveryForm />
    </main>
  );
}
