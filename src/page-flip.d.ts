declare module "page-flip" {
  export class PageFlip {
    constructor(container: HTMLElement, options: any);
    loadFromHTML(elements: HTMLElement[]): void;
    on(event: string, callback: (e: any) => void): void;
    flipNext(): void;
    flipPrev(): void;
    destroy(): void;
  }
}
