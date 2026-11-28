import BarberShopContextProvider from "./BarberShopContext";

export default function LayoutBarberShopPage({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BarberShopContextProvider>{children}</BarberShopContextProvider>;
}
