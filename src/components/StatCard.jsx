function StatCard({
  icon,
  title,
  amount,
  subtitle,
  color = "#2563EB",
}) {
  return (
    <div className="stat-card">
      <div
        className="stat-icon"
        style={{
          backgroundColor: color,
        }}
      >
        {icon}
      </div>

      <div className="stat-info">
        <p className="stat-title">{title}</p>

        <h2 className="stat-amount">
          {amount}
        </h2>

        {subtitle && (
          <span className="stat-subtitle">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}

export default StatCard;