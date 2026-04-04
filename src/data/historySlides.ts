import { publicAsset } from "../publicAsset";

export type HistorySlide = {
  id: string;
  imageSrc: string;
  imageAlt: string;
  captionHtml: string;
};

export const HISTORY_SLIDES: HistorySlide[] = [
  {
    id: "slide1",
    imageSrc: publicAsset("imgs/karmapakoch.jpg"),
    imageAlt: "16th Karmapa with Ed Koch",
    captionHtml: `<b>1980: Karmapa meets with the mayor of New York City Ed Koch at the Park Plaza Hotel</b><br />
      HH 16th Gyalwa Karmapa visited the United States twice. He visited many places and gave the Black Crown empowerment to many
      students.`,
  },
  {
    id: "slide2",
    imageSrc: publicAsset("imgs/olehannah.jpg"),
    imageAlt: "Ole and Hannah",
    captionHtml: `<b>Hannah and Ole Nydahl with Lisa on the subway train to Queens in NYC</b> <br />At the request of HH 16th Karmapa, Lama Ole
      Nydahl was coming to teach in the US every year. Ole gave teachings and started centers throughout the country. The first
      groups appeared in New York City and San Francisco.`,
  },
  {
    id: "slide3",
    imageSrc: publicAsset("imgs/slide8.jpg"),
    imageAlt: "Lama Ole teaching",
    captionHtml: `<b>Lama Ole teaching at the DWB Center in Brooklyn</b><br />
      A small group of Lama Ole students started getting together to meditate in each other’s apartments since early 1990s. In 2001,
      we rented a dedicated Diamond Way Center in Brooklyn`,
  },
  {
    id: "slide4",
    imageSrc: publicAsset("imgs/slide3.jpg"),
    imageAlt: "The Brooklyn center",
    captionHtml: `<b>The Brooklyn center</b> <br />The center was famous for its strong tradition of meditation practice`,
  },
  {
    id: "slide5",
    imageSrc: publicAsset("imgs/slide4.jpg"),
    imageAlt: "Midtown Manhattan meetings",
    captionHtml: `The group also met once a week in midtown Manhattan for teachings and meditation at the Source of Life center`,
  },
  {
    id: "slide6",
    imageSrc: publicAsset("imgs/slide15.jpg"),
    imageAlt: "Greenwich Village",
    captionHtml: `Lama Ole and Hannah meeting with students at a sangha member’s apartment in Greenwich Village`,
  },
  {
    id: "slide7",
    imageSrc: publicAsset("imgs/slide2.jpg"),
    imageAlt: "Soho lecture 2003",
    captionHtml: `Lama Ole and students after a public lecture at the Mimi Fertz gallery in Soho, 2003`,
  },
  {
    id: "slide8",
    imageSrc: publicAsset("imgs/slide13.jpg"),
    imageAlt: "Chinatown center",
    captionHtml: `As the center grew, it moved to Manhattan and became more accessible. In 2004, the center opened in Chinatown, leading to an
      explosion of activity; many people started coming regularly to meditations and teachings`,
  },
  {
    id: "slide9",
    imageSrc: publicAsset("imgs/slide9.jpg"),
    imageAlt: "Lama Ole and students at the center",
    captionHtml: `<b>Lama Ole and students at the center</b><br />
      Today, the center in NYC is the largest Diamond Way center in North America. It is anchor of the DWB centers in the
      Northeastern region of the US. Diverse as the city itself, it has members from more than 20 countries`,
  },
  {
    id: "slide10",
    imageSrc: publicAsset("imgs/slide14.jpg"),
    imageAlt: "Times Square",
    captionHtml: `Lama Ole’s lecture is advertised on the Times Square. If you can meditate here, you can meditate anywhere!`,
  },
];
