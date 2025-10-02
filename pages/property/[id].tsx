import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import Layout from "@/components/layout/Layout";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;

  // In a real app, you would fetch this data from an API based on the 'id'
  // For now, we find the property from our mock data by its name
  const property = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);

  if (!property) return (
    <Layout>
      <div className="text-center py-48">
        <p className="text-2xl">Property not found</p>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <PropertyDetail property={property} />
    </Layout>
  );
}