export interface ShuttleStop {
  label: string;
  name: string;
  /** Like "2:15 pm" */
  time: string;
  /** Like "Bus waits 10 minutes". Hidden until it's filled in */
  waits?: string;
  where: string;
  /** Leave out until the spot is final, which hides the map button */
  mapQuery?: string;
}

// In the order the bus makes them on the way to the wedding
export const shuttleStops: ShuttleStop[] = [
  {
    label: "First pickup",
    name: "Anchor Inn",
    time: "Time coming soon",
    where: "12068 S West Bay Shore Dr",
    mapQuery: "Anchor Inn, 12068 S West Bay Shore Dr, Traverse City, MI 49684",
  },
  {
    label: "Second pickup",
    name: "Suttons Bay",
    time: "Time coming soon",
    where: "Exact spot coming soon",
  },
];
