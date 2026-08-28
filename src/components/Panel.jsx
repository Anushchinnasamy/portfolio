export default function Panel({ as: Tag = "div", className = "", children, ...rest }) {
  return (
    <Tag
      className={`bg-panel border border-border rounded-md ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
