import CourseCard from "@/components/CourseCard";
import { LoadProvider, UnitsTotal } from "@/components/LoadContext";

const courses = [
  { id: "c1", code: "CPEPE361", title: "Software Design", units: 3 },
  { id: "c2", code: "CPE264", title: "Data Structure and Algorithm", units: 3 },
  { id: "c3", code: "CPE355", title: "Feedbacks and Control System", units: 2 },
  { id: "c4", code: "CPE463", title: "Computer Architecture", units: 4 },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-8 sm:py-12">
        <header className="mb-6">
          <h1 className="text-2xl font-bold sm:text-3xl">Course Load Planner</h1>
          <p className="mt-1 text-sm text-slate-400">
            CIT-U Computer Engineering · 1st Semester
          </p>
        </header>

        <LoadProvider>
          <UnitsTotal />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                code={course.code}
                title={course.title}
                units={course.units}
              />
            ))}
          </div>
        </LoadProvider>
      </main>
    </div>
  );
}