import AppLayout from "@/components/sites/sbjit/AppLayout";
import ModuleGrid from "@/components/sites/sbjit/ModuleGrid";

const modules = [
  {
    title: "Document Checklist Receipt",
    href: "#",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/Subject_registration.svg",
  },
  {
    title: "Eligibility Form",
    href: "#",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/lms.svg",
  },
  {
    title: "Print Admission Form",
    href: "#",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/Subject_registration.svg",
  },
];

export default function AdmissionPage() {
  return (
    <AppLayout
      breadcrumbs={[
        { label: "Home", href: "/dashboard" },
        { label: "Admission" },
      ]}
    >
      <ModuleGrid modules={modules} />
    </AppLayout>
  );
}
