import Image from "next/image";
import Link from "next/link";
import { RESUME_URL } from "@/lib/links";

const PROOF = [
  { value: "5 products", text: "led across supply chain, manufacturing and AI" },
  { value: "270 test cases", text: "validated across 18 modules of the supply chain platform" },
  { value: "90–100%", text: "sprint velocity accuracy at Satu Dental" },
];

export function Hero() {
  return (
    <header className="pt-24 lg:pt-28">
      <div className="px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
        <div className="self-center py-6 lg:col-span-7 lg:py-16">
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            I research how work gets done, then make it digital.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
            I&apos;m Arif Hidayat, Product Manager at PT Kalbe Farma. I lead{" "}
            <span className="font-semibold text-ink">research and digitalization</span>:
            finding the right solution for each business problem, then turning
            manual work into digital products.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/case-studies/oneplan" className="btn">
              Read the case study
            </Link>
            {RESUME_URL && (
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="link">
                View resume
              </a>
            )}
          </div>
        </div>
        <Image
          width={419}
          height={673}
          priority
          alt="Arif Hidayat"
          src="/image/profile-cutout.webp"
          className="h-96 w-auto self-end justify-self-center lg:col-span-5 lg:h-[34rem] lg:justify-self-end"
        />
      </div>
      </div>
      <div className="bg-deep px-6 text-white lg:px-8">
        <dl className="mx-auto grid max-w-6xl gap-8 py-12 md:grid-cols-3">
          {PROOF.map((item) => (
            <div key={item.value} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 max-w-[17rem] text-paper">{item.text}</dt>
              <dd className="text-3xl font-bold tracking-tight text-sky">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

export default Hero;
