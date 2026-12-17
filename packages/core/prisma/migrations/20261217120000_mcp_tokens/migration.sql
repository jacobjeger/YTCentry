-- MCP tokens (Admin → MCP tokens) and photos staged for add_person.
CREATE TABLE "McpToken" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "prefix" TEXT NOT NULL,
    "perms" TEXT[],
    "allDoors" BOOLEAN NOT NULL DEFAULT true,
    "doorKeys" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastUsedAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),

    CONSTRAINT "McpToken_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "McpToken_tokenHash_key" ON "McpToken"("tokenHash");

CREATE TABLE "McpPhoto" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "tokenId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "McpPhoto_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "McpPhoto_createdAt_idx" ON "McpPhoto"("createdAt");
