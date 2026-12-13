// shown on top of the page while draft mode is on
export function PreviewBar() {
  return (
    <div className="preview-bar" role="status">
      Preview: you are seeing unpublished changes.{' '}
      {/* plain <a>, not <Link>: it has to hit the route handler */}
      <a href="/api/preview/exit">Exit preview</a>
    </div>
  );
}
