import FacebookSignInButton from '@/components/facebookSigninButton'
import GoogleSignInButton from '@/components/googleSigninButton'
import googleAction from '@/signing/googleAction'
import facebookAction from '@/signing/facebookAction'
import React from 'react'

export default function page() {
    return (
        <>
            <form action={googleAction}>
                <GoogleSignInButton />
            </form>
            <form action={facebookAction}>
                <FacebookSignInButton />
            </form>
        </>
    )
}
