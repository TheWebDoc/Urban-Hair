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
  sections?: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "hair-colours-highlights-cabbagetown",
    title: "Hair Colours and Highlights in Cabbagetown: How to Choose Your Best Look",
    excerpt: "Learn how to choose hair colour and highlights that suit your hair, lifestyle, maintenance preferences, and personal style.",
    date: "August 2026",
    category: "Colour Care",
    image: balayageImage,
    readTime: "8 min read",
    content: [],
    sections: [
      {
        heading: "",
        paragraphs: [
          "A fresh colour can change how a haircut moves, how your complexion appears, and how confident you feel when you leave the salon. If you are considering hair colours and highlights in Cabbagetown, the best result starts with choosing a look that suits your current hair, lifestyle, maintenance preferences, and personal style—not simply copying a photo.",
          "From soft, natural-looking dimension to a more noticeable colour transformation, highlights and all-over colour can be tailored to create a result that feels like you. Use this guide to understand the most popular colour options, what to discuss during a consultation, and how to care for your new shade at home.",
        ],
      },
      {
        heading: "Choosing Hair Colours and Highlights in Cabbagetown",
        paragraphs: [
          "The right colour service depends on more than the shade you like. A thoughtful plan takes your natural base colour, previous colour history, haircut, hair texture, and desired upkeep into account. A small change in placement or tone can make the difference between a colour that looks flat and one that has movement and dimension.",
          "Before booking, think about these questions:",
        ],
        bullets: [
          "Do you want a subtle refresh or a visible change?",
          "Would you prefer warmth, coolness, or a balanced neutral tone?",
          "How often are you comfortable returning for maintenance?",
          "Has your hair been coloured, lightened, or chemically treated before?",
          "Are there inspiration photos that show the brightness and overall effect you want?",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "Photos are helpful, but they are a starting point rather than a guaranteed formula. Hair colour develops differently based on each person’s natural pigment, existing colour, and condition. Sharing several examples—plus examples of looks you do not like—can make your colour goals much clearer.",
        ],
      },
      {
        heading: "Popular Highlight and Colour Options",
        paragraphs: [],
      },
      {
        heading: "Dimensional highlights",
        paragraphs: [
          "Dimensional highlights add lighter pieces throughout the hair while leaving enough depth at the root and underneath to create contrast. They can make fine hair appear fuller and give layers more definition. This approach works well for people who want brightness without the appearance of a single, solid block of colour.",
          "The placement can be adjusted for a subtle sun-kissed finish, a brighter face-framing effect, or more noticeable overall lightness. The amount of contrast between your base and highlights will determine whether the final look feels soft and natural or bold and high-impact.",
        ],
      },
      {
        heading: "Balayage-inspired colour",
        paragraphs: [
          "Balayage-inspired colour typically creates a softer transition from deeper roots to lighter mid-lengths and ends. It is often chosen by guests who want lived-in dimension and less obvious regrowth. Because the colour is blended rather than placed in uniform stripes, it can grow out gracefully when the tone and placement are selected carefully.",
          "This look can be customized for blondes, brunettes, redheads, and fashion-forward shades. The key is choosing a level of brightness that complements your natural base and the amount of maintenance you want.",
        ],
      },
      {
        heading: "Face-framing brightness",
        paragraphs: [
          "Face-framing highlights concentrate lighter pieces around the hairline. They can brighten the complexion and add a noticeable update without lightening every section of hair. This is a useful option for someone who wants to try highlights for the first time, refresh an existing colour, or emphasize the shape of a layered cut.",
          "Face-framing pieces can be soft and blended or more defined, depending on your style. The tone matters as much as the placement: golden, beige, caramel, ash, or copper accents each create a different overall effect.",
        ],
      },
      {
        heading: "Rich, single-process colour",
        paragraphs: [
          "Not every colour change needs highlights. A single-process colour can deepen a faded brunette, enhance a red tone, cover or blend greys, or create a more even-looking base. It can also be paired with a gloss or toner to boost shine and refine the final tone.",
          "Single-process colour is especially effective when the goal is richness, consistency, or a seasonal shift. For example, adding depth in autumn and winter can make hair look healthier, while a softer, brighter tone may feel right in spring and summer.",
        ],
      },
      {
        heading: "Grey blending and grey coverage",
        paragraphs: [
          "Grey hair does not require a one-size-fits-all approach. Some people prefer full coverage for a more uniform look, while others want to blend greys into dimensional highlights for a softer grow-out. The right plan depends on the amount and placement of grey, your natural colour, and how frequently you would like to maintain it.",
          "A consultation can help you choose a finish that feels natural and practical. If frequent root appointments are not ideal for your schedule, strategically placed highlights or a softer blend may be worth exploring.",
        ],
      },
      {
        heading: "How to Pick a Colour Tone That Flatters You",
        paragraphs: [
          "Terms such as warm, cool, and neutral are useful, but they are not strict rules. A flattering hair colour should work with your skin tone, eye colour, wardrobe, and the way you want your hair to feel.",
          "Warm tones include gold, honey, caramel, copper, and strawberry. They can add radiance and richness, particularly when hair looks dull or washed out. Cool tones include ash, beige, mushroom brown, and icy blonde. They often create a polished, muted effect. Neutral shades sit between the two and can be a versatile choice when you want balanced colour without strong gold or grey undertones.",
          "It is also important to consider your haircut. Highlights can emphasize curls, waves, bangs, and face-framing layers. A sleek bob may look striking with a rich, glossy shade or carefully placed contrast, while long layers can showcase softer ribbons of lightness.",
        ],
      },
      {
        heading: "What to Expect at a Hair Colour Consultation",
        paragraphs: [
          "A strong consultation is the foundation of successful hair colour and highlights. Be ready to talk openly about your colour history, including box dye, henna, recent salon services, lightening, smoothing treatments, and medications or lifestyle factors that may affect hair condition.",
          "During the conversation, you can discuss:",
        ],
        bullets: [
          "Your starting colour and desired end result",
          "Whether your goal is to go lighter, darker, warmer, cooler, or more dimensional",
          "The condition of your hair and realistic timing for a bigger change",
          "The appointment length and maintenance schedule involved",
          "Home-care products that can help preserve the tone and condition of your hair",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "Going significantly lighter, correcting uneven colour, or removing dark artificial colour may take more than one appointment. A gradual plan helps prioritize hair integrity while moving toward your goal. Being realistic about the process is one of the best ways to achieve a colour you will enjoy long term.",
        ],
      },
      {
        heading: "Caring for Highlights and Colour Between Appointments",
        paragraphs: [
          "Your at-home routine has a real impact on how long your colour stays fresh. Lightened hair may need extra moisture, while tones such as cool blonde, silver, or beige can benefit from occasional toning products recommended for your specific shade.",
          "To help protect your investment:",
        ],
        bullets: [
          "Wait as advised before your first wash after a colour service.",
          "Use shampoo and conditioner suited to colour-treated hair.",
          "Wash with lukewarm rather than very hot water when possible.",
          "Apply a heat protectant before blow-drying, curling, or straightening.",
          "Use masks or conditioning treatments when hair feels dry or porous.",
          "Protect hair from prolonged sun exposure and chlorinated water.",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "Avoid using strongly pigmented purple, blue, or colour-depositing products too often without guidance. While they can be useful for maintaining certain tones, overuse may leave hair looking dull, uneven, or overly cool. A personalized recommendation will be more reliable than a one-product-fits-all routine.",
        ],
      },
      {
        heading: "When Should You Book a Refresh?",
        paragraphs: [
          "Maintenance varies widely. Root colour may need attention more often, while blended highlights can sometimes be refreshed less frequently. A toner or gloss appointment between larger colour services may be helpful when your hair still looks bright but the tone has started to fade, become warm, or lose shine.",
          "Rather than waiting until the colour feels completely grown out, consider booking when you first notice that your hair needs more polish. Regular trims and thoughtful colour maintenance can help keep the overall look intentional.",
        ],
      },
      {
        heading: "Conclusion: Hair Colours and Highlights in Cabbagetown",
        paragraphs: [
          "The best hair colours and highlights in Cabbagetown are personal: they should complement your features, work with your haircut, and fit comfortably into your routine. Whether you want delicate face-framing brightness, a low-maintenance dimensional look, richer brunette depth, or a complete colour change, a detailed consultation and a realistic maintenance plan are essential.",
          "Bring your inspiration, be honest about your hair history, and focus on the result that feels most like you. When colour, placement, tone, and aftercare work together, your hair can look fresh, healthy, and beautifully tailored to your style.",
        ],
      },
    ],
  },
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