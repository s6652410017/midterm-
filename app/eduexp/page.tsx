import InstagramButton from "@/components/InstagramButton";
import FacebookButton from "@/components/FacebookButton";


export default function EduExpPage() {
  return (
    <main className="min-h-screen flex bg-black text-white">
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

      <section className="flex-1 p-10">
        <h2 className="text-3xl font-bold mb-6">
          Education & <span className="text-orange-500">Experience</span>
        </h2>

        <div className="space-y-6">
          <div>
            <p className="text-orange-500 font-semibold">2022 - Present</p>
            <h3 className="font-bold">Designer</h3>
            <p className="text-gray-400 text-sm">Student</p>
            <h3 className="font-bold mt-1">Small version Web Developer</h3>
            <p className="text-gray-400 text-sm">Studdent</p>
          </div>

          <div>
            <p className="text-orange-500 font-semibold">2022 - 2025</p>
            <h3 className="font-bold">
              Students who study with the system write code
            </h3>
            <p className="text-gray-400 text-sm">Southeast Asia University</p>
          </div>

          <div>
            <p className="text-orange-500 font-semibold">2016 - 2021</p>
            <h3 className="font-bold">School</h3>
            <p className="text-gray-400 text-sm">RATTANAKOSINSOMPHODBANKKHUNTIAN School</p>
          </div>
        </div>
      </section>
    </main>
  );
}
