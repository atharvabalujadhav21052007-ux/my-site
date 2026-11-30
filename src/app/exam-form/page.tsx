import AppLayout from "@/components/sites/sbjit/AppLayout";
import "./exam-form.css";

export default function ExamFormPage() {
  return (
    <AppLayout
      breadcrumbs={[
        { label: "Home", href: "/dashboard" },
        { label: "Examination", href: "/exam-form" },
        { label: "Exam Form" },
      ]}
    >
      <div className="exam-wrap">
        <div className="exam-meta">
          <span>
            Academic Year :{" "}
            <span className="exam-highlight">2026-27,</span>
          </span>
          <span>
            {" "}
            Semester : <span className="exam-highlight">1</span>
          </span>
        </div>

        <div className="exam-card">
          <div className="exam-card-title">Form Details</div>
          <div className="exam-table-wrap">
            <table className="exam-table">
              <thead>
                <tr>
                  <th>Sr No</th>
                  <th>Exam Form</th>
                  <th>Form Type</th>
                  <th>Program</th>
                  <th>Year</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>End Date with Late Fee</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>
                    ESE Winter 2026
                    <br />
                    (B.Tech CSE)
                    <br />
                    Second Year
                  </td>
                  <td>-</td>
                  <td>
                    B. Tech. in Computer Science and Engineering
                  </td>
                  <td>Second Year</td>
                  <td>09/10/2026</td>
                  <td>24/10/2026</td>
                  <td>03/11/2026</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
