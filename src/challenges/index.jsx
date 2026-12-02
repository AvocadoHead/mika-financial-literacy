// נקודת כניסה לאתגרים: אתגרים שעברו לתבנית האחידה, והשאר במנגנון הישן עד שיעבדו.
import React from "react";
import LegacyGames, { hints } from "../games/games.jsx";
import { Challenge } from "./frame.jsx";
import { challengeCopy } from "../content/challengeCopy.js";
import { C11, C12 } from "./lesson01.jsx";
import { C21, C22 } from "./lesson02.jsx";
import { C31, C32 } from "./lesson03.jsx";
import { C41, C42 } from "./lesson04.jsx";
import { C51, C52 } from "./lesson05.jsx";
import { C61, C62 } from "./lesson06.jsx";
import { C71, C72 } from "./lesson07.jsx";
import { C81, C82 } from "./lesson08.jsx";
import { C91, C92 } from "./lesson09.jsx";
import { C101, C102 } from "./lesson10.jsx";
import { C111, C112 } from "./lesson11.jsx";
import { C121, C122 } from "./lesson12.jsx";

const pad = (n) => String(n).padStart(2, "0");

export const REGISTRY = {
  "1.1": C11, "1.2": C12,
  "2.1": C21, "2.2": C22,
  "3.1": C31, "3.2": C32,
  "4.1": C41, "4.2": C42,
  "5.1": C51, "5.2": C52,
  "6.1": C61, "6.2": C62,
  "7.1": C71, "7.2": C72, "8.1": C81, "8.2": C82,
  "9.1": C91, "9.2": C92, "10.1": C101, "10.2": C102,
  "11.1": C111, "11.2": C112, "12.1": C121, "12.2": C122,
};
export const migrated = (id, part) => !!REGISTRY[`${id}.${part}`];

export default function Games(props) {
  const { id, part } = props;
  const Comp = REGISTRY[`${id}.${part}`];
  if (!Comp) return <LegacyGames {...props} />;
  const copy = challengeCopy[`${id}.${part}`];
  return (
    <Challenge
      key={`${id}.${part}`}
      id={id} part={part}
      title={copy.title}
      hint={hints[id - 1][part - 1]}
      onPass={props.onPass} onContinue={props.onContinue} nextLabel={props.nextLabel} alreadyDone={props.alreadyDone}
    >
      {(api, passed) => <Comp api={api} passed={passed} />}
    </Challenge>
  );
}
