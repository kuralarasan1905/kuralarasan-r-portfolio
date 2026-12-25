const links = [
  ["LinkedIn", "https://www.linkedin.com/in/kuralarasan-r-45a1271ab"],
  ["GitHub", "https://github.com/kuralarasan1905"],
  ["For recruiters", "/hire"],
  ["Download CV", "/resume.pdf"],
];

export default function Footer() {
  return (
    <footer className="bg-[#0d2b22] py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-5 px-5 sm:px-8 lg:px-10">
        <p>© {new Date().getFullYear()} Kuralarasan R</p>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {links.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
