import { useContext, useState } from "react";
import AuthContent from "../../components/auth/AuthContent";

import LoadingOverlay from "../../components/ui/login/LoadingOverlay";

import { createUser } from "../../util/auth";
import { Alert } from "react-native";
import { AuthContext } from "../../store/context/auth-context";

function SignupScreen() {
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const authCtx = useContext(AuthContext);

  async function signupHandler({ email, password }) {
    setIsAuthenticating(true);
    // await createUser(email, password);
    // setIsAuthenticating(false);

    try {
      // const result = await createUser(email, password);
      const token = await createUser(email, password);
      authCtx.authenticate(token);
    } catch (error) {
      Alert.alert(
        "Authentication failed!",
        "Could not create user, please check your input and try again later!",
      );
      setIsAuthenticating(false);
    }
  }

  if (isAuthenticating) {
    return <LoadingOverlay message="Creating user ..." />;
  }

  return <AuthContent onAuthenticate={signupHandler} />;
}

export default SignupScreen;
