import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { UserRound, Building2, Eye, EyeOff } from "lucide-react";

import {
    fadeUpVariants,
    staggerContainer,
    staggerItem,
} from "../../../animations";

export default function RegisterForm() {
    const [accountType, setAccountType] = useState("candidate");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const isCandidate = accountType === "candidate";

    const inputClass = `
        w-full rounded-xl border border-border
        bg-background px-4 py-3 text-sm
        text-text-primary outline-none
        transition-all duration-200
        placeholder:text-text-secondary
        focus:border-primary focus:ring-4
        focus:ring-primary/10
    `;

    const labelClass = "mb-2 block text-sm font-bold text-text-primary";

    return (
        <motion.form
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-5"
        >

            {/* Heading */}
            <motion.div variants={staggerItem} className="mb-6">
                <h2 className="text-2xl font-extrabold text-text-primary">
                    إنشاء حساب جديد
                </h2>

                <p className="mt-2 text-sm text-text-secondary">
                    أدخل بياناتك للانضمام إلى HireFlow
                </p>
            </motion.div>

            {/* Account Type */}
            <motion.div variants={staggerItem}>
                <label className={labelClass}>
                    نوع الحساب
                </label>

                <div className="grid grid-cols-2 gap-3">

                    <motion.button
                        type="button"
                        onClick={() => setAccountType("candidate")}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className={`
                            flex flex-col items-center gap-2
                            rounded-xl border p-4 transition-colors
                            ${isCandidate
                                ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/10"
                                : "border-border bg-surface text-text-secondary hover:border-primary/40"
                            }
                        `}
                    >
                        <UserRound size={25} />

                        <span className="text-sm font-bold">
                            باحث عن عمل
                        </span>

                        <span className="text-xs opacity-70">
                            Candidate
                        </span>
                    </motion.button>

                    <motion.button
                        type="button"
                        onClick={() => setAccountType("company")}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className={`
                            flex flex-col items-center gap-2
                            rounded-xl border p-4 transition-colors
                            ${!isCandidate
                                ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/10"
                                : "border-border bg-surface text-text-secondary hover:border-primary/40"
                            }
                        `}
                    >
                        <Building2 size={25} />

                        <span className="text-sm font-bold">
                            شركة
                        </span>

                        <span className="text-xs opacity-70">
                            Company
                        </span>
                    </motion.button>

                </div>
            </motion.div>

            {/* Name */}
            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={accountType}
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                >
                    <label className={labelClass}>
                        {isCandidate ? "الاسم الكامل" : "اسم الشركة"}
                    </label>

                    <input
                        type="text"
                        name={isCandidate ? "fullName" : "companyName"}
                        placeholder={
                            isCandidate
                                ? "أدخل اسمك الكامل"
                                : "أدخل اسم الشركة"
                        }
                        className={inputClass}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Email */}
            <motion.div variants={staggerItem}>
                <label className={labelClass}>
                    البريد الإلكتروني
                </label>

                <input
                    type="email"
                    name="email"
                    dir="ltr"
                    placeholder="example@email.com"
                    className={inputClass}
                />
            </motion.div>

            {/* Password */}
            <motion.div variants={staggerItem}>
                <label className={labelClass}>
                    كلمة المرور
                </label>

                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="أدخل كلمة المرور"
                        className={`${inputClass} pl-12`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary"
                        aria-label="إظهار كلمة المرور"
                    >
                        {showPassword
                            ? <EyeOff size={19} />
                            : <Eye size={19} />
                        }
                    </button>
                </div>
            </motion.div>

            {/* Confirm Password */}
            <motion.div variants={staggerItem}>
                <label className={labelClass}>
                    تأكيد كلمة المرور
                </label>

                <div className="relative">
                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="أعد إدخال كلمة المرور"
                        className={`${inputClass} pl-12`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary"
                        aria-label="إظهار تأكيد كلمة المرور"
                    >
                        {showConfirmPassword
                            ? <EyeOff size={19} />
                            : <Eye size={19} />
                        }
                    </button>
                </div>
            </motion.div>

            {/* Submit */}
            <motion.button
                variants={staggerItem}
                type="submit"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="
                    w-full rounded-xl bg-primary px-5 py-3.5
                    font-bold text-white shadow-card
                    transition-colors duration-200
                    hover:bg-primary-hover hover:shadow-floating
                "
            >
                إنشاء الحساب
            </motion.button>

            {/* Login Link */}
            <motion.p
                variants={staggerItem}
                className="text-center text-sm text-text-secondary"
            >
                لديك حساب بالفعل؟{" "}
                <Link
                    to="/login"
                    className="font-bold text-primary hover:underline"
                >
                    تسجيل الدخول
                </Link>
            </motion.p>

        </motion.form>
    );
}
