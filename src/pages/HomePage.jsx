export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      <h1 className="text-5xl font-bold text-white mb-4">
        Welcome to QuizGlide
      </h1>
      <p className="text-xl text-white mb-8">
        Test your knowledge with our interactive quizzes
      </p>
      <div className="flex gap-4">
        <a
          href="/login"
          className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition"
        >
          Login
        </a>
        <a
          href="/signup"
          className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-blue-600 transition"
        >
          Sign Up
        </a>
      </div>
    </div>
  );
}
