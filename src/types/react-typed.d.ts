declare module "react-typed" {
  import * as React from "react";

  export interface TypedProps {
    strings: string[];
    typeSpeed?: number;
    backSpeed?: number;
    backDelay?: number;
    loop?: boolean;
    showCursor?: boolean;
    cursorChar?: string;
    startDelay?: number;
    smartBackspace?: boolean;
  }

  export class ReactTyped extends React.Component<TypedProps> {}
}