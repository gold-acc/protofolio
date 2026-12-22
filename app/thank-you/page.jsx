import { Filigree, Bow } from '@/components/Ornaments';
import { Button } from '@/components/Ui';
export const metadata = { title: 'Thank you' };
export default function ThankYou() {
  return (
    <section className="container center full">
      <Filigree size={300} style={{ color: '#D9ADA2' }} />
      <h1 className="display">Thank you!</h1><Bow style={{ margin: '0 auto' }} />
      <p className="body-l">Your message has been sent. I will reply as soon as I can.</p>
      <Button href="/">Back to home</Button>
    </section>
  );
}
