import { createElement, type ComponentType } from 'react';
import { siteLabels, type SiteContent, type SiteLabels } from '@/content/site';
import { Hero } from '@/sections/Hero/Hero';
import { Reel } from '@/sections/Reel/Reel';
import { Bio } from '@/sections/Bio/Bio';
import { Awards } from '@/sections/Awards/Awards';
import { Contact } from '@/sections/Contact/Contact';

export type SectionSlotProps = {
  id: string;
  label: string;
  content: SiteContent;
  labels: SiteLabels;
};

export type SectionConfig = {
  id: string;
  label: string;
  Component: ComponentType<SectionSlotProps>;
};

function HeroSection({ id, content }: SectionSlotProps) {
  return createElement(Hero, {
    id,
    name: content.person.name,
    tagline: content.person.tagline,
  });
}

function ReelSection({ id, label, content, labels }: SectionSlotProps) {
  return createElement(Reel, {
    id,
    heading: label,
    clips: content.clips,
    playPrefix: labels.clipPlayPrefix,
  });
}

function BioSection({ id, label, content }: SectionSlotProps) {
  return createElement(Bio, {
    id,
    heading: label,
    paragraphs: content.bio,
    photo: content.person.photo,
  });
}

function AwardsSection({ id, label, content, labels }: SectionSlotProps) {
  return createElement(Awards, {
    id,
    heading: label,
    awards: content.awards,
    resultLabels: labels.awardResults,
  });
}

function ContactSection({ id, label, content }: SectionSlotProps) {
  return createElement(Contact, {
    id,
    heading: label,
    email: content.contact.email,
    links: content.contact.links,
    note: content.contact.note,
  });
}

// Reorder or remove any section here as a one-line change.
export const sections: SectionConfig[] = [
  { id: 'hero', label: siteLabels.sections.hero, Component: HeroSection },
  { id: 'reel', label: siteLabels.sections.reel, Component: ReelSection },
  { id: 'bio', label: siteLabels.sections.bio, Component: BioSection },
  { id: 'awards', label: siteLabels.sections.awards, Component: AwardsSection },
  { id: 'contact', label: siteLabels.sections.contact, Component: ContactSection },
];
