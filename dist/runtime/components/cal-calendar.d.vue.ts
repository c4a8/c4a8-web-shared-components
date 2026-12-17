declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    calendarId: {
        type: StringConstructor;
        default: string;
    };
    calLink: {
        type: StringConstructor;
        default: string;
    };
    lightBrandColor: {
        type: StringConstructor;
        default: string;
    };
    darkBrandColor: {
        type: StringConstructor;
        default: string;
    };
    show: {
        type: BooleanConstructor;
    };
    layout: {
        type: StringConstructor;
        default: string;
    };
}>, {}, {}, {
    calendarElementId(): string;
    modalId(): string;
}, {
    hasCal(): any;
    initCalendar(): void;
    renderCalendar(): void;
    initCal(): void;
}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    calendarId: {
        type: StringConstructor;
        default: string;
    };
    calLink: {
        type: StringConstructor;
        default: string;
    };
    lightBrandColor: {
        type: StringConstructor;
        default: string;
    };
    darkBrandColor: {
        type: StringConstructor;
        default: string;
    };
    show: {
        type: BooleanConstructor;
    };
    layout: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{}>, {
    show: boolean;
    layout: string;
    calendarId: string;
    calLink: string;
    lightBrandColor: string;
    darkBrandColor: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
