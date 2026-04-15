export function ContactMiniForm() {
  return (
    <div className="rounded-[28px] bg-brand-muted p-6">
      <h3 className="text-2xl font-bold text-brand-ink">Send Us Message</h3>
      <div className="mt-5 space-y-4">
        {["Full name", "Email Address", "Phone Number"].map((placeholder) => (
          <input key={placeholder} className="w-full rounded-2xl border border-white bg-white px-4 py-3 outline-none" placeholder={placeholder} />
        ))}
        <textarea className="min-h-40 w-full rounded-2xl border border-white bg-white px-4 py-3 outline-none" placeholder="Your Message" />
        <button className="rounded-xl bg-brand px-5 py-3 font-semibold text-white">Send Message</button>
      </div>
    </div>
  );
}
