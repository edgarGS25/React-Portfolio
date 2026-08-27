import Technology from "../../components/Technology/Technology";

export default function Contact() {
  return (
    <section id="contacto" className="mb-5 w-full px-6">
      <h4 className="mb-5 text-3xl font-bold text-zinc-900 md:text-4xl">Contact me</h4>

      <form
        action="https://formsubmit.co/1f63385106487de6637c43e15af8b210"
        method="POST"
        className="mb-5 w-full"
      >
        <div className="mb-5 flex flex-col gap-3 md:flex-row">
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Name and Last Name"
            required
            className="h-[50px] w-full rounded-xl border border-slate-400 bg-white px-4 text-base outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />

          <input
            type="email"
            id="email"
            name="email"
            placeholder="E-mail"
            required
            className="h-[50px] w-full rounded-xl border border-slate-400 bg-white px-4 text-base outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
        </div>

        <div>
          <textarea
            id="message"
            name="message"
            placeholder="Message"
            required
            className="mb-5 h-[200px] w-full rounded-xl border border-slate-400 bg-white p-4 text-base outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          ></textarea>
          <button
            type="submit"
            className="h-[50px] w-[100px] rounded-xl bg-zinc-900 font-semibold text-white transition duration-300 hover:scale-105 hover:bg-zinc-700"
          >
            Submit
          </button>
        </div>
      </form>

      <h4 className="mb-5 text-3xl font-bold text-zinc-900 md:text-4xl">My social media</h4>
      <div className="flex gap-4">
        <a href="https://www.linkedin.com/in/edgar-garc%C3%ADa-a91898289/" target="_blank" rel="noreferrer">
          <Technology technology="linkedin" className="h-12 w-12" />
        </a>
        <a href="https://github.com/edgarGS25" target="_blank" rel="noreferrer">
          <Technology technology="github" className="h-12 w-12" />
        </a>
      </div>
    </section>
  );
}
