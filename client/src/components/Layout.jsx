import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingSocialIcons from './FloatingSocialIcons';

/**
 * Layout – wraps every page with Navbar, floating social icons, and Footer.
 */
const Layout = ({ children }) => {
    const location = useLocation();
    const isAdmin = location.pathname.startsWith('/admin');

    return (
        <>
            {!isAdmin && <Navbar />}
            {!isAdmin && <FloatingSocialIcons />}
            <main>{children}</main>
            {!isAdmin && <Footer />}
        </>
    );
};

export default Layout;
