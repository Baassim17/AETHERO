import { Metadata } from "next";

export const metadata: Metadata = {
  title: "API Reference",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
