import QuizCard from "@/components/ui/QuizCard";
import { supabase } from "@/lib/supabase";
import type { Quiz } from "@/types/database";

export default async function QuizList() {
  const { data: quizzes, error } = await supabase
    .from("quizzes")
    .select("*")
    .order("id");

  if (error) {
    console.error("Failed to fetch quizzes:", error.message);
    return (
      <section className="w-full py-16 text-center text-red-400">
        <p>Failed to load quizzes.</p>
        <p className="mt-2 text-xs text-red-500">{error.message}</p>
      </section>
    );
  }

  if (!quizzes || quizzes.length === 0) {
    return (
      <section className="w-full py-16 text-center text-[#888888]">
        No quizzes found. Check that your Supabase table has data and an RLS read policy.
      </section>
    );
  }

  return (
    <section className="w-full py-16">
      {/* Quiz Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {(quizzes as Quiz[]).map((quiz) => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
      </div>
    </section>
  );
}
