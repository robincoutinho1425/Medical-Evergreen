export default function Icon({ name, className = 'text-[20px]', ...props }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true" {...props}>
      {name}
    </span>
  );
}