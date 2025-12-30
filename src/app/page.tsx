import Flashcard from "@/components/Flashcard";

const data = {
  question: 'What is a closure?',
  answer: "A function with access to its outer scope.",
  iconSrc: "/js-logo.svg"
}

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Flashcard
          front={data.question}
          back={data.answer}
          iconSrc={data.iconSrc}
        />
      </main>
    </div>
  );
}
