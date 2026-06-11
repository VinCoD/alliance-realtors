import type { Metadata } from "next"; import { CTA, PageHero, PropertyCard } from "@/components"; import { properties } from "@/data";
export const metadata:Metadata={title:"Homes for Sale",description:"Explore exceptional homes represented by Alliance Realtors."};
export default function Properties(){return <><PageHero eyebrow="Curated residences" title="Properties" text="Discover homes selected for their character, quality, and sense of place."/><section className="content"><div className="property-grid">{properties.map(p=><PropertyCard p={p} key={p.slug}/>)}</div></section><CTA/></>}
