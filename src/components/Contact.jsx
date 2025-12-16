export default function ContactUs() {
  return (
    <section className="bg-white py-20" id="Contact">
      <div className="mx-auto max-w-3xl px-6">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-gray-900">
            Contact <span className="text-blue-600">With</span> Us
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Ready to make a move? Let’s build your future together
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* Name & Email */}
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-700">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-700">
                Your Email
              </label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="mb-2 block text-sm text-gray-700">Message</label>
            <textarea
              rows="6"
              placeholder="Message"
              className="w-full resize-none rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Button */}
          <div className="text-center">
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-8 py-3 text-sm font-medium text-white transition hover:bg-blue-500"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
