
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/images/hireflow-mark.svg";
import Button from "../ui/Button";

export default function Header() {
    return (
        <header className="absolute inset-x-0 top-5 z-50 px-4">

            <div className="
                mx-auto flex h-[68px] max-w-6xl
                items-center justify-between gap-6
                rounded-full border border-white/30
                bg-white/80 px-6
                shadow-floating backdrop-blur-xl
            ">

                {/* Logo */}
                <Link to="/" className="flex shrink-0 items-center gap-2">
                    <img
                        src={logo}
                        alt="HireFlow"
                        className="h-9 w-auto"
                    />

                    <span className="text-xl font-bold text-text-primary">
                        HireFlow
                    </span>
                </Link>

                {/* Navigation */}
                <nav className="flex items-center gap-7">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${isActive
                                ? "bg-blue-50 text-primary"
                                : "text-text-secondary hover:bg-surface-secondary hover:text-primary"
                            }`
                        }
                    >
                        الرئيسية
                    </NavLink>
                    <NavLink
                        to="/jobs"
                        className={({ isActive }) =>
                            `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${isActive
                                ? "bg-blue-50 text-primary"
                                : "text-text-secondary hover:bg-surface-secondary hover:text-primary"
                            }`
                        }
                    >
                        الوظائف
                    </NavLink>
                    <NavLink
                        to="/companies"
                        className={({ isActive }) =>
                            `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${isActive
                                ? "bg-blue-50 text-primary"
                                : "text-text-secondary hover:bg-surface-secondary hover:text-primary"
                            }`
                        }
                    >
                        الشركات
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${isActive
                                ? "bg-blue-50 text-primary"
                                : "text-text-secondary hover:bg-surface-secondary hover:text-primary"
                            }`
                        }
                    >
                        عن المنصة
                    </NavLink>
                </nav>

                {/* Actions */}
                <div className="flex shrink-0 items-center gap-4">

                    <Link
                        to="/login"
                        className="text-sm font-semibold text-text-primary transition-colors hover:text-primary bg-surface-secondary px-4 py-2 rounded-lg py-2.5"
                    >
                        تسجيل الدخول
                    </Link>

                    <Button as={Link} to="/register" size="md">
                        ابدأ الآن
                    </Button>

                </div>

            </div>

        </header>
    );
}
