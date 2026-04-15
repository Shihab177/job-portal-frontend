"use client";

import { FormEvent, useEffect, useState } from "react";
import { X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToast } from "@/store/features/uiSlice";
import { setAuthenticatedUser, setProfileModalOpen } from "@/store/features/authSlice";
import { useUpdateProfileMutation } from "@/store/api/jobPortalApi";

function getErrorMessage(error: unknown) {
  if (!error || typeof error !== "object") return "Something went wrong";
  const value = error as { data?: { message?: string | { message?: string } } };
  const message = value.data?.message;

  if (typeof message === "string") return message;
  if (message && typeof message === "object" && "message" in message && typeof message.message === "string") {
    return message.message;
  }

  return "Something went wrong";
}

export function ProfileModal() {
  const dispatch = useAppDispatch();
  const { profileModalOpen, user } = useAppSelector((state) => state.auth);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  useEffect(() => {
    if (user) {
      setFullName(user.fullName ?? "");
      setPhone(user.phone ?? "");
    }
  }, [user]);

  if (!profileModalOpen || !user) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const updatedUser = await updateProfile({ fullName, phone }).unwrap();
      dispatch(setAuthenticatedUser({ user: updatedUser }));
      dispatch(setProfileModalOpen(false));
      dispatch(addToast({ id: crypto.randomUUID(), title: "Profile updated successfully.", tone: "success" }));
    } catch (error) {
      dispatch(addToast({ id: crypto.randomUUID(), title: getErrorMessage(error), tone: "error" }));
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/45 px-4">
      <div className="w-full max-w-lg rounded-[28px] bg-white p-6 shadow-2xl md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-brand-ink">Edit profile</h2>
            <p className="mt-2 text-sm leading-6 text-brand-soft">Name আর phone number এখানে update করতে পারবে.</p>
          </div>
          <button type="button" onClick={() => dispatch(setProfileModalOpen(false))} className="rounded-full p-2 text-brand-soft">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <input
            className="w-full rounded-2xl border border-brand-line px-4 py-3 outline-none"
            placeholder="Full name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
          />
          <input
            className="w-full rounded-2xl border border-brand-line px-4 py-3 outline-none"
            placeholder="Phone number"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => dispatch(setProfileModalOpen(false))}
              className="rounded-2xl border border-brand-line px-5 py-3 text-sm font-semibold text-brand-ink"
            >
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="rounded-2xl bg-brand px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
              {isLoading ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
