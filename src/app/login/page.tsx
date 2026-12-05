import type { Metadata } from "next";
import AdminLoginPage from "../admin/login/page";

export const metadata: Metadata = {
  title: "Admin Sign In | Restricted",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function LoginPage() {
  return <AdminLoginPage />;
}
