"use client";

import Hero from "./Hero";

type HeroProps = {
  name?: string;
  highlight?: string;
  subtitle?: string;
};

export default function HeroClient(props: HeroProps) {
  return <Hero {...props} />;
}
