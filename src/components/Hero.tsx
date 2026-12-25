import { Button } from "./ui/button";
import PurchaseDemo from "./PurchaseDemo";

export default function Hero() {
  return (
    <section id="home" className="pb-14 lg:pb-20">
      <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-7 px-5 pt-10 sm:px-8 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:px-10 lg:pt-14">
        <h1 className="text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl">I build the software businesses run on</h1>
        <div>
          <p className="max-w-md text-lg text-pretty">
            Procurement, billing, online ordering and booking systems. I take them from the first requirement to a live
            server, and look after them once people use them.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button size="lg" className="h-12 px-6 text-base" asChild>
              <a href="#contact">Discuss a project</a>
            </Button>
            <Button size="lg" variant="outline" className="h-12 border-foreground bg-transparent px-6 text-base" asChild>
              <a href="#work">See the work</a>
            </Button>
          </div>
          <p className="mt-6 font-medium">3.5 years, eight applications, based in Chennai</p>
        </div>
      </div>

      <PurchaseDemo caption="One purchase moving through ProcureZen, a procurement platform at Krya Solutions. I delivered these six modules." />
    </section>
  );
}
