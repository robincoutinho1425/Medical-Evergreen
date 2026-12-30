import Icon from './Icon';

export default function TopBar() {
  return (
    <div className="bg-light-primary text-light-on-primary py-gutter-xs px-gutter-md md:px-gutter-lg">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
        <p className="font-body text-body-md flex items-center gap-gutter-xs">
          <Icon name="schedule" className="text-[16px]" />
          <span>Mon–Sat 8:00 AM – 10:00 PM · Sun 9:00 AM – 6:00 PM</span>
        </p>
        <p className="font-body text-body-md flex items-center gap-gutter-xs">
          <Icon name="call" className="text-[16px]" />
          <span>
            Pharmacist Desk:{' '}
            <span className="font-mono text-mono-sm tabular-nums">(555) 234-8910</span>
          </span>
        </p>
      </div>
    </div>
  );
}