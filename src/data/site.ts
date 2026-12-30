// All text and pictures live here. Put images in /public and write their path, e.g. "/films/1.jpg".
// An empty path "" shows a coloured placeholder.
export const site = {
  name: "Ehraz Zaman",
  hello: ["Hello, I’m", "Ehraz", "Zaman"],
  role: ["A filmmaker, editor & photographer", "based in Bengaluru"],
  bio: "Interested in stories that sit quietly between the personal and the political, across documentaries, short films, video essays, social media content, and food & beverage photography.",
  portrait: "",
  instagram: { handle: "@yourhandle", url: "https://instagram.com/", images: ["", ""] },
  contact: { email: "hello@example.com", image: "", links: [["Instagram", "https://instagram.com/"], ["Vimeo", "https://vimeo.com/"], ["LinkedIn", "https://linkedin.com/"]] },
};

const p = (n: number) => Array<string>(n).fill("");
// The first image of each project is its cover.
export const projects = [
  { title: "Documentary", images: p(8) },
  { title: "Promo Content", images: p(8) },
  { title: "Event Films", images: p(6) },
  { title: "Event Photography", images: p(9) },
  { title: "Photoshoots", images: p(9) },
  { title: "Personal Work", images: p(12) },
];

export const lists = {
  Awards: [
    ["Cinema of Resistance Award, Signs Film Festival", "2023"],
    ["Film Southasia", ""], ["IDSFFK", ""], ["Doc.London", ""], ["Kolkata People’s Film Festival", ""],
  ],
  "Worked with": [["Outlook India", "Editorial"], ["Anand Gandhi, Memesys Labs", "Film"], ["Geetika Narang Abbasi", "Film"]],
};
