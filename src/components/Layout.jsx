import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  const location = useLocation();
  const { pathname } = location;
  
  // Check if current route is an auth page
  const isAuthRoute = pathname === '/login' || pathname === '/register';
  
  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <Header />
      <main className={isAuthRoute ? 'min-h-screen w-full max-w-full' : 'pt-14 md:pt-20 min-h-screen w-full max-w-full'}>
        <Outlet />
      </main>
      {!isAuthRoute && <Footer />}
    </div>
  );
};

export default Layout;
