import { Bow } from '@/components/Ornaments';
import { Button } from '@/components/Ui';
export const metadata = { title: 'Page not found' };
export default function NotFound() {
  return (
    <section className="container center full">
      <div className="card note404"><span className="tape" />
        <h1 className="display">404</h1><p className="body-l">This page doesn’t exist or has moved.</p><Bow style={{ margin: '0 auto 20px' }} />
        <Button href="/">Go home</Button></div>
    </section>
  );
}
