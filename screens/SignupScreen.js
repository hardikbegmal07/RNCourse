import { useState } from "react";
import AuthContent from "../components/auth/AuthContent";

import LoadingOverlay from "../components/ui/login/LoadingOverlay";

import { createUser } from "../util/auth";

function SignupScreen() {
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  async function signupHandler({ email, password }) {
    setIsAuthenticating(true);
    // await createUser(email, password);
    // setIsAuthenticating(false);

    try {
      const result = await createUser(email, password);
      console.log("Created user:", result);
    } catch (error) {
      console.log("Firebase error:", error.response?.data);
    } finally {
      setIsAuthenticating(false);
    }
  }

  if (isAuthenticating) {
    return <LoadingOverlay message="Creating user ..." />;
  }

  return <AuthContent onAuthenticate={signupHandler} />;
}

export default SignupScreen;
