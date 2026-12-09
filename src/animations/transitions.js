
export const transitions = {
    fast: {
        duration: 0.2,
        ease: "easeOut",
    },

    normal: {
        duration: 0.4,
        ease: "easeInOut",
    },

    smooth: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
    },

    spring: {
        type: "spring",
        stiffness: 300,
        damping: 25,
    },
};
