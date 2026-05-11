"use client";

import { authClient } from "@/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SignupPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const formData = new FormData(e.currentTarget);
      const userData = Object.fromEntries(formData.entries());
      const { data, error } = await authClient.signUp.email({
        name: userData.name,
        email: userData.email,
        password: userData.password,
        callbackURL: "/auth/signin",
      });
      if (error) {
        setError(error.message);
        setIsLoading(false);
      } else {
        setError(null);
        setIsLoading(false);
        router.push("/auth/signin");
      }
    } catch (error) {
      console.error("Error processing form data:", error);
      setError("An error occurred while processing your data. Please try again.");
      setIsLoading(false);
      return;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <div className=" my-10 border border-white/40 rounded-2xl p-6  ">
        <h3 className="text-bold text-4xl mb-6">Please Sign Up</h3>

        {error && (
          <div className="mb-4 p-3 bg-danger-50 text-danger rounded-lg text-sm">
            {error}
          </div>
        )}

        <Form
          className="flex w-96 flex-col gap-4"
          render={(props) => <form {...props} data-custom="foo" />}
          onSubmit={onSubmit}
        >
          <TextField isRequired name="fullName">
            <Label>Full Name</Label>
            <Input name="name" placeholder="John Doe" />
            <Description>This field is required</Description>
          </TextField>

          <TextField
            isRequired
            name="email"
            type="email"
            validate={(value) => {
              if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                return "Please enter a valid email address";
              }

              return null;
            }}
          >
            <Label>Email</Label>
            <Input name="email" placeholder="john@example.com" />
            <FieldError />
          </TextField>

          <TextField
            isRequired
            minLength={8}
            name="password"
            type="password"
            validate={(value) => {
              if (value.length < 8) {
                return "Password must be at least 8 characters";
              }
              if (!/[A-Z]/.test(value)) {
                return "Password must contain at least one uppercase letter";
              }
              if (!/[0-9]/.test(value)) {
                return "Password must contain at least one number";
              }

              return null;
            }}
          >
            <Label>Password</Label>
            <Input name="password" placeholder="Enter your password" />
            <Description>
              Must be at least 8 characters with 1 uppercase and 1 number
            </Description>
            <FieldError />
          </TextField>

          <div className="flex gap-2 justify-center">
            <Button
              type="reset"
              variant="secondary"
              isDisabled={isLoading} // ← এটা যোগ করুন
            >
              Reset
            </Button>
            <Button
              type="submit"
              color="primary"
              startContent={<Check className="size-4" />}
              isLoading={isLoading}
            >
              {isLoading ? "Signing up..." : "Sign Up"}
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default SignupPage;
