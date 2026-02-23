"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/store-hook";
import { register } from "@/store/user-slice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocations } from "@/lib/use-location";
import Image from "next/image";
import { images } from "@/assets/images";

const RegisterUser = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    companyName: "",
    countryCode: "",
    stateCode: "",
    city: "",
  });

  const router = useRouter();
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((state) => state.auth);
  const isLoading = status === "loading";

  const { countries, states, cities } = useLocations(
    formData.countryCode,
    formData.stateCode,
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCountryChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      countryCode: value,
      stateCode: "",
      city: "",
    }));
  };

  const handleStateChange = (value: string) => {
    setFormData((prev) => ({ ...prev, stateCode: value, city: "" }));
  };

  const handleCityChange = (value: string) => {
    setFormData((prev) => ({ ...prev, city: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const country =
      countries.find((c) => c.value === formData.countryCode)?.label || "";
    const state =
      states.find((s) => s.value === formData.stateCode)?.label || "";

    const result = await dispatch(
      register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        companyName: formData.companyName,
        country,
        state,
        city: formData.city,
      }),
    );

    if (register.fulfilled.match(result)) {
      router.push("/dashboard");
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <header className="text-center my-6">
          <div className="mx-auto flex h-16 items-center justify-center">
            <Image
              src={images.logo}
              alt="Orbgnost Logo"
              width={304}
              height={10}
              className=" object-contain"
              priority
            />
          </div>
          <p className="text-muted-foreground">Create Your Account</p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle className="sr-only">Registration Form</CardTitle>
            <CardDescription className="sr-only">
              Enter your details to create a new account
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Personal Information */}
              <fieldset className="space-y-4">
                <legend className="text-lg font-semibold text-foreground">
                  Personal Information
                </legend>

                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isLoading}
                    required
                    aria-required="true"
                    className="bg-input border-input focus-visible:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={isLoading}
                    required
                    aria-required="true"
                    autoComplete="email"
                    className="bg-input border-input focus-visible:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleInputChange}
                    disabled={isLoading}
                    required
                    aria-required="true"
                    autoComplete="new-password"
                    className="bg-input border-input focus-visible:ring-primary"
                  />
                </div>
              </fieldset>

              <fieldset className="space-y-4 ">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    name="companyName"
                    type="text"
                    placeholder="Enter your company name"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    disabled={isLoading}
                    required
                    aria-required="true"
                    autoComplete="organization"
                    className="bg-input border-input focus-visible:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Select
                    value={formData.countryCode}
                    onValueChange={handleCountryChange}
                    disabled={isLoading}
                    required
                  >
                    <SelectTrigger
                      id="country"
                      className="bg-input border-input focus:ring-primary"
                      aria-label="Select country"
                    >
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.value} value={country.value}>
                          {country.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="state">State/Province</Label>
                    <Select
                      value={formData.stateCode}
                      onValueChange={handleStateChange}
                      disabled={isLoading || !formData.countryCode}
                      required
                    >
                      <SelectTrigger
                        id="state"
                        className="bg-input border-input focus:ring-primary"
                        aria-label="Select state or province"
                        aria-disabled={!formData.countryCode}
                      >
                        <SelectValue
                          placeholder={
                            formData.countryCode
                              ? "Select state"
                              : "Select country"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {states.length > 0 ? (
                          states.map((state) => (
                            <SelectItem key={state.value} value={state.value}>
                              {state.label}
                            </SelectItem>
                          ))
                        ) : (
                          <SelectItem value="no-states" disabled>
                            No states available
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Select
                      value={formData.city}
                      onValueChange={handleCityChange}
                      disabled={isLoading || !formData.stateCode}
                      required
                    >
                      <SelectTrigger
                        id="city"
                        className="bg-input border-input focus:ring-primary"
                        aria-label="Select city"
                        aria-disabled={!formData.stateCode}
                      >
                        <SelectValue
                          placeholder={
                            formData.stateCode ? "Select city" : "Select state"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.length > 0 ? (
                          cities.map((city) => (
                            <SelectItem key={city.value} value={city.value}>
                              {city.label}
                            </SelectItem>
                          ))
                        ) : (
                          <SelectItem value="no-cities" disabled>
                            No cities available
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </fieldset>

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isLoading}
                aria-busy={isLoading}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex justify-center border-t border-border pt-6">
            <p className="text-sm text-muted-foreground text-center">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-primary hover:underline font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
              >
                Sign in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default RegisterUser;
