export default function Contact() {
  return (
    <div className="max-w-md mx-auto mt-20 bg-[#dcc8ae] p-6 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center text-black">Contact Us</h1>
      <form className="space-y-4">
        <input type="text" placeholder="Your Name" className="w-full border p-2 rounded-md bg-[#2f2f2f]" />
        <input type="email" placeholder="Your Email" className="w-full border p-2 rounded-md bg-[#2f2f2f]" />
        <textarea placeholder="Your Message" rows="4" className="w-full border p-2 rounded-md bg-[#2f2f2f]"></textarea>
        <button type="submit" className="w-full bg-yellow-500 py-2 rounded-md hover:bg-yellow-400">
          Send
        </button>
      </form>
    </div>
  );
}