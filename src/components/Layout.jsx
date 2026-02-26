import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  const location = useLocation();
  const { pathname } = location;
  
  // Check if current route is an auth page
  const isAuthRoute = pathname === '/login' || pathname === '/register';
  
  return (
    <>
      <Header />
      <main className={isAuthRoute ? 'min-h-screen' : 'pt-20 min-h-screen'}>
        <Outlet />
      </main>
      {!isAuthRoute && <Footer />}
    </>
  );
};

export default Layout;
