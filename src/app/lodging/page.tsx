import {
  AnchorIcon,
  HouseIcon,
  CityIcon,
  PlaneIcon,
  CarIcon,
  CartIcon,
  FishIcon,
  WaveIcon,
  SailboatIcon,
} from "@/components/icons";

import JumpMenu from "@/components/JumpMenu";
import PageHeader from "@/components/PageHeader";
import GroceryList from "@/components/lodging/GroceryList";
import SpotLinks from "@/components/lodging/SpotLinks";
import SpotList from "@/components/lodging/SpotList";
import TitleBand from "@/components/lodging/TitleBand";
import Topic from "@/components/lodging/Topic";
import WeekendMap from "@/components/lodging/WeekendMap";

import {
  jumpLinks,
  leland,
  suttonsBay,
  northport,
  traverseCity,
  groceries,
} from "@/data/lodging";

const topicsClass = "mx-auto max-w-4xl space-y-10 px-6 md:space-y-16 md:px-16";

export default function Lodging() {
  return (
    <main className="flex-1 bg-cream">
      <PageHeader
        eyebrow="For our guests"
        title={
          <>
            Travel &amp; <span className="text-olive">Stay</span>
          </>
        }
        intro="How to get here, how to get around, and our favorite places to stay."
      />

      <JumpMenu links={jumpLinks} />

      {/* Getting here */}
      <section id="logistics" className="scroll-mt-32">
        <TitleBand title="Getting Here" />
        <WeekendMap />

        <div className={topicsClass}>
          <Topic Icon={PlaneIcon} title="Airport" color="bg-olive">
            <p>
              Fly into{" "}
              <strong className="font-semibold text-stone-800">
                Cherry Capital Airport (TVC)
              </strong>{" "}
              in Traverse City. It&apos;s the closest major airport to The
              Foxglove Farm.
            </p>
            <SpotLinks
              spot={{
                name: "Cherry Capital Airport",
                mapQuery: "Cherry Capital Airport TVC",
              }}
            />
          </Topic>
          <Topic Icon={CarIcon} title="Getting Around" color="bg-bloodOrange">
            <p>
              <strong className="font-semibold text-stone-800">
                Plan on renting a car.
              </strong>{" "}
              Uber and Lyft are unreliable to nonexistent up here, and the
              rental counters are right at the airport.
            </p>
            <p>
              Need a ride instead?{" "}
              <strong className="font-semibold text-stone-800">
                Up North Taxi
              </strong>{" "}
              offers pre-booked pickups, so reserve ahead of time.
            </p>
            <SpotLinks
              spot={{
                name: "Up North Taxi",
                mapQuery: "Up North Taxi Traverse City MI",
              }}
            />
          </Topic>
          <Topic
            id="groceries"
            Icon={CartIcon}
            title="Groceries"
            color="bg-darkMoss"
          >
            <GroceryList spots={groceries} />
          </Topic>
        </div>
      </section>

      <div className="pt-12 md:pt-20">
        <TitleBand title="Where to Stay">
          We&apos;ve rounded up our favorite spots on the Leelanau Peninsula,
          all a short drive from The Foxglove Farm.
        </TitleBand>
      </div>

      <div className={`pb-14 md:pb-24 ${topicsClass}`}>
        <Topic
          id="anchor-inn"
          Icon={AnchorIcon}
          title="Anchor Inn"
          color="bg-bloodOrange"
        >
          <p className="font-semibold text-bloodOrange md:text-2xl">
            Our Room Block
          </p>
          <p>
            This is where we&apos;ve held a room block for the wedding.
            We&apos;re settling rooms for family first, then opening the rest to
            friends. You&apos;ll hear from us in mid-January.
          </p>
          <p>
            If you&apos;d like a room, reach out to Bri or Austin directly.
            Rooms are first come, first served, so once they&apos;re gone,
            they&apos;re gone. There are plenty of other places to stay below!
          </p>
          <p>
            <strong className="font-semibold text-stone-800">
              A heads up:
            </strong>{" "}
            our wedding day after-party will be here, and we&apos;ve booked a
            shuttle to take guests to and from this location.
          </p>
          <SpotLinks
            spot={{
              name: "Anchor Inn",
              website: "https://www.anchorinn.net/",
              mapQuery: "Anchor Inn Suttons Bay MI",
            }}
          />
        </Topic>
        <Topic
          id="airbnb"
          Icon={HouseIcon}
          title="Airbnb & VRBO"
          color="bg-olive"
        >
          <p>
            We&apos;d also recommend looking at Airbnb and VRBO, but book soon
            with your group! Houses in the area are limited, especially during
            wedding season.
          </p>
          <p>
            Try to book somewhere around the{" "}
            <strong className="font-semibold text-stone-800">
              Suttons Bay or Leland
            </strong>{" "}
            area if possible.
          </p>
        </Topic>
        <Topic id="leland" Icon={FishIcon} title="Leland" color="bg-terracotta">
          <SpotList spots={leland} />
        </Topic>
        <Topic
          id="suttons-bay"
          Icon={SailboatIcon}
          title="Suttons Bay"
          color="bg-darkMoss"
        >
          <SpotList spots={suttonsBay} />
        </Topic>
        <Topic
          id="northport"
          Icon={WaveIcon}
          title="Northport"
          color="bg-olive"
        >
          <SpotList spots={northport} />
        </Topic>
        <Topic
          id="traverse-city"
          Icon={CityIcon}
          title="Traverse City"
          color="bg-bloodOrange"
        >
          <p>
            A bit further out, but a good option if Anchor Inn and the peninsula
            towns are full. It&apos;s roughly 30–40 minutes from The Foxglove
            Farm.
          </p>
          <SpotList spots={traverseCity} />
        </Topic>
      </div>
    </main>
  );
}
