import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Project content model.
 *
 * Rules for authors (see docs/CONTENT.md):
 * - Only verified facts. Leave a field out rather than guess.
 * - `status` must reflect reality (no implied releases or milestones).
 * - Media `kind` says honestly what an image is (final art vs. a dev capture).
 */

const stack = z.enum(['cpp', 'blueprint', 'unity']);

const status = z.enum([
  'in-development', // actively being built
  'vertical-slice', // a playable slice exists; not a full game
  'build-available', // a downloadable build is published (e.g. itch.io)
  'complete', // finished project, no public build
  'archived', // no longer developed
]);

const link = z.object({
  label: z.string(),
  href: z.url(),
});

export const collections = {
  projects: defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '*.md' }),
    schema: ({ image }) => {
      // Media is either an optimised asset (`src`, under src/assets/) or a legacy
      // public file whose URL must not change (`legacySrc`, /images/*.jpg).
      // They are separate fields because image() claims every string it sees.
      const legacySrc = z.string().regex(/^\/images\/[\w.-]+\.(jpg|png|webp)$/);

      const media = z
        .object({
          src: image().optional(),
          legacySrc: legacySrc.optional(),
          alt: z.string().min(1),
          caption: z.string().optional(),
          /** Honest label for what this image is. */
          kind: z.enum(['gameplay', 'dev-capture', 'environment', 'ui', 'thumbnail']).default('gameplay'),
        })
        .refine((m) => Boolean(m.src) !== Boolean(m.legacySrc), {
          message: 'Set exactly one of src (asset) or legacySrc (/images/*.jpg)',
        });

      const video = z.object({
        /** Self-hosted file under /public or an external embed/watch URL. */
        src: z.string(),
        poster: image().optional(),
        caption: z.string(),
        provider: z.enum(['file', 'youtube', 'vimeo']).default('file'),
      });

      const section = z.object({
        title: z.string(),
        body: z.string(),
      });

      return z.object({
        title: z.string(),
        /** Working title flag: shown as "working title" in the UI. */
        workingTitle: z.boolean().default(false),
        /** One or two sentences, used on cards and in meta descriptions. */
        summary: z.string(),
        status: status.optional(),
        statusNote: z.string().optional(),

        group: z.enum(['main', 'other', 'unity']),
        order: z.number(),
        featured: z.boolean().default(false),
        /** If false, the project appears in lists but has no case-study page. */
        hasPage: z.boolean().default(true),

        stack,
        engine: z.object({ name: z.enum(['Unreal Engine', 'Unity']), version: z.string().optional() }),
        /** Short badge text shown on cards, e.g. "C++ · UE 5.6". */
        badge: z.string(),
        languages: z.array(z.string()).default([]),
        tools: z.array(z.string()).default([]),
        platforms: z.array(z.string()).default([]),
        tags: z.array(z.string()).default([]),

        features: z.array(z.string()).default([]),
        /** Short system names for compact displays (e.g. the home "Now building" band). */
        highlights: z.array(z.string()).default([]),
        contributions: z.array(z.string()).default([]),
        /** True when code was substantially written with an AI coding agent. Shown as a badge. */
        aiAssisted: z.boolean().default(false),
        /** How the project is actually built: tools, roles, verification. Only record-backed claims. */
        process: z.array(section).default([]),
        implementation: z.array(section).default([]),
        challenges: z.array(section).default([]),
        lessons: z.array(z.string()).default([]),
        knownLimitations: z.array(z.string()).default([]),
        credits: z.array(z.string()).default([]),

        cover: media.optional(),
        /** Text block used when there is no cover image. */
        placeholder: z.string().optional(),
        gallery: z.array(media).default([]),
        videos: z.array(video).default([]),

        links: z
          .object({
            github: z.url().optional(),
            itch: z.url().optional(),
            build: z.url().optional(),
            video: z.url().optional(),
            other: z.array(link).default([]),
          })
          .default({ other: [] }),

        /**
         * Media that is planned but not captured yet. Rendered as clearly labelled
         * empty frames ("Capture pending"), never as fake footage.
         */
        pendingMedia: z
          .array(z.object({ label: z.string(), spec: z.string(), kind: z.enum(['still', 'video']).default('still') }))
          .default([]),

        related: z.array(reference('projects')).default([]),
        /** Internal notes on missing media; never rendered. */
        mediaWanted: z.array(z.string()).default([]),
      });
    },
  }),
};
