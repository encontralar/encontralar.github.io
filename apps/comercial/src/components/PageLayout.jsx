import Header from './Header';
import './PageLayout.css';

export default function PageLayout({ title, children }) {
  return (
    <div className="page-layout">
      <Header title={title} />
      <main className="page-content">{children}</main>
    </div>
  );
}
