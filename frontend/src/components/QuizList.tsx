import QuizCard from "@/components/ui/QuizCard";
import quizData from "@/app/data/dummyData.json";

interface Quiz {
  id: number;
  name: string;
  category: string;
  description: string;
  type: string;
  questionNumber: number;
  image: string;
}

export default function QuizList() {
  const quizzes: Quiz[] = quizData;

  return (
    <section className="w-full py-16">

      {/* Quiz Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
      </div>

      
    </section>
  );
}
