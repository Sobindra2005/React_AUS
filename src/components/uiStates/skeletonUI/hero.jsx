
export default function HeroSkeleton() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#eae8e1]">

      {/* Background Image Skeleton */}
      <div className="absolute inset-0">
        <div className="h-full w-full animate-pulse bg-gradient-to-br from-gray-200 via-gray-300 to-gray-200" />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#eae8e1] via-[#eae8e1]/95 via-[42%] to-transparent" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1305px] items-center px-6 lg:px-0">

        <div className="w-full max-w-[480px]">

          {/* Eyebrow Skeleton */}
          <div className="mb-7 flex items-center gap-5">
            <div className="h-3 w-28 animate-pulse rounded bg-gray-300" />
            <div className="h-px w-10 animate-pulse bg-gray-300" />
          </div>

          {/* Title Skeleton */}
          <div className="space-y-3">
            <div className="h-[55px] w-[230px] animate-pulse rounded-md bg-gray-300 md:h-[68px] md:w-[260px]" />
            <div className="h-[55px] w-[350px] max-w-full animate-pulse rounded-md bg-gray-300 md:h-[68px] md:w-[440px]" />
          </div>

          {/* Description Skeleton */}
          <div className="mt-7 space-y-3">
            <div className="h-3 w-[340px] max-w-full animate-pulse rounded bg-gray-300" />
            <div className="h-3 w-[260px] max-w-full animate-pulse rounded bg-gray-300" />
          </div>

          {/* CTA Button Skeleton */}
          <div className="mt-8 flex h-12 w-[142px] animate-pulse items-center justify-between rounded-full bg-gray-300 px-6">
            <div className="h-3 w-16 rounded bg-gray-400/60" />
            <div className="h-4 w-4 rounded-full bg-gray-400/60" />
          </div>

          {/* Features Skeleton */}
          <div className="mt-14 flex flex-wrap gap-x-7 gap-y-5">

            {/* Feature 1 */}
            <div className="flex items-start gap-2.5">
              <div className="h-5 w-5 animate-pulse rounded bg-gray-300" />
              <div className="space-y-2">
                <div className="h-3 w-24 animate-pulse rounded bg-gray-300" />
                <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-2.5">
              <div className="h-5 w-5 animate-pulse rounded bg-gray-300" />
              <div className="space-y-2">
                <div className="h-3 w-24 animate-pulse rounded bg-gray-300" />
                <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-2.5">
              <div className="h-5 w-5 animate-pulse rounded bg-gray-300" />
              <div className="space-y-2">
                <div className="h-3 w-20 animate-pulse rounded bg-gray-300" />
                <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
              </div>
            </div>

          </div>

          {/* Pagination Skeleton */}
          <div className="mt-11 flex items-center gap-4">

            <div className="h-9 w-9 animate-pulse rounded-full border border-gray-300 bg-gray-200" />

            <div className="h-4 w-12 animate-pulse rounded bg-gray-300" />

            <div className="h-9 w-9 animate-pulse rounded-full border border-gray-300 bg-gray-200" />

          </div>

        </div>
      </div>

      {/* Decorative Text Skeleton */}
      <div className="absolute right-[17%] top-[38%] z-10 hidden md:block">
        <div className="flex flex-col items-center gap-3">
          <div className="h-7 w-20 animate-pulse rounded bg-white/50" />
          <div className="h-7 w-28 animate-pulse rounded bg-white/50" />
          <div className="h-7 w-24 animate-pulse rounded bg-white/50" />
          <div className="mt-2 h-px w-12 animate-pulse bg-white/60" />
        </div>
      </div>

      {/* Floating Chat Button Skeleton */}
      <div className="fixed bottom-5 right-5 z-50 h-12 w-12 animate-pulse rounded-2xl bg-gray-400" />

    </section>
  );
}
