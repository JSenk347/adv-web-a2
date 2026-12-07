/**
 * Loading animation shown until the data arrives.
 * @owner Jordan
 */
export default function Loading() {
  return (
    <div className="flex justify-center p-16" role="status" aria-label="Loading">
      <span className="loading loading-spinner loading-lg" />
    </div>
  );
}
