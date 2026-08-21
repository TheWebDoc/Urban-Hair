import balayageImage from "@/assets/images/vegan-colour-balayage.jpg";
import curlsImage from "@/assets/images/all-textures.avif";
import treatmentImage from "@/assets/images/hair-treatments.webp";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-care-for-colour-treated-hair",
    title: "How to Care for Colour-Treated Hair",
    excerpt: "Simple, salon-informed habits that help your colour stay vibrant while keeping every texture healthy.",
    date: "August 2026",
    category: "Colour Care",
    image: balayageImage,
    readTime: "4 min read",
    content: [
      "Colour-treated hair looks its best when it is cared for with the same intention that went into creating it. A gentle routine helps protect tone, shine, and the integrity of the hair between salon visits.",
      "Start with a colour-safe cleanser and wash with lukewarm water rather than very hot water. Use conditioner through the lengths and ends, and give your hair a few extra minutes with a nourishing mask once a week.",
      "Heat protection is essential. Before blow-drying or styling, apply a product designed to protect the hair from heat and brush gently from the ends upward. When you are ready for a refresh, your stylist can recommend a toner or gloss that brings back dimension without an unnecessary full-colour service.",
    ],
  },
  {
    slug: "a-guide-to-caring-for-every-hair-texture",
    title: "A Guide to Caring for Every Hair Texture",
    excerpt: "A thoughtful wash day starts with understanding what your natural texture needs most.",
    date: "July 2026",
    category: "All Textures",
    image: curlsImage,
    readTime: "5 min read",
    content: [
      "There is no single definition of healthy hair. Straight, wavy, curly, and coily textures each have their own rhythm, and the best routine is one that supports the way your hair naturally moves.",
      "Cleansing the scalp thoroughly while keeping the lengths conditioned is a useful starting point for every texture. From there, adjust the weight of your products: lighter hydration can help fine waves keep their movement, while richer creams and oils may be better suited to drier curls and coils.",
      "Your styling technique matters just as much as your products. Detangle with patience, limit unnecessary friction, and let your stylist see your hair in its natural state so your cut and care plan can be tailored to you.",
    ],
  },
  {
    slug: "what-to-know-before-a-keratin-treatment",
    title: "What to Know Before a Keratin Treatment",
    excerpt: "Learn what a smoothing treatment can do, what to ask your stylist, and how to prepare.",
    date: "June 2026",
    category: "Treatments",
    image: treatmentImage,
    readTime: "4 min read",
    content: [
      "A keratin treatment can make hair feel smoother, more manageable, and easier to style. The right result depends on your hair history, your goals, and an honest conversation with your stylist before the appointment.",
      "Bring up previous colour, lightening, chemical services, and your usual styling routine. This helps your stylist choose an approach that respects the integrity of your hair rather than chasing a one-size-fits-all result.",
      "After the service, follow the recommended home-care routine and protect your hair from unnecessary heat. A professional consultation is the best first step, especially when you want softness and manageability without losing your natural movement.",
    ],
  },
];