import QuizList from "@/components/QuizList";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030303] font-sans">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-2 text-center">
        <h1 className="mb-6 bg-linear-to-b from-white to-[#888888] bg-clip-text text-5xl font-bold tracking-tighter text-transparent md:text-7xl">
          SkillStream
        </h1>
      </section>
      {/* Divider */}
      <div className="mx-auto h-px max-w-6xl bg-linear-to-r from-transparent via-[#1f1f1f] to-transparent" />

      {/* Quiz List Section */}
      <div className="mx-auto max-w-6xl px-6">
        <QuizList />
      </div>
    </div>
  );
}


