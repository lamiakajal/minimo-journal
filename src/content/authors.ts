import type { Author } from "../types";

export const authors: Author[] = [
  {
    id: "lamia",
    name: "Lamia Kajal",
    role: "Founder and editor",
    bio: "Lamia started Minimo to make a corner of the internet that reads like a good magazine: quiet, unhurried and beautifully set. She edits every story and chooses every photograph.",
    initials: "LK",
  },
  {
    id: "rafi",
    name: "Rafi Ahsan",
    role: "Music writer",
    bio: "Rafi writes about the records that survive a decade and the small stages that launch them. He still organises his shelves by mood.",
    initials: "RA",
  },
  {
    id: "nusrat",
    name: "Nusrat Jahan",
    role: "Travel writer",
    bio: "Nusrat covers slow travel and long roads. Her rule: stay somewhere long enough to learn which bakery opens first.",
    initials: "NJ",
  },
  {
    id: "tanvir",
    name: "Tanvir Alam",
    role: "Photographer",
    bio: "Tanvir shoots almost only in black and white and believes the best light arrives in the first and last hour of the day.",
    initials: "TA",
  },
];

export const authorById = (id: string): Author => authors.find((author) => author.id === id) ?? authors[0];
