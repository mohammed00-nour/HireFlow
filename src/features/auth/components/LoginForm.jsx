
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

import useLogin from "../hooks/useLogin";

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);

    // Form State
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Login Mutation
    const loginMutation = useLogin();

    // Submit Handler
    const handleSubmit = (e) => {
        e.preventDefault();

        loginMutation.mutate({
            email,
            password,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Heading */}
            <div className="mb-7">
                <h1 className="text-2xl font-extrabold text-text-primary">
                    أهلاً بعودتك!
                </h1>

                <p className="mt-2 text-sm text-text-secondary">
                    سجّل دخولك وتابع رحلتك المهنية مع HireFlow
                </p>
            </div>

            {/* Email */}
            <div>
                <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-bold text-text-primary"
                >
                    البريد الإلكتروني
                </label>

                <div className="relative">
                    <Mail
                        size={18}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary"
                    />

                    <input
                        id="email"
                        name="email"
                        type="email"
                        dir="ltr"
                        placeholder="example@email.com"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="
                            w-full rounded-xl border border-border
                            bg-background py-3 pe-11 ps-4
                            text-sm text-text-primary outline-none
                            transition-all duration-200
                            placeholder:text-text-secondary
                            focus:border-primary focus:ring-4
                            focus:ring-primary/10
                        "
                    />
                </div>
            </div>

            {/* Password */}
            <div>
                <div className="mb-2 flex items-center justify-between">
                    <label
                        htmlFor="password"
                        className="text-sm font-bold text-text-primary"
                    >
                        كلمة المرور
                    </label>

                    <Link
                        to="/forgot-password"
                        className="text-xs font-bold text-primary transition-colors hover:text-primary-hover"
                    >
                        نسيت كلمة المرور؟
                    </Link>
                </div>

                <div className="relative">
                    <Lock
                        size={18}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary"
                    />

                    <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        dir="ltr"
                        placeholder="أدخل كلمة المرور"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="
                            w-full rounded-xl border border-border
                            bg-background py-3 pe-11 ps-12
                            text-sm text-text-primary outline-none
                            transition-all duration-200
                            placeholder:text-text-secondary
                            focus:border-primary focus:ring-4
                            focus:ring-primary/10
                        "
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="
                            absolute left-4 top-1/2
                            -translate-y-1/2
                            text-text-secondary transition-colors
                            hover:text-primary
                        "
                        aria-label={
                            showPassword
                                ? "إخفاء كلمة المرور"
                                : "إظهار كلمة المرور"
                        }
                    >
                        {showPassword
                            ? <EyeOff size={18} />
                            : <Eye size={18} />
                        }
                    </button>
                </div>
            </div>

            {/* Remember Me */}
            <label className="flex cursor-pointer items-center gap-2">
                <input
                    type="checkbox"
                    name="rememberMe"
                    className="size-4 accent-primary"
                />

                <span className="text-sm text-text-secondary">
                    تذكرني
                </span>
            </label>

            {/* Error Message */}
            {loginMutation.isError && (
                <p className="text-sm text-red-500">
                    {loginMutation.error?.response?.data?.message ||
                        "حدث خطأ أثناء تسجيل الدخول"}
                </p>
            )}

            {/* Submit */}
            <button
                type="submit"
                disabled={loginMutation.isPending}
                className="
                    w-full rounded-xl bg-primary px-4 py-3
                    text-sm font-bold text-white
                    shadow-card transition-all duration-200
                    hover:bg-primary-hover
                    active:scale-[0.98]
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                "
            >
                {loginMutation.isPending
                    ? "جاري تسجيل الدخول..."
                    : "تسجيل الدخول"}
            </button>

            {/* Register Link */}
            <p className="pt-2 text-center text-sm text-text-secondary">
                ليس لديك حساب؟
                {" "}
                <Link
                    to="/register"
                    className="font-bold text-primary hover:text-primary-hover"
                >
                    أنشئ حساباً الآن
                </Link>
            </p>

        </form>
    );
}
