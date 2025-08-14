export interface AuthLogin {
    email: string
    password: string
}

export interface AuthSignup {
    email: string
    password: string
    confirmPassword: string
}

export interface EmailType {
    username: string
    from: string
    to: string
    title: string
    content: string
    htmlContent: string
}

export interface UserType {
    _id: string
    username: string
    avatar: string
    gender: string
    dob: string
    email: string
    password: string
    tel: string | null
    location: string | null
}

export interface NoteType {
    _id: string
    userID: string
    title: string
    type: string
    content: string
    htmlContent: string
}

export interface ActionType {
    _id: string
    userID: string
    noteID: string
    important: boolean
    deleted: boolean
    createdAt: string
}

export interface NoteDataType {
    note: NoteType
    action: ActionType
}

export interface NoteSendType {
    userID: string
    title: string
    type: string
    content: string
    htmlContent: string
}

export interface ShareSendType {
    userSendID: string
    userReceiveID: string
    note: NoteType
}

export interface ShareType {
    user: UserType
    note: NoteType
    action: ActionType
}