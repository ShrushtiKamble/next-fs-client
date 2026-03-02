import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import TopNav from '@/components/nav/TopNav';
import { Toaster } from "react-hot-toast";
import {AuthProvider} from "@/context/auth";

export const metadata = {
  title: "Blog app",
  description: "Blog app built with React and Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Toaster />
        <TopNav />
        {children}
        </AuthProvider>
      </body>
    </html>
  );
}

