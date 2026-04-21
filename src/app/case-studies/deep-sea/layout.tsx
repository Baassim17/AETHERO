import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Deep-Sea Mining",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
