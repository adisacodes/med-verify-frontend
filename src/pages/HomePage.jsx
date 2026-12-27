import { Link } from "react-router-dom";
import heroImage from "../assets/hero.jpg";

const STEPS = [
  {
    title: "Search",
    text: "Look up a medicine by name, active ingredient, or registration number.",
    to: "/search",
    cta: "Search a medicine",
  },
  {
    title: "Verify",
    text: "Type the registration number from the packaging to see if it is on the register and when it expires.",
    to: "/verify",
    cta: "Verify a number",
  },
  {
    title: "Report",
    text: "Saw something suspicious? Report it. Reports are reviewed before they appear on the public map.",
    to: "/reports",
    cta: "See reports",
  },
];

function HomePage() {
  return (
    <div>
      {/* Full-width banner with the photo as the background */}
      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Dark tint so the white text stays readable on any photo */}
        <div className="absolute inset-0 bg-gray-900/65" />

        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:py-24">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Is your medicine on Kenya's register?
          </h1>
          <p className="mt-3 max-w-xl text-lg text-gray-100">
            Check a medicine against the Pharmacy and Poisons Board's register
            of registered products in a few seconds. No account needed.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/search"
              className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
            >
              Search a medicine
            </Link>
            <Link
              to="/verify"
              className="rounded-lg bg-white px-5 py-2.5 font-medium text-gray-800 hover:bg-gray-100"
            >
              Verify a number
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >
              <h2 className="font-semibold text-gray-900">{step.title}</h2>
              <p className="mt-2 text-sm text-gray-600">{step.text}</p>
              <Link
                to={step.to}
                className="mt-3 inline-block text-sm font-medium text-blue-600 hover:underline"
              >
                {step.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-900">
          <h2 className="font-semibold">What this app can and can't tell you</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              A match means the product is registered in Kenya. It can't
              confirm that the specific pack in your hand is genuine.
            </li>
            <li>
              Not finding a product doesn't prove it is fake. It may be
              unregistered, or the number may be mistyped. Be cautious and ask
              a pharmacist.
            </li>
            <li>
              Register data comes from the PPB's public product register,
              copied in September 2026. Products registered since then may not
              appear yet.
            </li>
            <li>
              MedVerify is an independent project and is not affiliated with
              the Pharmacy and Poisons Board.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default HomePage;