'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  User,
} from 'firebase/auth';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

async function uploadProfilePicture(
  userId: string,
  file: File
): Promise<string> {
  const storage = getStorage();
  const storageRef = ref(storage, `profilePictures/${userId}/${file.name}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance);
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(
  authInstance: Auth,
  email: string,
  password: string,
  displayName: string,
  photoFile: File | null
): void {
  createUserWithEmailAndPassword(authInstance, email, password)
    .then(async (userCredential) => {
      const user = userCredential.user;
      let photoURL: string | undefined = undefined;

      if (photoFile) {
        photoURL = await uploadProfilePicture(user.uid, photoFile);
      }

      await updateProfile(user, { displayName, photoURL });
      // The onAuthStateChanged listener will handle the rest
    })
    .catch((error) => {
      console.error('Error during sign up:', error);
      // Handle errors here, e.g., show a toast notification
    });
}

/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(
  authInstance: Auth,
  email: string,
  password: string
): void {
  signInWithEmailAndPassword(authInstance, email, password).catch((error) => {
    console.error('Error during sign in:', error);
    // Handle errors here
  });
}


export async function updateUserProfile(
  user: User,
  displayName: string,
  photoFile: File | null
): Promise<void> {
  try {
    let photoURL = user.photoURL;
    if (photoFile) {
      photoURL = await uploadProfilePicture(user.uid, photoFile);
    }
    await updateProfile(user, { displayName, photoURL });
     // onAuthStateChanged will detect the change and trigger the Firestore update.
  } catch (error) {
    console.error("Error updating profile: ", error);
  }
}
