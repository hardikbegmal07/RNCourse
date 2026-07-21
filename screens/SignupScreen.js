import { useState } from "react";
import AuthContent from "../components/auth/AuthContent";

import LoadingOverlay from "../components/ui/login/LoadingOverlay";

import { createUser } from "../util/auth";
import { Alert } from "react-native";

function SignupScreen() {
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  async function signupHandler({ email, password }) {
    setIsAuthenticating(true);
    // await createUser(email, password);
    // setIsAuthenticating(false);

    try {
      // const result = await createUser(email, password);
      await createUser(email, password);
    } catch (error) {
      Alert.alert(
        "Authentication failed!",
        "Could not create user, please check your input and try again later!",
      );
    }
    setIsAuthenticating(false);
  }

  if (isAuthenticating) {
    return <LoadingOverlay message="Creating user ..." />;
  }

  return <AuthContent onAuthenticate={signupHandler} />;
}

export default SignupScreen;
