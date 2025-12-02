export const StatsBar = () => {
  const stats = [
    { value: "$47M+", label: "Total Volume" },
    { value: "12,400+", label: "Active Strategies" },
    { value: "8,900+", label: "Users" },
    { value: "0.02%", label: "Failed Transactions" },
  ];

  return (
    <section className="bg-secondary py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h3 className="text-3xl md:text-4xl font-bold text-white">{stat.value}</h3>
              <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};