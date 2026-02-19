import Image from "next/image";
import { CircleQuestionMark } from "lucide-react"; 


interface Quiz {
  id: number;
  name: string;
  category: string;
  description: string;
  type: string;
  questionNumber: number;
  image: string;
}

interface QuizCardProps {
  quiz: Quiz;
}

export default function QuizCard({ quiz }: QuizCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-[#1f1f1f] bg-[#0a0a0a] transition-all duration-300 hover:border-[#00e5ff]/30 hover:bg-zinc-900/50 hover:shadow-lg hover:shadow-[#00e5ff]/5">
      {/* Image Section */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={quiz.image}
          alt={quiz.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-transparent to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute left-3 top-3">
          <span className="rounded-full border border-[#1f1f1f] bg-[#030303]/80 px-3 py-1 text-xs font-medium text-[#00e5ff] backdrop-blur-sm">
            {quiz.category}
          </span>
        </div>
        
        {/* Type Badge */}
        <div className="absolute right-3 top-3">
          <span className="rounded-full border border-[#1f1f1f] bg-[#030303]/80 px-3 py-1 text-xs font-medium text-[#ffffff] backdrop-blur-sm">
            {quiz.type}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        <h3 className="mb-2 bg-linear-to-b from-white to-[#888888] bg-clip-text text-lg font-bold tracking-tight text-transparent">
          {quiz.name}
        </h3>
        
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-[#888888]">
          {quiz.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#00e5ff]">
              {quiz.questionNumber} questions
            </span>
          </div>

          <button className="rounded-md bg-transparent border border-[#1f1f1f] px-4 py-2 text-sm font-medium text-white transition-all hover:bg-[#111111] hover:border-[#00e5ff]/50">
            Start Quiz
          </button>
        </div>
      </div>

      {/* Subtle glow effect on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-[#00e5ff]/50 to-transparent" />
      </div>
    </div>
  );
}
