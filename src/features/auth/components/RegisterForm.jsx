
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
    UserRound,
    Building2,
    Eye,
    EyeOff,
} from "lucide-react";

import {
    fadeUpVariants,
    staggerContainer,
    staggerItem,
} from "../../../animations";

import { register } from "../services/authService";

export default function RegisterForm() {
    const [accountType, setAccountType] = useState("candidate");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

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

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        const formData = new FormData(event.currentTarget);

        const name = formData.get(
            isCandidate ? "fullName" : "companyName"
        )?.trim();

        const email = formData.get("email")?.trim();
        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (!name || !email || !password || !confirmPassword) {
            setError("يرجى تعبئة جميع الحقول");
            return;
        }

        if (password.length < 8) {
            setError("كلمة المرور يجب أن تتكون من 8 أحرف على الأقل");
            return;
        }

        if (password !== confirmPassword) {
            setError("كلمتا المرور غير متطابقتين");
            return;
        }

        try {
            setIsSubmitting(true);

            const userData = {
                name,
                email,
                password,
                role: accountType,
                isActive: true,
            };

            const response = await register(userData);

            setSuccess(
                response?.message || "تم إنشاء الحساب بنجاح"
            );

            event.target.reset();

        } catch (err) {
            const message =
                err.response?.data?.message ||
                err.response?.data?.error ||
                "حدث خطأ أثناء إنشاء الحساب، حاول مرة أخرى";

            setError(message);

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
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
                        disabled={isSubmitting}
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
                        disabled={isSubmitting}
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
                        autoComplete="name"
                        required
                        disabled={isSubmitting}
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
                    autoComplete="email"
                    required
                    disabled={isSubmitting}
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
                        autoComplete="new-password"
                        minLength={8}
                        required
                        disabled={isSubmitting}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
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
                        autoComplete="new-password"
                        minLength={8}
                        required
                        disabled={isSubmitting}
                    />

                    <button
                        type="button"
                        onClick={() =>
                            setShowConfirmPassword((prev) => !prev)
                        }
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

            {/* Error */}
            {error && (
                <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="alert"
                    className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-600"
                >
                    {error}
                </motion.p>
            )}

            {/* Success */}
            {success && (
                <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    className="rounded-xl border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-600"
                >
                    {success}
                </motion.p>
            )}

            {/* Submit */}
            <motion.button
                variants={staggerItem}
                type="submit"
                whileHover={!isSubmitting ? { y: -2 } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                disabled={isSubmitting}
                className="
                    w-full rounded-xl bg-primary px-5 py-3.5
                    font-bold text-white shadow-card
                    transition-colors duration-200
                    hover:bg-primary-hover hover:shadow-floating
                    disabled:cursor-not-allowed disabled:opacity-60
                "
            >
                {isSubmitting
                    ? "جاري إنشاء الحساب..."
                    : "إنشاء الحساب"
                }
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
