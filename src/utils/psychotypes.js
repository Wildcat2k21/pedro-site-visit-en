export const psychotypes = {
  Choleric: {
    traits: ['Decisive', 'Detail-oriented'],
    description: `
      The Choleric is the driving force of any system — a personality built on action, structure, and decisions.
      In handwriting, this type shows strong internal logic: clear letter formation,
      firm strokes, and confident lines — as if written in steel.
      This person values order and prefers to stay in control of situations.
    `,
    thresholds: {
      strokeWidth: [2.5, 5.0],
      letterHeight: [3.5, 5.0],
      lineSpacing: [3.0, 6.0],
    },
    variations: [
      {
        name: 'Choleric — “Burning Drive”',
        when: ({ displacement, strokeWidthDetail }) =>
          displacement < 0.7 && strokeWidthDetail > 60,
        detail: `
          Your strokes are heavy yet controlled — inner strength is balanced with clarity.
          The “Burning Drive” Choleric knows exactly what they want and leads with confidence,
          without losing composure under pressure.
        `,
      },
      {
        name: 'Choleric — “Explosive Type”',
        when: ({ displacement, strokeWidthDetail }) =>
          displacement >= 0.7 && strokeWidthDetail >= 58,
        detail: `
          Sharp movements and slight instability in strokes indicate high internal tension.
          The “Explosive Type” acts fast and decisively, but benefits from learning
          emotional regulation for even higher efficiency.
        `,
      },
      {
        name: 'Choleric — “Self-Controlled”',
        when: ({ displacement, strokeWidthDetail }) =>
          displacement < 0.6 && strokeWidthDetail < 56,
        detail: `
          Balanced pressure and steady rhythm reflect strong self-regulation.
          This type combines drive with logic, achieving goals without unnecessary emotional spikes.
        `,
      },
    ],
  },

  Sanguine: {
    traits: ['Outgoing', 'Optimistic'],
    description: `
      The Sanguine is the social core — energetic, expressive, and idea-driven.
      Their handwriting feels like a light melody: soft curves, fluid motion,
      and a subtle rhythm that reflects openness and emotional warmth.
    `,
    thresholds: {
      strokeWidth: [0.5, 2.0],
      letterHeight: [2.0, 4.0],
      lineSpacing: [6.0, 9.0],
    },
    variations: [
      {
        name: 'Sanguine — “Carefree”',
        when: ({ displacement }) => displacement < 0.6,
        detail: `
          The handwriting is stable and smooth, without tension or sharp fluctuations.
          This type enjoys the moment, stays focused when needed, and maintains social ease.
        `,
      },
      {
        name: 'Sanguine — “Highly Excited”',
        when: ({ displacement }) => displacement >= 0.6,
        detail: `
          Slight vibration in strokes indicates high enthusiasm and fast thought flow.
          This personality thrives on new ideas but may benefit from slowing down for precision.
        `,
      },
    ],
  },

  Melancholic: {
    traits: ['Reflective', 'Sensitive'],
    description: `
      The Melancholic is a deep thinker and inner analyst.
      Their handwriting is smooth and deliberate — carefully constructed, almost artistic.
      Each line reflects attention to detail and a preference for introspection.
    `,
    thresholds: {
      strokeWidth: [0.5, 1.5],
      letterHeight: [0.5, 2.5],
      lineSpacing: [3.0, 5.0],
    },
    variations: [
      {
        name: 'Melancholic — “Anxious Mind”',
        when: ({ displacement }) => displacement > 0.8,
        detail: `
          Slight trembling and hesitation in strokes suggest internal tension.
          This type may experience doubt, but also gains deep awareness and foresight.
        `,
      },
      {
        name: 'Melancholic — “Deep Thinker”',
        when: ({ displacement, strokeWidthDetail }) =>
          displacement < 0.7 && strokeWidthDetail < 56,
        detail: `
          Smooth, controlled strokes without instability indicate focus and depth.
          This personality perceives subtle patterns and sees beyond the surface.
        `,
      },
    ],
  },

  Phlegmatic: {
    traits: ['Calm', 'Reliable'],
    description: `
      The Phlegmatic is stability embodied.
      Their handwriting is steady and grounded, like a slow, predictable rhythm.
      They may not rush, but their decisions are consistent and well-considered.
    `,
    thresholds: {
      strokeWidth: [1.5, 3.0],
      letterHeight: [2.5, 3.5],
      lineSpacing: [5.0, 7.0],
    },
    variations: [
      {
        name: 'Phlegmatic — “Unshakable”',
        when: ({ displacement }) => displacement < 0.6,
        detail: `
          Perfectly steady handwriting without distortion or fluctuation.
          This type represents consistency, reliability, and emotional stability.
        `,
      },
      {
        name: 'Phlegmatic — “Slow Starter”',
        when: ({ strokeWidthDetail }) => strokeWidthDetail > 62,
        detail: `
          Heavy strokes slow down writing flow.
          This personality is dependable, but may require extra motivation to initiate action.
        `,
      },
    ],
  },
};