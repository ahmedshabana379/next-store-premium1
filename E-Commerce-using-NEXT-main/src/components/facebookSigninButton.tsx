"use client";

import Image from "next/image";

function FacebookSignInButton() {
  return (
    <button className="flex items-center gap-6 text-lg border border-primary-300 px-10 py-4 font-medium cursor-pointer rounded-lg hover:bg-primary-300 transition-colors">
      <Image
        src="https://authjs.dev/img/providers/facebook.svg"
        alt="Facebook logo"
        width={24}
        height={24}
      />
      <span>Continue with Facebook</span>
    </button>
  );
}

export default FacebookSignInButton;