export function SiteLogo() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 2.5 14.4 9l6.6 2.4L14.4 14 12 20.5 9.6 14 3 11.4 9.6 9 12 2.5Z" fill="currentColor" />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight text-foreground">
        AIWork<span className="text-primary">Simple</span>
      </span>
    </span>
  );
}
