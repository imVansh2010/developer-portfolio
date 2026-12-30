import { useState } from "react";
import { hobbies } from "../data/content.js";
import BasketballShot from "./BasketballShot.jsx";
import Cube from "./Cube.jsx";
import Section from "./Section.jsx";
import Tile from "./Tile.jsx";

export default function Hobbies() {
  const { cubing, basketball } = hobbies;

  /* The shot plays when the tile appears and again each time it's hovered. */
  const [shots, setShots] = useState(0);
  const shoot = () => setShots((count) => count + 1);

  return (
    <Section id="hobbies" title="Hobbies" className="lg:col-span-8">
      <div className="grid flex-1 gap-5 sm:grid-cols-[1.9fr_1fr]">
        <Tile className="px-5 py-6 sm:px-7 sm:py-8">
          <Cube title={cubing.title} text={cubing.text} />
        </Tile>
        <Tile
          className="flex flex-col gap-6 px-5 py-6 sm:px-7 sm:py-8"
          onViewportEnter={shoot}
          viewport={{ once: true, amount: 0.8 }}
          onPointerEnter={(event) => event.pointerType === "mouse" && shoot()}
        >
          <div>
            <h3 className="text-xl font-medium tracking-tight">{basketball.title}</h3>
            <p className="mt-1.5 text-muted">{basketball.text}</p>
          </div>
          <div className="mt-auto">
            <BasketballShot run={shots} />
          </div>
        </Tile>
      </div>
    </Section>
  );
}
