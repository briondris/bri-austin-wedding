import {
  GrapesIcon,
  MountainIcon,
  CityIcon,
  BikeIcon,
  FishIcon,
  WaveIcon,
  SailboatIcon,
} from "@/components/icons";
import * as spots from "@/data/thingstodo";
import type { Place } from "./PlaceSection";

// The sections of the Things To Do page, in order
export const places: Place[] = [
  {
    id: "wineries",
    title: "Wineries",
    Icon: GrapesIcon,
    className: "border-b border-bloodOrange/20 bg-olive text-cream",
    tone: "light",
    titleSide: "right",
    groups: [{ spots: spots.wineries }],
  },
  {
    id: "hiking",
    title: "Hiking",
    Icon: MountainIcon,
    className: "border-y border-cream/50 bg-apricot text-cream",
    tone: "light",
    titleSide: "left",
    largeNames: true,
    groups: [{ spots: spots.hiking }],
  },
  {
    id: "suttons-bay",
    title: "Suttons Bay",
    Icon: BikeIcon,
    iconClass: "text-olive",
    className: "border-b border-bloodOrange/20",
    tone: "dark",
    titleSide: "right",
    groups: [
      { label: "Getting Around", spots: spots.suttonsBayGettingAround },
      { label: "Food & Drink", spots: spots.suttonsBayFood },
      { label: "Coffee & Sweets", spots: spots.suttonsBaySweets },
      { label: "Shopping", spots: spots.suttonsBayShopping },
    ],
  },
  {
    id: "leland",
    title: "Leland",
    Icon: FishIcon,
    className: "border-y border-cream/50 bg-olive text-cream",
    tone: "light",
    titleSide: "left",
    groups: [
      { label: "Sights", spots: spots.lelandSights },
      { label: "Food", spots: spots.lelandFood },
      { label: "Coffee & Sweets", spots: spots.lelandSweets },
      { label: "Beach", spots: spots.lelandBeach },
    ],
  },
  {
    id: "traverse-city",
    title: "Traverse City",
    Icon: CityIcon,
    iconClass: "text-bloodOrange",
    className: "",
    tone: "dark",
    titleSide: "left",
    groups: [
      { label: "Sights & Activities", spots: spots.traverseCityActivities },
      { label: "Food", spots: spots.traverseCityFood },
      { label: "Sweets", spots: spots.traverseCitySweets },
      { label: "Beach", spots: spots.traverseCityBeach },
    ],
  },
  {
    id: "northport",
    title: "Northport",
    Icon: WaveIcon,
    className: "border-t border-bloodOrange/20 bg-apricot text-cream",
    tone: "light",
    titleSide: "right",
    groups: [{ spots: spots.northport }],
  },
  {
    id: "glen-arbor",
    title: "Glen Arbor",
    Icon: SailboatIcon,
    className: "border-t border-bloodOrange/20 bg-olive text-cream",
    tone: "light",
    titleSide: "left",
    blurb:
      "Your gateway to Sleeping Bear Dunes — worth planning a full day around.",
    groups: [
      { label: "Food", spots: spots.glenArborFood },
      { label: "Activities", spots: spots.glenArborActivities },
    ],
  },
];
