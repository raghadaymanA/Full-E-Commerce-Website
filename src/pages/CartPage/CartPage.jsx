import HeaderWithAccount from "../../components/HeaderWithAccount/HeaderWithAccount";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import Cart from "../../components/Cart/Cart";
import Footer from "../../components/Footer/Footer";

export default function CartPage() {
  const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Cart" }];

  return (
    <div>
      <HeaderWithAccount />

      <Breadcrumb items={breadcrumbItems} />

      <Cart />

      <Footer />
    </div>
  );
}
