import AppLayout from "@/components/sites/sbjit/AppLayout";
import ModuleGrid from "@/components/sites/sbjit/ModuleGrid";

const modules = [
  {
    title: "Accounts",
    href: "/accounts",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/fees.webp",
  },
  {
    title: "Admission",
    href: "/admission",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/Admission.png",
  },
  {
    title: "Examination",
    href: "/exam-form",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/lms.svg",
  },
  {
    title: "Feedback",
    href: "/feedback",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/Feedback.svg",
  },
  {
    title: "My Attendance",
    href: "/attendance",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/attandance.avif",
  },
  {
    title: "My Time Table",
    href: "/timetable",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/mytimetable.webp",
  },
  {
    title: "Registration",
    href: "/student-joining",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/Subject_registration.svg",
  },
];

export default function DashboardPage() {
  return (
    <AppLayout breadcrumbs={[{ label: "Home", href: "/dashboard" }]}>
      <ModuleGrid modules={modules} searchLabel="Search Module" />
    </AppLayout>
  );
}
