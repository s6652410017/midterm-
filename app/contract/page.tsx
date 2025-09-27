import InstagramButton from "@/components/InstagramButton";
import FacebookButton from "@/components/FacebookButton";


export default function ContractPage() {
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

     <div className="min-h-screen bg-black text-white flex items-center justify-center p-10"> 
        <div className="w-full max-w-6xl">  
            <h2 className="text-3xl font-bold mb-2"> Contact <span className="text-orange-500">Me</span> 
            </h2> <p className="text-gray-400 mb-8">Let&apos;s Go pum pum </p> 
            <form className="space-y-8"> 
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10"> <input type="email" placeholder="Email" className="bg-transparent border-b border-gray-500 focus:outline-none focus:border-orange-500 p-3 w-full" /> 
                <input type="text" placeholder="Phone" className="bg-transparent border-b border-gray-500 focus:outline-none focus:border-orange-500 p-3 w-full" /> </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10"> <input type="text" placeholder="Name" className="bg-transparent border-b border-gray-500 focus:outline-none focus:border-orange-500 p-3 w-full" />
                 <input type="text" placeholder="Adress" className="bg-transparent border-b border-gray-500 focus:outline-none focus:border-orange-500 p-3 w-full" /> </div> 
                 <textarea placeholder="Content" rows={5} className="w-full bg-transparent border-b border-gray-500 focus:outline-none focus:border-orange-500 p-3" /> 
                 <div className="flex items-center space-x-2"> <input type="checkbox" id="newsletter" className="accent-orange-500" /> 
                 <label htmlFor="newsletter" className="text-sm text-gray-400"> I would like to receive the newsletter. 
                  <button type="submit" className="bg-orange-500 text-black font-bold py-3 px-10 rounded-md hover:bg-orange-600 transition" > Submit </button> 
                  </label> 
                  </div>
                   </form>
                </div> 
                </div>
       </div>
         );
          }