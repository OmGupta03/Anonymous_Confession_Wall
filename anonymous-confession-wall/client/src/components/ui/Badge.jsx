const Badge = ({ children, color = "default" }) => {
  const colors = {
    default: "bg-cream text-muted dark:bg-dark-border dark:text-dark-muted",
    accent:  "bg-accent/10 text-accent",
    blush:   "bg-blush/20 text-accent",
  };

  return (
    <span className={`inline-block text-xs font-body px-2 py-0.5 rounded-full ${colors[color]}`}>
      {children}
    </span>
  );
};

export default Badge;