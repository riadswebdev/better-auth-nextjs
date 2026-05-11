"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { signIn, signOut, useSession } from "@/lib/auth-client";
import Link from "next/link";
import { LogoAcrobat } from "@gravity-ui/icons";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data, isPending } = useSession();
  console.log(data, isPending);
  if (isPending) return null;

  const isAuthenticated = data !== null && data?.user !== undefined;
  const userName = isAuthenticated ? data.user.name : null;

  const handleLogout = () => {
    signOut();
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="mx-auto flex h-16  items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ?
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              : <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              }
            </svg>
          </button>
          <div className="flex items-center gap-3">
            <LogoAcrobat />
            <p className="font-bold">ACME</p>
          </div>
        </div>
        <ul className="hidden items-center gap-4 md:flex">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link
              href="/dashboard"
              className="font-medium text-accent"
              aria-current="page"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link href="#">Pricing</Link>
          </li>
        </ul>
        {isAuthenticated && (
          <div className="hidden items-center gap-4 md:flex">
            <p>Welcome {userName}</p>
            <Button size="sm" onPress={handleLogout}>
              Sign Out
            </Button>
          </div>
        )}
        {!isAuthenticated && (
          <div className="hidden items-center gap-4 md:flex">
            <Button>
              <Link href="/auth/signin">Login</Link>
            </Button>
            <Button size="sm">
              <Link href="/auth/signup">Sign Up</Link>
            </Button>
          </div>
        )}
      </header>
      {isAuthenticated && (
        <div className="absolute top-0 right-0 bg-background/70 backdrop-blur-lg p-4 md:hidden">
          <p>Welcome {userName}</p>
        </div>
      )}
      {isMenuOpen && (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-2 p-4">
            <li>
              <Link href="#" className="block py-2">
                Features
              </Link>
            </li>
            <li>
              <Link href="#" className="block py-2 font-medium text-accent">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="#" className="block py-2">
                Pricing
              </Link>
            </li>

            {isAuthenticated && (
              <Button
                size="sm"
                color="danger"
                variant="light"
                onPress={handleLogout}
              >
                Sign Out
              </Button>
            )}
            {!isAuthenticated && (
              <div className="mt-4 flex flex-col gap-2 border-t border-separator pt-4">
                <Link href="/auth/signin" className="block py-2">
                  Login
                </Link>
                <Link href="/auth/signup" className="block py-2">
                  Sign Up
                </Link>
              </div>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
