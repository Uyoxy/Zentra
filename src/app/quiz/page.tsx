import { QuizContainer } from "@/components/quiz/quiz-container";

export const metadata = {
  title: "Quiz preview",
  description: "Try a sample Zentra knowledge check",
};

export default function QuizPage() {
  return (
    <main className="min-h-screen bg-background">
      <QuizContainer />
    </main>
  );
}
