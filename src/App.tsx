import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/hooks/useCart";
import { ScrollToTop } from "@/components/auth/ScrollToTop";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { FloatingCartButton } from "@/components/common/FloatingCartButton";
import routes from "./routes";

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <ScrollToTop />
          <Toaster position="top-center" richColors />
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Routes>
                {routes.map((route, index) => (
                  <Route key={index} path={route.path} element={route.element} />
                ))}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <FloatingCartButton />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
