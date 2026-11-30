import AppLayout from "@/components/sites/sbjit/AppLayout";
import ModuleGrid from "@/components/sites/sbjit/ModuleGrid";

const modules = [
  {
    title: "Course Exit Survey",
    href: "#",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/Feedback.svg",
  },
  {
    title: "Course Feedback",
    href: "#",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/Feedback.svg",
  },
  {
    title: "Institute Feedback",
    href: "#",
    image: "https://erpstudentmobileapp.s3.ap-south-1.amazonaws.com/Profileicon/Feedback.svg",
  },
];

export default function FeedbackPage() {
  return (
    <AppLayout
      breadcrumbs={[
        { label: "Home", href: "/dashboard" },
        { label: "Feedback" },
      ]}
    >
      <ModuleGrid modules={modules} />
    </AppLayout>
  );
}
