import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";




const handler=NextAuth({
    providers:[
        CredentialsProvider({
    name: "email",
    credentials: {
      username: { label: "Username", type: "email", placeholder: "aaquib001@gmail.com" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials, req) {
        const username=credentials?.username;
        const password=credentials?.password;
        console.log(username);
        console.log(password);
        
        const user={
            name:"aaquib",
            id:"1",
            username:"aaqui001@gmail.com"
        }

        if(user){
            return user;
        } else{
            return null; 
        }
    }
  }),
   GoogleProvider({
    clientId: "adajdk",
    clientSecret: "asdnakd"
  }),
    GitHubProvider({
    clientId: "ashkcdbh",
    clientSecret: "bdkc"
  })

    ],
    secret:process.env.NEXTAUTH_SECRET
});


export {handler as GET,handler as POST}



