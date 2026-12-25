"use client";

import { Component, type ReactNode } from "react";
import Image from "next/image";

type Props = { slug: string; lost: boolean; children: ReactNode };

/** Shows the still picture when 3D cannot start, or stops working on this device. */
export default class SceneGuard extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed && !this.props.lost) return this.props.children;
    return <Image src={`/work/${this.props.slug}.jpg`} alt="" fill sizes="100vw" className="object-contain" />;
  }
}
