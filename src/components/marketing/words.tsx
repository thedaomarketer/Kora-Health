import { Fragment, type CSSProperties } from "react";

/** Splits a heading into words so a parent <Reveal variant="words"> can raise them in sequence. */
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 ? " " : null}
      <span className="reveal-word" style={{ "--i": i } as CSSProperties}>
        {word}
      </span>
    </Fragment>
  ));
}
