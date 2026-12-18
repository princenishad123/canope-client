
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

const GoogleAuthButton = () => {


  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      const { data } = await axios.post(
        `https://canope-server.onrender.com/auth/google`,
        {
          idToken: credentialResponse.credential,
        }
      );

      console.log("Login successful:", data);

    } catch (error) {
      console.error("Google login failed:", error);
    }
  };

  return (
    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={() => console.log("Google Login Failed")}
      theme="outline"
      size="large"
      text="continue_with"
      shape="rectangular"
      width="320"
    />
  );
};

export default GoogleAuthButton;
