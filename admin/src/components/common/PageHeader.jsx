const PageHeader = ({ title, subtitle, actions }) => {
  return (
    <div className="flex items-start justify-between mb-6">
      <div className="flex flex-col gap-2">
        <span className="text-2xl font-bold">{title}</span>
        {subtitle && <span className="text-muted-foreground text-sm mt-0">{subtitle}</span>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
};

export default PageHeader;
