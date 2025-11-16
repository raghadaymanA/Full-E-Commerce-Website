import HeaderWithAccount from "../../components/HeaderWithAccount/HeaderWithAccount";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import ProductDetails from "../../components/ProductDetails/ProductDetails";
import Footer from "../../components/Footer/Footer";
import RelatedItem from "../../components/RelatedItem/RelatedItem ";

export default function ProductDetailsPage() {
  const breadcrumbItems = [
    { label: "Account", href: "/account" },
    { label: "Gaming", href: "/Gaming" },
    { label: "Havic HV G-92 Gamepad" },
  ];

  return (
    <div>
      <HeaderWithAccount />
      <Breadcrumb items={breadcrumbItems} />
      <ProductDetails />
      <RelatedItem />
      <Footer />
    </div>
  );
}
