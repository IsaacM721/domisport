import { SignupForm } from "@/components/signup-form";

export default function SignupPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="w-full max-w-md animate-in fade-in-50 duration-500">
                <SignupForm />
            </div>
        </div>
    )
}
