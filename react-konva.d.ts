declare module "react-konva" {
  import * as React from "react";

  // Just extend React props, don't rely on Konva internal configs
  export interface StageProps extends React.HTMLAttributes<HTMLDivElement> {
    width?: number;
    height?: number;
    children?: React.ReactNode;
  }

  export class Stage extends React.Component<StageProps> {}
  export class Layer extends React.Component<any> {}
  export class Rect extends React.Component<any> {}
  export class Circle extends React.Component<any> {}
  export class Arrow extends React.Component<any> {}
  export class Text extends React.Component<any> {}
}
