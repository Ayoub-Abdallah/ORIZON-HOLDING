import type { StaticImageData } from "next/image";
import aiThumb from "@/public/images/landing/ai.webp";
import cloudThumb from "@/public/images/landing/cloud.webp";
import dataThumb from "@/public/images/landing/data.webp";
import erpThumb from "@/public/images/landing/erp.webp";
import productsThumb from "@/public/images/landing/products.webp";
import securityThumb from "@/public/images/landing/security.webp";
import softwareThumb from "@/public/images/landing/software.webp";
import ai from "@/public/images/pages/ai.webp";
import cloud from "@/public/images/pages/cloud.webp";
import data from "@/public/images/pages/data.webp";
import erp from "@/public/images/pages/erp.webp";
import products from "@/public/images/pages/products.webp";
import security from "@/public/images/pages/security.webp";
import software from "@/public/images/pages/software.webp";

/** Artwork per division slug: `hero` for the page banner, `thumb` for cards and lists. */
export const divisionArt: Record<string, { hero: StaticImageData; thumb: StaticImageData }> = {
  intelligence: { hero: ai, thumb: aiThumb },
  "software-engineering": { hero: software, thumb: softwareThumb },
  "digital-products": { hero: products, thumb: productsThumb },
  "data-platforms": { hero: data, thumb: dataThumb },
  "cloud-infrastructure": { hero: cloud, thumb: cloudThumb },
  cybersecurity: { hero: security, thumb: securityThumb },
  "enterprise-systems": { hero: erp, thumb: erpThumb },
};
