import { transitions } from "./transitions";

export const fadeVariants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: transitions.normal,
    },
    exit: {
        opacity: 0,
        transition: transitions.fast,
    },
};

export const fadeUpVariants = {
    hidden: {
        opacity: 0,
        y: 24,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: transitions.smooth,
    },
    exit: {
        opacity: 0,
        y: 12,
        transition: transitions.fast,
    },
};

export const scaleVariants = {
    hidden: {
        opacity: 0,
        scale: 0.95,
    },
    visible: {
        opacity: 1,
        scale: 1,
        transition: transitions.normal,
    },
    exit: {
        opacity: 0,
        scale: 0.95,
        transition: transitions.fast,
    },
};

export const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
        },
    },
};

export const staggerItem = {
    hidden: {
        opacity: 0,
        y: 15,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: transitions.normal,
    },
};
