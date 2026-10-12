import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#2563EB",
  "#16A34A",
  "#F59E0B",
  "#DC2626",
  "#9333EA",
  "#06B6D4",
  "#EC4899",
  "#84CC16",
];

function CustomPieChart({ categorySummary }) {
  const chartData = Object.entries(categorySummary).map(
    ([category, amount]) => ({
      name: category,
      value: Number(Number(amount).toFixed(2)),
    })
  );

  if (chartData.length === 0) {
    return (
      <div className="empty-chart">
        <h3>No Expense Data 📊</h3>
        <p>Add some expenses to see analytics.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "20px",
      }}
    >
      {/* Chart */}

      <div
        style={{
          flex: 1,
          height: "180px",
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={35}
              outerRadius={55}
              paddingAngle={2}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[index % COLORS.length]
                  }
                />
              ))}
            </Pie>

            <Tooltip
  formatter={(value) => [
    `₹${Number(value).toFixed(2)}`,
    "Expense",
  ]}
/>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}

      <div
        style={{
          minWidth: "140px",
        }}
      >
        {chartData.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              marginBottom: "10px",
              fontSize: "13px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background:
                    COLORS[
                      index %
                        COLORS.length
                    ],
                  display: "inline-block",
                }}
              />

              <span
                style={{
                  textTransform:
                    "capitalize",
                }}
              >
                {item.name}
              </span>
            </div>

            <strong>
  ₹{Number(item.value).toFixed(2)}
</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomPieChart;