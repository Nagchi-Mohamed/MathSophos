"use client"

import { useEffect, useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react"
import { MathSophosCircleLogo } from "@/components/ui/math-sophos-logo"
import { useTheme } from "@/components/theme-provider"

function getSafeCallbackUrl(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/lessons"
  }
  return raw
}

const LAST_EMAIL_KEY = "nagchi-last-email"
const LAST_AUTH_METHOD_KEY = "nagchi-last-auth-method"

function getOAuthErrorMessage(errorCode: string | null): string {
  switch (errorCode) {
    case "OAuthAccountNotLinked":
      return "Cet email est déjà associé à un compte. Réessayez avec Google ou connectez-vous avec votre mot de passe."
    case "AccessDenied":
      return "Accès refusé par Google. Veuillez utiliser une adresse Gmail vérifiée."
    case "OAuthCallbackError":
    case "OAuthSignin":
      return "La connexion avec Google a été interrompue. Veuillez réessayer."
    case "Configuration":
      return "Service d'authentification momentanément indisponible. Réessayez dans un instant."
    default:
      return errorCode ? "Impossible de vous connecter. Veuillez réessayer." : ""
  }
}

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"))
  const urlError = searchParams.get("error")
  const { isDark } = useTheme()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(() => getOAuthErrorMessage(urlError))
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [lastAuthMethod, setLastAuthMethod] = useState<"google" | "credentials" | null>(null)

  useEffect(() => {
    try {
      const savedEmail = localStorage.getItem(LAST_EMAIL_KEY)
      const savedMethod = localStorage.getItem(LAST_AUTH_METHOD_KEY)
      if (savedEmail) setEmail(savedEmail)
      if (savedMethod === "google" || savedMethod === "credentials") {
        setLastAuthMethod(savedMethod)
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, [])

  useEffect(() => {
    if (urlError) {
      setError(getOAuthErrorMessage(urlError))
    }
  }, [urlError])

  const handleGoogleSignIn = async () => {
    setError("")
    setIsGoogleLoading(true)
    try {
      localStorage.setItem(LAST_AUTH_METHOD_KEY, "google")
    } catch {
      // Ignore storage errors
    }
    await signIn("google", { callbackUrl })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const cleanEmail = email.trim()

    try {
      setIsLoading(true)
      const result = await signIn("credentials", {
        email: cleanEmail,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError("Email ou mot de passe incorrect. Si vous vous êtes inscrit avec Google, utilisez le bouton Google.")
      } else {
        try {
          localStorage.setItem(LAST_EMAIL_KEY, cleanEmail)
          localStorage.setItem(LAST_AUTH_METHOD_KEY, "credentials")
        } catch {
          // Ignore storage errors
        }
        router.push(callbackUrl)
        router.refresh()
      }
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.")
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
          <CardTitle className="text-2xl font-bold gradient-text">Connexion</CardTitle>
          <CardDescription>Entrez vos identifiants pour accéder à votre compte.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Primary 1-click Google sign-in */}
          <Button
            type="button"
            variant={lastAuthMethod === "google" ? "default" : "outline"}
            className="w-full rounded-xl py-5 font-semibold relative shadow-sm hover:-translate-y-0.5 transition-all duration-200"
            onClick={handleGoogleSignIn}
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
            <span>Continuer avec Google</span>
            {lastAuthMethod === "google" && (
              <span className="ml-2 text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-white/20">
                Dernier
              </span>
            )}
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10 pr-10 rounded-xl bg-background/50 border-muted-foreground/20 focus:border-primary"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="flex justify-end mt-1">
                  <span
                    onClick={() => router.push('/forgot-password')}
                    className="text-xs text-primary hover:underline cursor-pointer font-medium"
                  >
                    Mot de passe oublié ?
                  </span>
                </div>
              </div>
              {error && (
                <div className="text-sm text-red-500 font-medium bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </div>
                </div>
              )}
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <Button type="submit" className="w-full rounded-xl py-6 font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Connexion en cours...
                  </>
                ) : (
                  "Se connecter"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-3 pb-8">
          <Button
            variant="outline"
            className="w-full rounded-xl hover:bg-background/50"
            onClick={() => router.push('/register')}
          >
            Créer un compte gratuit
          </Button>
          <p className="text-[11px] text-center text-muted-foreground leading-snug">
            Votre session reste mémorisée pendant 30 jours sur cet appareil.
          </p>
          <div className="text-center text-sm text-muted-foreground">
            Pas encore de compte ?{" "}
            <button
              onClick={() => router.push('/register')}
              className="text-primary hover:underline font-medium"
            >
              S'inscrire
            </button>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}

