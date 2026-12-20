export function PrintFooter() {
  const platformName = "NAGCHI MATH ACADEMY"
  const platformUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://math-sophos.vercel.app").replace(/^https?:\/\//, "")

  return (
    <div className="mt-12 pt-6 border-t-2 border-black print:border-black">
      <div className="text-center space-y-1">
        <div className="font-bold text-lg text-black tracking-wide">{platformName}</div>
        <div className="text-sm text-gray-600">{platformUrl}</div>
      </div>
    </div>
  )
}
