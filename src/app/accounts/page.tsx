import AppLayout from "@/components/sites/sbjit/AppLayout";
import ModuleGrid from "@/components/sites/sbjit/ModuleGrid";

const modules = [
  {
    title: "Fees Receipts",
    href: "#",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/fees.webp",
  },
  {
    title: "Pay Fees",
    href: "#",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/fees.webp",
  },
];

export default function AccountsPage() {
  return (
    <AppLayout
      breadcrumbs={[
        { label: "Home", href: "/dashboard" },
        { label: "Accounts" },
      ]}
    >
      <ModuleGrid modules={modules} />
    </AppLayout>
  );
}
