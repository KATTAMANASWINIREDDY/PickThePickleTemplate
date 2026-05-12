import { Box } from "@mui/material"
import CustomTextBox from "../storybook/CustomTextBox"
import CustomButton from "../storybook/CustomButton"
import { useState } from "react"

export const Login = () => {
  const [username,setUsername]=useState(""); //useState has the initial value or default value
  const [password,setPassword]=useState("");
  return ( //Anything to render in the login component should be placed here. For example, you can add a form with input fields for username and password, and a submit button.
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "auto",
      width: "300px",
      borderRadius: 2,
      p: 4,
      boxShadow: 3,
      gap: 2,
      border: '1px solid #ccc',
    }}>
      <CustomTextBox label="Username" type="text" setValue={setUsername}/>
      <CustomTextBox label="Password" type="password" setValue={setPassword}/>
      <CustomButton label="Login" type="submit" username={username} password={password}/>
    </Box>
  )
}
