import { motion } from "motion/react";
import { fadeUpVariants } from "../../../animations";

export default function AuthLayout({ children }) {
    return (
        <main
            dir="rtl"
            className="
                flex min-h-screen items-center justify-center
                bg-background px-4 py-12
            "
        >
            <div className="w-full max-w-lg">

                <motion.div
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    className="
                        rounded-card border border-border
                        bg-surface p-6 shadow-card
                        sm:p-8
                    "
                >
                    {children}
                </motion.div>

            </div>
        </main>
    );
}
