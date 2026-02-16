import GoogleAuthButton from "@/components/GoogleAuthButton";
import { auth } from "@/services/auth";
import { redirect } from "next/navigation";

export default async function SignInPage() {
    const session = await auth();
    if (session) redirect("/");

    return (
        <div className="flex min-h-[80vh] items-center justify-center px-4">
            <div className="w-full max-w-md space-y-8 text-center">
                <div className="space-y-2">
                    <h1 className="text-3xl font-black tracking-tighter text-black">
                        Welcome Back
                    </h1>
                    <p className="text-sm text-gray-500">
                        Please sign in to your account to continue shopping
                    </p>
                </div>

                <div className="rounded-[2.5rem] border border-gray-100 bg-white p-8 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
                    <div className="space-y-4">
                        <GoogleAuthButton />
                        {/* لو عندك زرار فيسبوك ممكن نضيفه بنفس الستايل هنا */}
                    </div>
                    
                    <p className="mt-8 text-[10px] uppercase tracking-widest text-gray-400">
                        Secure SSL Encryption
                    </p>
                </div>

                <p className="text-xs text-gray-400">
                    By continuing, you agree to our Terms of Service.
                </p>
            </div>
        </div>
    )
}
