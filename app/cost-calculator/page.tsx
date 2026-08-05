"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Footer } from "@/components/sections/Footer";
import { PageEnquiry } from "@/components/layout/PageChrome";

const propertyTypes = [
  "Apartment",
  "Villa",
  "Penthouse",
  "Office",
  "Retail / Hospitality",
] as const;
const scales = ["Compact", "Family-scale", "Expansive"] as const;
const finishes = [
  "Refined essentials",
  "Elevated detail",
  "Statement luxury",
] as const;
const collections = [
  "Essential",
  "Premium",
  "Luxury",
  "Signature",
  "Bespoke",
] as const;
const bands = [
  "A considered foundation for thoughtful living.",
  "A tailored premium scope with richer material presence.",
  "A luxury-led investment composed for lasting distinction.",
  "A signature commission under senior design direction.",
  "A bespoke, consultation-led brief without catalogue limits.",
] as const;

export default function CostCalculatorPage() {
  const [propertyType, setPropertyType] =
    useState<(typeof propertyTypes)[number]>("Apartment");
  const [scale, setScale] = useState<(typeof scales)[number]>("Compact");
  const [finish, setFinish] =
    useState<(typeof finishes)[number]>("Refined essentials");

  const index = useMemo(() => {
    const finishBoost = finishes.indexOf(finish);
    const scaleBoost =
      scale === "Family-scale" ? 1 : scale === "Expansive" ? 2 : 0;
    return Math.min(4, finishBoost + scaleBoost);
  }, [finish, scale]);

  const collection = collections[index];
  const band = bands[index];

  return (
    <>
      <section className="page-gutter mx-auto max-w-[1100px] pb-16 pt-36">
        <p className="luxury-eyebrow text-champagne">Planning guide</p>
        <h1 className="luxury-heading mt-4 max-w-3xl text-4xl text-foreground md:text-6xl">
          Find your LuxLayer starting point.
        </h1>
        <p className="luxury-body mt-5 max-w-2xl text-muted">
          A private recommendation — never a published price list. Your proposal
          is shaped by site conditions, scope, and the collection you choose.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <label className="block">
            <span className="luxury-label">Property type</span>
            <select
              className="luxury-input"
              value={propertyType}
              onChange={(e) =>
                setPropertyType(e.target.value as (typeof propertyTypes)[number])
              }
            >
              {propertyTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="luxury-label">Scale</span>
            <select
              className="luxury-input"
              value={scale}
              onChange={(e) =>
                setScale(e.target.value as (typeof scales)[number])
              }
            >
              {scales.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="luxury-label">Finish ambition</span>
            <select
              className="luxury-input"
              value={finish}
              onChange={(e) =>
                setFinish(e.target.value as (typeof finishes)[number])
              }
            >
              {finishes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-12 border border-champagne/50 bg-layer p-8 md:p-10">
          <p className="luxury-eyebrow text-champagne">Recommended collection</p>
          <h2 className="luxury-heading mt-3 text-4xl md:text-5xl">{collection}</h2>
          <p className="luxury-body mt-4 max-w-xl text-muted">{band}</p>
          <Link
            href={`/collections/${collection.toLowerCase()}`}
            className="mt-6 inline-block text-[11px] uppercase tracking-[0.22em] text-champagne hover:text-charcoal"
          >
            Explore {collection} →
          </Link>
        </div>
      </section>

      <PageEnquiry
        title="Continue with a consultation"
        defaults={{
          preferredCollection: collection,
          propertyType:
            propertyType === "Retail / Hospitality" ? "Showroom" : propertyType,
        }}
      />
      <Footer />
    </>
  );
}
