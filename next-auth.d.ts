// declare module 'next-auth' {
//   interface Session {
//     id: string;
//   }
//   interface JWT {
//     id: string;
//   }
// }

import NextAuth, { DefaultSession } from 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    id: string;
    user: {
      /** The user's postal address. */
      name: string;
      email: string;
      photo: url;
    } & DefaultSession['user'];
  }
  interface JWT {
    id: string;
  }
}
