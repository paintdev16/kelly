export function Writing({ children }: { children: string }) {
  return <span>
    <span className="sr-only">{children}</span>
    <span aria-hidden="true" data-writing={children}>
      <span/><span className="invisible"/>
    </span>
  </span>
}

