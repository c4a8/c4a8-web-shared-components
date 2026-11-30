export default Anchor;
declare class Anchor {
    static rootSelector: string;
    static instances: any[];
    static init(): void;
    constructor(hash?: string);
    idSelector: string;
    idTarget: Element | null;
    targetSelector: string;
    productStageSelector: string;
    target: Element | null;
    links: NodeListOf<Element>;
    isAccordion(element: any): any;
    hasProductStage(): boolean;
    bindEvents(): void;
    handleTargetClick(): void;
    handleClick(e: any): void;
    handleAfterClick(target: any, smooth: any): void;
}
