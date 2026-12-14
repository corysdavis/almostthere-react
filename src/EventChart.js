import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function EventChart({ events }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const data = events.map((event) => {
    const eventDate = new Date(event.date + "T00:00");
    const daysLeft = Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24));
    return { name: event.name, daysLeft };
  });

  if (data.length === 0) return <p>Add an event to see the chart.</p>;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#e6e6e6" />
        <YAxis stroke="#e6e6e6" />
        <Tooltip
          contentStyle={{
            background: "#1a1d24",
            border: "none",
            color: "#e6e6e6",
          }}
        />
        <Bar dataKey="daysLeft" fill="#7aa2ff" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default EventChart;
