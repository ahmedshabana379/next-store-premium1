// "use server";
"use client";
import { signIn } from 'next-auth/react';
import React from 'react'
    
export default async function FacebookAction() {
  await signIn("facebook", { redirectTo: "/" });
}
