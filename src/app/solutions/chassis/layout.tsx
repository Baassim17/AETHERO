import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Titan Chassis",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
