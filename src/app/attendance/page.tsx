import AppLayout from "@/components/sites/sbjit/AppLayout";
import "./attendance.css";

interface SubjectAttendance {
  name: string;
  type: string;
  attended: number;
  total: number;
  percent: number;
}

const subjects: SubjectAttendance[] = [
  { name: "N-VECCS301T ES", type: "Theory", attended: 0, total: 0, percent: 0 },
  { name: "N-VECCS301T ES", type: "TH_EVS-1", attended: 0, total: 0, percent: 0 },
  { name: "N-VECCS301T ESL", type: "Lab", attended: 0, total: 0, percent: 0 },
  { name: "N-PCOCS302T", type: "Theory", attended: 0, total: 0, percent: 0 },
  { name: "N-PCOCS302L", type: "Lab", attended: 0, total: 0, percent: 0 },
];

const overallAttendance = 75.27;

function CircularProgress({
  percent,
  size = 80,
}: {
  percent: number;
  size?: number;
}) {
  const r = (size - 8) / 2;
  const circumference = 2 * Math.PI * r;
  const filled = (percent / 100) * circumference;
  const color = percent >= 75 ? "#4caf50" : percent >= 50 ? "#ff9800" : "#f44336";

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#e0e0e0"
        strokeWidth={6}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeDasharray={`${filled} ${circumference}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill={color}
      >
        {percent.toFixed(1)}%
      </text>
    </svg>
  );
}

export default function AttendancePage() {
  return (
    <AppLayout
      breadcrumbs={[
        { label: "Home", href: "/dashboard" },
        { label: "Academics" },
        { label: "My Attendance" },
      ]}
    >
      <div className="att-wrap">
        {/* Subject cards */}
        <div className="att-subjects">
          {subjects.map((s, i) => (
            <div key={i} className="att-subject-card">
              <div className="att-subject-name">{s.name}</div>
              <CircularProgress percent={s.percent} size={80} />
              <div className="att-subject-type">{s.type}</div>
              <div className="att-subject-count">
                {s.attended} / {s.total}
              </div>
            </div>
          ))}
        </div>

        {/* Overall Attendance */}
        <div className="att-overall-card">
          <div className="att-overall-title">Overall Attendance</div>
          <div className="att-overall-chart">
            <CircularProgress percent={overallAttendance} size={120} />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
