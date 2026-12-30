import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Left side animated images */}
          <div className="grid w-full grid-cols-2 gap-4 md:w-1/3">
            <div className="animate-float overflow-hidden rounded-lg bg-[#f4f8fd] p-2 shadow-md transition-transform duration-300 hover:scale-105">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={500}
                className="h-44 w-full rounded-md object-cover sm:h-52"
              />
            </div>
            <div className="animate-float-delay-1 mt-6 overflow-hidden rounded-lg bg-[#f4f8fd] p-2 shadow-md transition-transform duration-300 hover:scale-105">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={500}
                className="h-44 w-full rounded-md object-cover sm:h-52"
              />
            </div>
          </div>

          {/* Center content */}
          <div className="z-20 my-2 w-full text-center md:my-0 md:w-1/3">
            <h2 className="mb-3 text-3xl font-bold text-[#00418d]">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side animated images */}
          <div className="grid w-full grid-cols-2 gap-4 md:w-1/3">
            <div className="animate-float-delay-2 mt-6 overflow-hidden rounded-lg bg-[#f4f8fd] p-2 shadow-md transition-transform duration-300 hover:scale-105">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={500}
                className="h-44 w-full rounded-md object-cover sm:h-52"
              />
            </div>
            <div className="animate-float overflow-hidden rounded-lg bg-[#f4f8fd] p-2 shadow-md transition-transform duration-300 hover:scale-105">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={500}
                className="h-44 w-full rounded-md object-cover sm:h-52"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
