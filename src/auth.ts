import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        username: { label: "Kullanıcı Adı", type: "text" },
        password: { label: "Şifre", type: "password" },
      },
      async authorize(credentials) {
        // Senin belirlediğin bilgilerle kontrol yapıyoruz
        if (
          credentials?.username === "RootAdmin" && 
          credentials?.password === "UgurAdmin123#"
        ) {
          return { id: "1", name: "Admin", email: "admin@ugur.com" }
        }
        return null
      },
    }),
  ],
  pages: {
    signIn: "/login", // Kendi giriş sayfamızı kullanacağız
  },
})