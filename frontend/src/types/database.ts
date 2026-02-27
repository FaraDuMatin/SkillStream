export type Quiz = {
  id: number;
  name: string;
  category: string;
  description: string;
  type: string;
  question_number: number;
  image: string;
};

export type Database = {
  public: {
    Tables: {
      quizzes: {
        Row: Quiz;
        Insert: Omit<Quiz, "id"> & { id?: number };
        Update: Partial<Quiz>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};



