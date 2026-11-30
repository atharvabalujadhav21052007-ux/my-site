import AppLayout from "@/components/sites/sbjit/AppLayout";
import ModuleGrid from "@/components/sites/sbjit/ModuleGrid";

const modules = [
  {
    title: "My Division Timetable",
    href: "#",
    image: "/sites/sbjit/icons/student-3071154-2552361.png",
  },
  {
    title: "My Time Table",
    href: "#",
    image: "/sites/sbjit/icons/student-3071154-2552361.png",
  },
  {
    title: "Real Time Table",
    href: "#",
    image: "/sites/sbjit/icons/timetable-2980305-2475971.png",
  },
];

export default function TimetablePage() {
  return (
    <AppLayout
      breadcrumbs={[
        { label: "Home", href: "/dashboard" },
        { label: "TimeTable" },
      ]}
    >
      <ModuleGrid modules={modules} />
    </AppLayout>
  );
}
