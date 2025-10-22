export interface IBlacklistedentryResponse {
    id: number,
    entryType: string,
    value: string,
    reason: string,
    addedAt: string
}

export interface IAddEntryRequest {
    entryType: string,
    value: string,
    reason: string
}