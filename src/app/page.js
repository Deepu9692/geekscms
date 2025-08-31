import { Pencil, Layers, FileText } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gray-50 p-10">
      {/* Background Blog Icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10">
        <FileText size={400} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">
          Manage your content with ease
        </h1>
        <p className="text-lg text-gray-600 mb-10">
          Streamline your content workflow and simplify how you manage everything in one place.
        </p>

        {/* Feature Icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          {/* Pencil Icon Feature */}
          <div className="flex flex-col items-center">
            <Pencil size={50} className="text-blue-600" />
            <h2 className="mt-4 text-xl font-semibold">Intuitive Editor</h2>
            <p className="text-gray-600 mt-2">
              Create and edit content with a user-friendly interface.
            </p>
          </div>

          {/* Layers Icon Feature */}
          <div className="flex flex-col items-center">
            <Layers size={50} className="text-green-600" />
            <h2 className="mt-4 text-xl font-semibold">Flexible Layouts</h2>
            <p className="text-gray-600 mt-2">
              Organize content effortlessly with customizable structures.
            </p>
          </div>

          {/* Blog Icon Feature */}
          <div className="flex flex-col items-center">
            <FileText size={50} className="text-purple-600" />
            <h2 className="mt-4 text-xl font-semibold">Content Hub</h2>
            <p className="text-gray-600 mt-2">
              Manage all your blogs and articles in one central place.
            </p>
          </div>
        </div>

        {/* New Section */}
        <h2 className="text-3xl font-bold mb-4">
          Ready to transform your content journey?
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Join the thousands of content creators like you to create blogs effortlessly and grow your audience.
        </p>

        {/* Two Buttons Centered */}
        <div className="flex justify-center gap-6 mb-10">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition">
            🚀 Try it out
          </button>
          <button className="px-6 py-3 bg-gray-200 text-gray-800 rounded-xl shadow-md hover:bg-gray-300 transition">
            ✨ Learn more
          </button>
        </div>

        {/* Email Input Box */}
        <div className="flex flex-col items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full md:w-96 px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button className="px-6 py-3 bg-green-600 text-white rounded-xl shadow-md hover:bg-green-700 transition">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
