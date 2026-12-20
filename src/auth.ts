import NextAuth from "next-auth"
import authConfig from "./auth.config"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "mathsophos_secret_key_2026_super_secure",
  adapter: PrismaAdapter(prisma) as any,
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 30, // Keep users signed in for 30 days
    updateAge: 60 * 60 * 24,   // Refresh session token daily
  },
  ...authConfig,
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ account, profile }) {
      if (account?.provider === "google") {
        // Only permit auto-linking when Google has verified email ownership
        return (profile as { email_verified?: boolean } | undefined)?.email_verified !== false
      }
      return true
    },
  },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID || process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET || process.env.GOOGLE_CLIENT_SECRET,
      // Automatically link returning Gmail logins to existing email/password accounts
      // (guarded by the email_verified check above)
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        console.log("Authorize called with:", credentials?.email)
        if (!credentials?.email || !credentials?.password) {
          console.log("Missing credentials")
          throw new Error("MISSING_CREDENTIALS")
        }

        const rawEmail = (credentials.email as string).trim()
        const email = rawEmail.toLowerCase()
        const password = credentials.password as string

        // Check if this is the default admin account
        const isDefaultAdmin = email === "mohamed.nagchi@gmail.com" && password === "NAGCHI@ADMIN"

        try {
          let user = await prisma.user.findUnique({
            where: {
              email: rawEmail,
            },
          })

          // Phones often auto-capitalize the first letter of an email address
          if (!user && rawEmail !== email) {
            user = await prisma.user.findUnique({
              where: { email },
            })
          }
          if (!user) {
            user = await prisma.user.findFirst({
              where: {
                email: {
                  equals: rawEmail,
                  mode: "insensitive",
                },
              },
            })
          }

          // If user doesn't exist and this is the default admin, create them
          if (!user && isDefaultAdmin) {
            console.log("Creating default admin user")
            const hashedPassword = await bcrypt.hash(password, 10)
            user = await prisma.user.create({
              data: {
                email: email,
                name: "Mohamed Nagchi",
                passwordHash: hashedPassword,
                role: "ADMIN",
                preferredLang: "fr",
              },
            })
            console.log("Default admin user created")
            return user as any
          }

          console.log("User found:", user ? user.email : "null")

          if (!user) {
            console.log("User not found")
            throw new Error("USER_NOT_FOUND")
          }

          // If this is the default admin account, ensure they have ADMIN role
          if (isDefaultAdmin && user.role !== "ADMIN") {
            console.log("Updating user to ADMIN role")
            user = await prisma.user.update({
              where: { id: user.id },
              data: { role: "ADMIN" },
            })
          }

          if (!user.passwordHash) {
            console.log("User has no password hash")
            throw new Error("NO_PASSWORD_HASH")
          }

          const passwordsMatch = await bcrypt.compare(
            password,
            user.passwordHash
          )

          console.log("Password match:", passwordsMatch)

          if (!passwordsMatch) {
            console.log("Password mismatch")
            throw new Error("INVALID_PASSWORD")
          }

          return user as any
        } catch (error) {
          console.error("Authorize error:", error)
          throw error
        }
      },
    }),
  ],
})
