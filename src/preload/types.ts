import * as z from "zod";

// ============================================================================
// application schemas
// ============================================================================

export const PurplSchema = {
  File: z.object({
    fullPath: z.string(),
    longName: z.string(),
    shortName: z.string(),
    creationTime: z.string(),
    lastAccessTime: z.string(),
    lastWriteTime: z.string(),
    size: z.number(),
    rawAttributes: z.number(),
    isArchived: z.boolean(),
    isCompressed: z.boolean(),
    isDevice: z.boolean(),
    isDirectory: z.boolean(),
    isEncrypted: z.boolean(),
    isHidden: z.boolean(),
    isNotContentIndexed: z.boolean(),
    isOffline: z.boolean(),
    isReadOnly: z.boolean(),
    isSparseFile: z.boolean(),
    isSystem: z.boolean(),
    isTemporary: z.boolean(),
    isIntegrityStream: z.boolean(),
    isNoScrubData: z.boolean(),
    isRecallOnDataAccess: z.boolean(),
    isRecallOnOpen: z.boolean(),
    isVirtual: z.boolean(),
    isEa: z.boolean(),
    isPinned: z.boolean(),
    isUnpinned: z.boolean(),
    reparsePointTag: z.unknown()
  }),
  ListOfDrives: z.record(
    z.string(),
    z.enum(["NO_ROOT_DIR", "REMOVABLE", "FIXED", "REMOTE", "CDROM", "RAMDISK", "UNKNOWN"])
  )
};

// ============================================================================
// application schemas (TypeScript)
// ============================================================================

export declare namespace Purpl {
  type File = z.infer<typeof PurplSchema.File>;
  type ListOfDrives = z.infer<typeof PurplSchema.ListOfDrives>;
}

// ============================================================================
// HttpLikeResponse<T>
// ============================================================================

function createHttpLikeResponseSchema<T extends z.ZodType>(dataSchema: T) {
  return z.object({
    status: z.number(),
    message: z.string(),
    data: dataSchema
  });
}

export const HttpLikeResponseSchema = {
  Boolean: createHttpLikeResponseSchema(z.boolean()),
  String: createHttpLikeResponseSchema(z.string()),
  Purpl: {
    File: createHttpLikeResponseSchema(PurplSchema.File),
    Files: createHttpLikeResponseSchema(z.array(PurplSchema.File)),
    ListOfDrives: createHttpLikeResponseSchema(PurplSchema.ListOfDrives)
  }
};
