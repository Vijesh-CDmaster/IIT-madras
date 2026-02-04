"use client";

import React from "react";
import { MessagingView } from "@/components/messaging/messaging-view";
import { useRouter } from "next/navigation";

export default function MessagesPage() {
  const router = useRouter();

  const handleViewProduct = (productId: string) => {
    router.push(`/marketplace?product=${productId}`);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Messages
        </h1>
        <p className="text-muted-foreground">
          Chat with buyers and sellers in the marketplace.
        </p>
      </div>

      <MessagingView onViewProduct={handleViewProduct} />
    </div>
  );
}
