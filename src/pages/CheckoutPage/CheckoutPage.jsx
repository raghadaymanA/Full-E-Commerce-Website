import HeaderWithAccount from "../../components/HeaderWithAccount/HeaderWithAccount";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import Checkout from "../../components/Checkout/Checkout";
import Footer from "../../components/Footer/Footer";

export default function CheckoutPage() {
  const breadcrumbItems = [
    { label: "Account", href: "/account" },
    { label: "My Account", href: "/my-account" },
    { label: "Product", href: "/product" },
    { label: "View Cart", href: "/cart" },
    { label: "CheckOut" },
  ];

  return (
    <div>
      <HeaderWithAccount />

      <Breadcrumb items={breadcrumbItems} />

      <Checkout />

      <Footer />
    </div>
  );
}
