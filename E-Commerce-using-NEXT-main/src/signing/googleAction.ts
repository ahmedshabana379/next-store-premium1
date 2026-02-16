// "use server";
"use client";
import { signIn } from 'next-auth/react';
import React from 'react'
    
export default async function GoogleAction() {
  await signIn("google", { redirectTo: "/" });
}
