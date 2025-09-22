export default function HomePage() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-bold text-blue-600">Welcome to My Website</h2>
        <p className="mt-4 text-gray-700">
          This is a simple Next.js 15 project with Tailwind CSS and TypeScript.
        </p>
      </div>
      <img
        src="https://via.placeholder.com/250"
        alt="Exercising"
        className="rounded-lg shadow-md"
      />
    </div>
  );
}
