import { auth } from "../auth";
import { Unauthorized } from "../features/errors";

export const requireUser = async (headers: Headers) => {
  const session = await auth.api.getSession({ headers });

  if (!session) {
    return new Unauthorized();
  }

  return {
    user: session.user,
    session: session.session,
  };
};
