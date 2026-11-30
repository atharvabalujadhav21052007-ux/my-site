import AppLayout from "@/components/sites/sbjit/AppLayout";
import { CheckCircle } from "lucide-react";
import "./student-joining.css";

const studentInfo = {
  examConductType: "Regular",
  year: "Second Year",
  division: "C",
  module: "NA",
  semester: "1",
  rollNo: "25134",
  ay: "2026-27",
};

const subjects = [
  {
    sn: 1,
    subject: "N-PCOCS302T",
    subjectName: "Data Structures & Algorithms",
    category: "CC",
    rule: "CP",
    type: "Theory",
    regType: "Regular",
    module: "NA",
    credit: 3,
    feesPaid: true,
  },
  {
    sn: 2,
    subject: "N-PCOCS302L",
    subjectName: "Data Structures & Algorithms Lab",
    category: "CC",
    rule: "CP",
    type: "Lab",
    regType: "Regular",
    module: "NA",
    credit: 2,
    feesPaid: true,
  },
  {
    sn: 3,
    subject: "N-PCOCS303T",
    subjectName: "Computer Organization & Architecture",
    category: "CC",
    rule: "CP",
    type: "Theory",
    regType: "Regular",
    module: "NA",
    credit: 3,
    feesPaid: true,
  },
  {
    sn: 4,
    subject: "N-PCOCS304T",
    subjectName: "Discrete Mathematics",
    category: "CC",
    rule: "CP",
    type: "Theory",
    regType: "Regular",
    module: "NA",
    credit: 3,
    feesPaid: true,
  },
  {
    sn: 5,
    subject: "N-VECCS301T",
    subjectName: "Environmental Studies",
    category: "CC",
    rule: "CP",
    type: "Theory",
    regType: "Regular",
    module: "NA",
    credit: 3,
    feesPaid: true,
  },
];

export default function StudentJoiningPage() {
  return (
    <AppLayout
      breadcrumbs={[
        { label: "Home", href: "/dashboard" },
        { label: "Registration", href: "/student-joining" },
        { label: "Student Joining" },
      ]}
    >
      <div className="sj-wrap">
        {/* Student meta info */}
        <div className="sj-meta-card">
          <div className="sj-meta-row">
            <div className="sj-meta-item">
              <span className="sj-meta-label">Exam Conduct Type :</span>
              <span className="sj-meta-value sj-blue">
                {studentInfo.examConductType}
              </span>
            </div>
            <div className="sj-meta-item">
              <span className="sj-meta-label">Year :</span>
              <span className="sj-meta-value sj-blue">{studentInfo.year}</span>
            </div>
            <div className="sj-meta-item">
              <span className="sj-meta-label">Division :</span>
              <span className="sj-meta-value">{studentInfo.division}</span>
            </div>
            <div className="sj-meta-item">
              <span className="sj-meta-label">Module :</span>
              <span className="sj-meta-value">{studentInfo.module}</span>
            </div>
          </div>
          <div className="sj-meta-row">
            <div className="sj-meta-item">
              <span className="sj-meta-label">Semester :</span>
              <span className="sj-meta-value sj-blue">{studentInfo.semester}</span>
            </div>
            <div className="sj-meta-item">
              <span className="sj-meta-label">Roll No :</span>
              <span className="sj-meta-value sj-blue">{studentInfo.rollNo}</span>
            </div>
            <div className="sj-meta-item">
              <span className="sj-meta-label">AY :</span>
              <span className="sj-meta-value sj-blue">{studentInfo.ay}</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="sj-table-header">
          <div className="sj-table-title">Student Joining List</div>
          <div className="sj-table-actions">
            <span className="sj-action-btn sj-print">🖨</span>
            <span className="sj-action-btn sj-excel">📊</span>
            <span className="sj-action-btn sj-pdf">📄</span>
            <span className="sj-action-btn sj-search">🔍</span>
          </div>
        </div>

        <div className="sj-table-wrap">
          <table className="sj-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Subject</th>
                <th>Subject Category</th>
                <th>Subject Type</th>
                <th>Subject Rule</th>
                <th>Registration Type</th>
                <th>Module</th>
                <th>Credit</th>
                <th>Fees Paid</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((s) => (
                <tr key={s.sn}>
                  <td>{s.sn}</td>
                  <td>
                    <div className="sj-subject-code">{s.subject}</div>
                    <div className="sj-subject-name">{s.subjectName}</div>
                  </td>
                  <td>{s.category}</td>
                  <td>{s.type}</td>
                  <td>{s.rule}</td>
                  <td>{s.regType}</td>
                  <td>{s.module}</td>
                  <td>{s.credit}</td>
                  <td>
                    {s.feesPaid && (
                      <CheckCircle size={18} color="#4caf50" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
