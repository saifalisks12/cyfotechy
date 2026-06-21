export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-6 h-6 rounded-full border-2 border-primary border-t-transparent animate-spin" role="status" aria-label="Loading" />
    </div>
  )
}
