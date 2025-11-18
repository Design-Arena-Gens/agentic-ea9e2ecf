import historicalEvents from "@/data/historicalEvents.json";

const totalEvents = historicalEvents.length;
const totalAttendees = historicalEvents.reduce((sum, event) => sum + event.actualAttendees, 0);
const averageDuration =
  historicalEvents.reduce((sum, event) => sum + event.durationHours, 0) / Math.max(totalEvents, 1);

const departmentAverages = historicalEvents.reduce<Record<string, { headcount: number; events: number }>>(
  (acc, event) => {
    Object.entries(event.departments).forEach(([department, value]) => {
      if (!acc[department]) {
        acc[department] = { headcount: 0, events: 0 };
      }

      acc[department].headcount += value;
      acc[department].events += 1;
    });

    return acc;
  },
  {}
);

const departmentCards = Object.entries(departmentAverages)
  .map(([department, value]) => ({
    department,
    average: Math.round(value.headcount / value.events),
    coverage: Math.round((value.events / totalEvents) * 100)
  }))
  .sort((a, b) => b.average - a.average);

export function HistoricalOverview() {
  return (
    <section className="mt-10 rounded-xl border border-slate-200 bg-white/70 p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-brand-700">Benchmark library</h2>
      <p className="text-xs text-slate-500">
        {totalEvents} reference events · {totalAttendees.toLocaleString()} total attendees · Median duration {Math.round(averageDuration)} hours
      </p>
      <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {departmentCards.map((department) => (
          <div key={department.department} className="rounded-lg border border-slate-100 bg-white px-4 py-3">
            <p className="text-sm font-semibold text-slate-700">{department.department}</p>
            <p className="text-xs text-slate-500">Avg team size: {department.average}</p>
            <p className="text-[11px] text-slate-400">Coverage: {department.coverage}% of historical events</p>
          </div>
        ))}
      </div>
    </section>
  );
}
