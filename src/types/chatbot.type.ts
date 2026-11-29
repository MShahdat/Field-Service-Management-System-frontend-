export type TChatRole = "user" | "assistant"

export interface IChatMessage {
  role: TChatRole
  content: string
}

export interface IChatPayload {
  messages: IChatMessage[]
}