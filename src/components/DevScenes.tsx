"use client";

import dynamic from "next/dynamic";
import Scene3D from "./Scene3D";

const CodeModel = dynamic(() => import("./model/CodeModel"), { ssr: false });
const StackModel = dynamic(() => import("./model/StackModel"), { ssr: false });
const HelloModel = dynamic(() => import("./model/HelloModel"), { ssr: false });

/** Beside the work heading. Wide screens only: on a phone the projects come straight after the heading. */
export const CodeScene = () => (
  <Scene3D slug="scene-code" label="Lines of code are typed and become a working order screen" className="hidden h-[23rem] lg:block">
    {(state) => <CodeModel {...state} />}
  </Scene3D>
);

export const StackScene = () => (
  <figure className="self-center">
    <Scene3D slug="scene-stack" label="Four layers of one system: screens, business rules, data and server" className="h-80 lg:h-[36rem]">
      {(state) => <StackModel {...state} />}
    </Scene3D>
    <figcaption className="mt-2 text-center text-muted-foreground text-pretty">
      Full stack means I build all four layers, so one person answers for all of it.
    </figcaption>
  </figure>
);

/** Under the contact details. Wide screens only: on a phone the form comes next. */
export const HelloScene = ({ sent }: { sent: boolean }) => (
  <Scene3D slug="scene-hello" fit="cover" label="3D drawing of Kuralarasan waving hello" className="mt-8 hidden aspect-[16/9] overflow-hidden rounded-lg bg-[#dfe8e3] lg:block">
    {(state) => <HelloModel sent={sent} {...state} />}
  </Scene3D>
);
