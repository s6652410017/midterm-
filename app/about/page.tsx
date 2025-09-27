import InstagramButton from "@/components/InstagramButton";
import FacebookButton from "@/components/FacebookButton";


export default function AboutPage() {
  return (
    <div className="min-h-screen flex bg-black text-white">
      <aside className="w-72 bg-neutral-900 p-8 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <h2 className="text-orange-500 font-bold text-lg">Pattarapol</h2>
          <p className="text-sm">STU ID: 6652410017</p>
          <p className="text-gray-400 text-sm">Junior Developer</p>

        <div className="flex justify-center items-center mt-10 space-x-2">
                  <InstagramButton href="https://www.instagram.com/username" />
                  <FacebookButton href="https://www.facebook.com/username" />
        </div>

          <button className="bg-orange-500 text-black font-bold py-2 px-6 rounded-md hover:bg-orange-600 transition">
            HIRE ME
          </button>
        </div>
      </aside>

      <div className="flex-1 ml-10">
        <h1 className="text-4xl font-bold">
          About <span className="text-orange-400">Me</span>
        </h1>
        <p className="mt-6 text-lg font-semibold">
          I find fulfillment in blending visual design with the power of coding
          to create meaningful experiences.
        </p>
        <p className="mt-4 text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime
          tempora at neque a adipisci nulla voluptatem? Mollitia, officiis,
          architecto earum voluptates obcaecati corrupti voluptatem.
        </p>
      </div>
    </div>
  );
}
