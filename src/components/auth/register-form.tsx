"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { registerUser } from "@/actions/register"
import { Mail, Lock, User, Eye, EyeOff, Loader2 } from "lucide-react"
import { MathSophosCircleLogo } from "@/components/ui/math-sophos-logo"
import { useTheme } from "@/components/theme-provider"

export function RegisterForm() {
  const router = useRouter()
  const { isDark } = useTheme()
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)

  const handleGoogleSignUp = async () => {
    setError("")
    setIsGoogleLoading(true)
    try {
      localStorage.setItem("nagchi-last-auth-method", "google")
    } catch {
      // Ignore storage errors
    }
    await signIn("google", { callbackUrl: "/lessons" })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    const formData = new FormData(e.currentTarget)
    setIsLoading(true)
    try {
      const result = await registerUser(formData)

      if (result.error) {
        setError(result.error)
      } else {
        setSuccess("Compte créé avec succès ! Redirection...")
        setTimeout(() => {
          router.push("/login")
        }, 1500)
      }
    } catch (error) {
      setError("Une erreur est survenue")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative">
      {/* Logo Circle */}
      <MathSophosCircleLogo className="absolute -top-10 left-1/2 -translate-x-1/2 z-20 w-[70px] h-[70px]" />

      <Card className="w-full border-none shadow-2xl backdrop-blur-md pt-8" style={{
        background: isDark ? 'var(--gradient-paper-dark)' : 'var(--gradient-paper)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.12)'
      }}>
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl font-bold gradient-text">Inscription</CardTitle>
          <CardDescription>Créez un compte pour commencer.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            type="button"
            variant="outline"
            className="w-full rounded-xl py-5 font-semibold shadow-sm hover:-translate-y-0.5 transition-all duration-200"
            onClick={handleGoogleSignUp}
            disabled={isGoogleLoading || isLoading}
          >
            {isGoogleLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <svg className="mr-2 h-4 w-4 shrink-0" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            )}
            <span>S&apos;inscrire rapidement avec Google</span>
          </Button>

          <div className="relative w-full">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-muted-foreground/20" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground font-medium">
                Ou avec email
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} autoComplete="on">
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="name">Nom complet</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Votre nom"
                    required
                    className="pl-10 rounded-xl bg-background/50 border-muted-foreground/20 focus:border-primary"
                  />
                </div>
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="exemple@email.com"
                    required
                    className="pl-10 rounded-xl bg-background/50 border-muted-foreground/20 focus:border-primary"
                  />
                </div>
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="password">Mot de passe</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    className="pl-10 pr-10 rounded-xl bg-background/50 border-muted-foreground/20 focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Role Selection */}
              <div className="flex flex-col space-y-2">
                <Label>Je suis</Label>
                <div className="flex gap-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="STUDENT"
                      defaultChecked
                      className="w-4 h-4 text-primary focus:ring-primary"
                    />
                    <span className="text-sm">Étudiant</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="role"
                      value="TEACHER"
                      className="w-4 h-4 text-primary focus:ring-primary"
                    />
                    <span className="text-sm">Professeur</span>
                  </label>
                </div>
              </div>

              {error && <p className="text-sm text-red-500 font-medium bg-red-50 dark:bg-red-900/20 p-2 rounded-lg border border-red-200 dark:border-red-800">{error}</p>}
              {success && <p className="text-sm text-green-500 font-medium bg-green-50 dark:bg-green-900/20 p-2 rounded-lg border border-green-200 dark:border-green-800">{success}</p>}
            </div>
            <div className="mt-6">
              <Button type="submit" className="w-full rounded-xl py-6 font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Inscription en cours...
                  </>
                ) : (
                  "S'inscrire"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

